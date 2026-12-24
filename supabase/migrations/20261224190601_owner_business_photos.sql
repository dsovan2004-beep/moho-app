-- Additive owner-photo workflow. No existing business, review or media is changed.
begin;
set local lock_timeout='2s';
set local statement_timeout='30s';
create table public.business_photo_submissions (
 id uuid primary key,
 business_id uuid not null references public.businesses(id),
 submitted_by uuid not null references auth.users(id),
 object_path text generated always as (submitted_by::text||'/'||id::text||'/photo.jpg') stored,
 caption text not null check(length(caption) between 5 and 250),
 credit text not null check(length(credit) between 2 and 160),
 permission_version text not null check(permission_version='2026-12-24-v1'),
 permission_text text not null,
 permission_granted_at timestamptz not null default now(),
 status text not null default 'uploading' check(status in ('uploading','pending','approved','rejected','withdrawn')),
 created_at timestamptz not null default now(), submitted_at timestamptz,
 reviewed_by uuid references auth.users(id), reviewed_at timestamptz, review_note text,
 gallery_image_id uuid unique references public.business_images(id)
);
create index business_photo_owner on public.business_photo_submissions(submitted_by,created_at desc);
create index business_photo_queue on public.business_photo_submissions(status,created_at);
alter table public.business_photo_submissions enable row level security;
revoke all on public.business_photo_submissions from public,anon,authenticated;
grant select on public.business_photo_submissions to authenticated;
grant all on public.business_photo_submissions to service_role;
create policy business_photo_owner_read on public.business_photo_submissions for select to authenticated
 using(submitted_by=(select auth.uid()) or directory_private.is_admin());

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
 values('business-photo-submissions','business-photo-submissions',false,2097152,array['image/jpeg']);

create function directory_private.business_photo_account() returns boolean
language sql stable security definer set search_path='' as $$
 select exists(select 1 from auth.users where id=auth.uid() and email_confirmed_at is not null
 and is_anonymous is not true and (banned_until is null or banned_until<now()));
$$;
revoke all on function directory_private.business_photo_account() from public,anon;
grant execute on function directory_private.business_photo_account() to authenticated;

create function directory_private.business_photo_published(path text) returns boolean
language sql stable security definer set search_path='' as $$
 select exists(select 1 from public.business_photo_submissions s
 join public.businesses b on b.id=s.business_id
 join public.business_images i on i.id=s.gallery_image_id and i.business_id=s.business_id
 where s.object_path=path and s.status='approved' and b.status='approved' and b.verified=true
 and i.verified=true and i.source='owner_upload');
$$;
revoke all on function directory_private.business_photo_published(text) from public;
grant execute on function directory_private.business_photo_published(text) to anon,authenticated;

create function directory_private.business_photo_upload_allowed(path text) returns boolean
language sql stable security definer set search_path='' as $$
 select directory_private.business_photo_account() and exists(
 select 1 from public.business_photo_submissions s join public.business_owners o
 on o.business_id=s.business_id and o.user_id=auth.uid()
 join public.businesses b on b.id=s.business_id
 where s.object_path=path and s.submitted_by=auth.uid() and s.status='uploading'
 and s.created_at>now()-interval '1 day' and b.status='approved' and b.verified=true);
$$;
revoke all on function directory_private.business_photo_upload_allowed(text) from public,anon;
grant execute on function directory_private.business_photo_upload_allowed(text) to authenticated;
create policy business_photo_reserved_upload on storage.objects for insert to authenticated
 with check(bucket_id='business-photo-submissions' and owner_id=(select auth.uid())::text
 and directory_private.business_photo_upload_allowed(name));
-- No UPDATE/DELETE policy: submitted/reviewed bytes cannot be replaced.
create policy business_photo_private_read on storage.objects for select to authenticated
 using(bucket_id='business-photo-submissions' and directory_private.business_photo_account()
 and (directory_private.is_admin() or exists(select 1 from public.business_photo_submissions s
 where s.object_path=name and s.submitted_by=(select auth.uid()))));
create policy business_photo_published_read on storage.objects for select to anon,authenticated
 using(bucket_id='business-photo-submissions' and directory_private.business_photo_published(name));

create function directory_private.reserve_business_photo(bid uuid,pid uuid,caption text,credit text,permission boolean)
returns text language plpgsql security definer set search_path='' as $$
declare s public.business_photo_submissions; uid uuid:=auth.uid();
begin
 if not directory_private.business_photo_account() then raise exception 'Confirmed sign-in required' using errcode='42501'; end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('business-photo:'||uid::text,0));
 -- Serialize reservations for this owner; clients cannot grant ownership to themselves.
 perform 1 from public.business_owners where business_id=bid and user_id=uid for update;
 if not found then raise exception 'Approved ownership required' using errcode='42501'; end if;
 if not exists(select 1 from public.businesses where id=bid and status='approved' and verified=true) then raise exception 'Published listing required' using errcode='22023'; end if;
 if pid is null or permission is distinct from true or coalesce(length(trim(caption)),0) not between 5 and 250 or coalesce(length(trim(credit)),0) not between 2 and 160 then raise exception 'Caption, photo credit and publication permission required' using errcode='22023'; end if;
 select * into s from public.business_photo_submissions where id=pid;
 if found then
   if s.submitted_by=uid and s.business_id=bid and s.caption=trim(caption) and s.credit=trim(credit) and s.status in ('uploading','pending') then return s.object_path; end if;
   raise exception 'Photo reference unavailable' using errcode='22023';
 end if;
 if (select count(*) from public.business_photo_submissions where submitted_by=uid and created_at>now()-interval '1 day')>=12
 or (select count(*) from public.business_photo_submissions where business_id=bid and status in ('uploading','pending'))>=6 then raise exception 'Photo limit reached; wait for review or withdraw an incomplete upload' using errcode='P0001'; end if;
 insert into public.business_photo_submissions(id,business_id,submitted_by,caption,credit,permission_version,permission_text)
 values(pid,bid,uid,trim(caption),trim(credit),'2026-12-24-v1',
 'I own these photos or have the photographer’s permission, and authorize MoHoLocal to publish them on this business listing. I have permission from identifiable people and have removed private customer details.') returning * into s;
 return s.object_path;
end $$;
revoke all on function directory_private.reserve_business_photo(uuid,uuid,text,text,boolean) from public,anon;
grant execute on function directory_private.reserve_business_photo(uuid,uuid,text,text,boolean) to authenticated;
create function public.reserve_business_photo(bid uuid,pid uuid,caption text,credit text,permission boolean) returns text
language sql security invoker set search_path='' as $$select directory_private.reserve_business_photo(bid,pid,caption,credit,permission);$$;
revoke all on function public.reserve_business_photo(uuid,uuid,text,text,boolean) from public,anon;
grant execute on function public.reserve_business_photo(uuid,uuid,text,text,boolean) to authenticated;

create function directory_private.submit_business_photo(pid uuid) returns uuid
language plpgsql security definer set search_path='' as $$
declare s public.business_photo_submissions;
begin
 if not directory_private.business_photo_account() then raise exception 'Confirmed sign-in required' using errcode='42501'; end if;
 select * into s from public.business_photo_submissions where id=pid and submitted_by=auth.uid() for update;
 if not found or not exists(select 1 from public.business_owners where business_id=s.business_id and user_id=auth.uid()) then raise exception 'Approved ownership required' using errcode='42501'; end if;
 if s.status='pending' then return pid; end if;
 if s.status<>'uploading' then raise exception 'Photo already reviewed or withdrawn' using errcode='22023'; end if;
 if not exists(select 1 from public.businesses where id=s.business_id and status='approved' and verified=true) then raise exception 'Published listing required' using errcode='22023'; end if;
 if not exists(select 1 from storage.objects where bucket_id='business-photo-submissions' and name=s.object_path
 and owner_id=auth.uid()::text and metadata->>'mimetype'='image/jpeg'
 and (metadata->>'size')::bigint between 1 and 2097152) then raise exception 'Photo upload is incomplete' using errcode='22023'; end if;
 update public.business_photo_submissions set status='pending',submitted_at=now() where id=pid;
 return pid;
end $$;
revoke all on function directory_private.submit_business_photo(uuid) from public,anon;
grant execute on function directory_private.submit_business_photo(uuid) to authenticated;
create function public.submit_business_photo(pid uuid) returns uuid language sql security invoker set search_path='' as $$select directory_private.submit_business_photo(pid);$$;
revoke all on function public.submit_business_photo(uuid) from public,anon;
grant execute on function public.submit_business_photo(uuid) to authenticated;

create function directory_private.review_business_photo(pid uuid,decision text,note text,rights_checked boolean)
returns uuid language plpgsql security definer set search_path='' as $$
declare s public.business_photo_submissions; gid uuid; pos integer;
begin
 if not directory_private.is_admin() or not directory_private.business_photo_account() then raise exception 'Admin required' using errcode='42501'; end if;
 if decision is null or decision not in ('approve','reject') or coalesce(length(trim(note)),0) not between 10 and 2000 then raise exception 'Decision and review note required' using errcode='22023'; end if;
 select * into s from public.business_photo_submissions where id=pid for update;
 if not found then raise exception 'Photo not found' using errcode='22023'; end if;
 if s.status=(case when decision='approve' then 'approved' else 'rejected' end) then return pid; end if;
 if s.status<>'pending' then raise exception 'Photo is not pending review' using errcode='22023'; end if;
 if decision='approve' then
   if rights_checked is distinct from true then raise exception 'Inspect the photo and publication rights before approving' using errcode='22023'; end if;
   if s.submitted_by=auth.uid() then raise exception 'A different admin must review their own photo submission' using errcode='42501'; end if;
   perform 1 from public.businesses where id=s.business_id and status='approved' and verified=true for update;
   if not found or not exists(select 1 from public.business_owners where business_id=s.business_id and user_id=s.submitted_by) then raise exception 'Published listing and current owner required' using errcode='22023'; end if;
   if not exists(select 1 from storage.objects where bucket_id='business-photo-submissions' and name=s.object_path and owner_id=s.submitted_by::text) then raise exception 'Photo object missing' using errcode='22023'; end if;
   select coalesce(max(position),-1)+1 into pos from public.business_images where business_id=s.business_id;
   insert into public.business_images(business_id,image_url,alt_text,position,source,source_reference,verified)
   values(s.business_id,'https://www.moholocal.com/api/business-photo/'||s.id,s.caption,pos,'owner_upload','Photo: '||s.credit||'. Owner-provided; publication permission recorded.',true) returning id into gid;
 end if;
 update public.business_photo_submissions set status=case when decision='approve' then 'approved' else 'rejected' end,
 reviewed_by=auth.uid(),reviewed_at=now(),review_note=trim(note),gallery_image_id=gid where id=pid;
 return pid;
end $$;
revoke all on function directory_private.review_business_photo(uuid,text,text,boolean) from public,anon;
grant execute on function directory_private.review_business_photo(uuid,text,text,boolean) to authenticated;
create function public.review_business_photo(pid uuid,decision text,note text,rights_checked boolean default false) returns uuid
language sql security invoker set search_path='' as $$select directory_private.review_business_photo(pid,decision,note,rights_checked);$$;
revoke all on function public.review_business_photo(uuid,text,text,boolean) from public,anon;
grant execute on function public.review_business_photo(uuid,text,text,boolean) to authenticated;

create function directory_private.withdraw_business_photo(pid uuid) returns uuid
language plpgsql security definer set search_path='' as $$
declare s public.business_photo_submissions;
begin
 if not directory_private.business_photo_account() then raise exception 'Confirmed sign-in required' using errcode='42501'; end if;
 select * into s from public.business_photo_submissions where id=pid and submitted_by=auth.uid() for update;
 if not found then raise exception 'Photo unavailable' using errcode='42501'; end if;
 update public.business_photo_submissions set status='withdrawn' where id=pid;
 if s.gallery_image_id is not null then update public.business_images set verified=false where id=s.gallery_image_id and business_id=s.business_id; end if;
 return pid;
end $$;
revoke all on function directory_private.withdraw_business_photo(uuid) from public,anon;
grant execute on function directory_private.withdraw_business_photo(uuid) to authenticated;
create function public.withdraw_business_photo(pid uuid) returns uuid language sql security invoker set search_path='' as $$select directory_private.withdraw_business_photo(pid);$$;
revoke all on function public.withdraw_business_photo(uuid) from public,anon;
grant execute on function public.withdraw_business_photo(uuid) to authenticated;

create function directory_private.business_photo_media(pid uuid) returns text
language sql stable security definer set search_path='' as $$
 select object_path from public.business_photo_submissions where id=pid and directory_private.business_photo_published(object_path);
$$;
revoke all on function directory_private.business_photo_media(uuid) from public;
grant execute on function directory_private.business_photo_media(uuid) to anon,authenticated;
create function public.business_photo_media(pid uuid) returns text language sql stable security invoker set search_path='' as $$select directory_private.business_photo_media(pid);$$;
revoke all on function public.business_photo_media(uuid) from public;
grant execute on function public.business_photo_media(uuid) to anon,authenticated;
notify pgrst,'reload schema';
commit;
