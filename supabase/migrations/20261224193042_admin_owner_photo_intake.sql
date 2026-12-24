-- Explicit admin intake for owner-authorized emailed photos. No ownership grant.
begin;
set local lock_timeout='2s';
set local statement_timeout='30s';
alter table public.business_photo_submissions add column if not exists intake_kind text not null default 'owner'
 check(intake_kind in ('owner','admin_on_behalf'));
alter table public.business_photo_submissions add column if not exists permission_evidence text;
alter table public.business_photo_submissions add constraint business_photo_admin_evidence
 check(intake_kind<>'admin_on_behalf' or coalesce(length(trim(permission_evidence)),0) between 20 and 2000);

create function directory_private.reserve_admin_business_photo(bid uuid,pid uuid,caption text,credit text,evidence text,permission boolean)
returns text language plpgsql security definer set search_path='' as $$
declare s public.business_photo_submissions; uid uuid:=auth.uid();
begin
 if not directory_private.is_admin() or not directory_private.business_photo_account() then raise exception 'Admin required' using errcode='42501'; end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('business-photo:'||uid::text,0));
 if not exists(select 1 from public.businesses where id=bid and status='approved' and verified=true) then raise exception 'Published listing required' using errcode='22023'; end if;
 if pid is null or permission is distinct from true or coalesce(length(trim(caption)),0) not between 5 and 250 or coalesce(length(trim(credit)),0) not between 2 and 160 or coalesce(length(trim(evidence)),0) not between 20 and 2000 then raise exception 'Caption, credit and explicit owner-permission evidence required' using errcode='22023'; end if;
 select * into s from public.business_photo_submissions where id=pid;
 if found then
   if s.submitted_by=uid and s.business_id=bid and s.intake_kind='admin_on_behalf' and s.caption=trim(caption) and s.credit=trim(credit) and s.permission_evidence=trim(evidence) and s.status in ('uploading','pending') then return s.object_path; end if;
   raise exception 'Photo reference unavailable' using errcode='22023';
 end if;
 if (select count(*) from public.business_photo_submissions where submitted_by=uid and created_at>now()-interval '1 day')>=12
 or (select count(*) from public.business_photo_submissions where business_id=bid and status in ('uploading','pending'))>=6 then raise exception 'Photo limit reached; wait for review or withdraw an incomplete upload' using errcode='P0001'; end if;
 insert into public.business_photo_submissions(id,business_id,submitted_by,caption,credit,permission_version,permission_text,intake_kind,permission_evidence)
 values(pid,bid,uid,trim(caption),trim(credit),'2026-12-24-v1',
 'An administrator records that the photo owner explicitly authorizes publication on this business listing. The administrator must inspect the photo, credit, permission evidence and private customer information before publication.',
 'admin_on_behalf',trim(evidence)) returning * into s;
 return s.object_path;
end $$;
revoke all on function directory_private.reserve_admin_business_photo(uuid,uuid,text,text,text,boolean) from public,anon;
grant execute on function directory_private.reserve_admin_business_photo(uuid,uuid,text,text,text,boolean) to authenticated;
create function public.reserve_admin_business_photo(bid uuid,pid uuid,caption text,credit text,evidence text,permission boolean)
returns text language sql security invoker set search_path='' as $$select directory_private.reserve_admin_business_photo(bid,pid,caption,credit,evidence,permission);$$;
revoke all on function public.reserve_admin_business_photo(uuid,uuid,text,text,text,boolean) from public,anon;
grant execute on function public.reserve_admin_business_photo(uuid,uuid,text,text,text,boolean) to authenticated;

create or replace function directory_private.business_photo_upload_allowed(path text) returns boolean
language sql stable security definer set search_path='' as $$
 select directory_private.business_photo_account() and exists(
 select 1 from public.business_photo_submissions s join public.businesses b on b.id=s.business_id
 where s.object_path=path and s.submitted_by=auth.uid() and s.status='uploading'
 and s.created_at>now()-interval '1 day' and b.status='approved' and b.verified=true
 and ((s.intake_kind='owner' and exists(select 1 from public.business_owners o where o.business_id=s.business_id and o.user_id=auth.uid()))
 or (s.intake_kind='admin_on_behalf' and directory_private.is_admin())));
$$;

create or replace function directory_private.submit_business_photo(pid uuid) returns uuid
language plpgsql security definer set search_path='' as $$
declare s public.business_photo_submissions;
begin
 if not directory_private.business_photo_account() then raise exception 'Confirmed sign-in required' using errcode='42501'; end if;
 select * into s from public.business_photo_submissions where id=pid and submitted_by=auth.uid() for update;
 if not found or (s.intake_kind='owner' and not exists(select 1 from public.business_owners where business_id=s.business_id and user_id=auth.uid())) or (s.intake_kind='admin_on_behalf' and not directory_private.is_admin()) then raise exception 'Approved ownership required' using errcode='42501'; end if;
 if s.status='pending' then return pid; end if;
 if s.status<>'uploading' then raise exception 'Photo already reviewed or withdrawn' using errcode='22023'; end if;
 if not exists(select 1 from public.businesses where id=s.business_id and status='approved' and verified=true) then raise exception 'Published listing required' using errcode='22023'; end if;
 if not exists(select 1 from storage.objects where bucket_id='business-photo-submissions' and name=s.object_path
 and owner_id=auth.uid()::text and metadata->>'mimetype'='image/jpeg'
 and (metadata->>'size')::bigint between 1 and 2097152) then raise exception 'Photo upload is incomplete' using errcode='22023'; end if;
 update public.business_photo_submissions set status='pending',submitted_at=now() where id=pid;
 return pid;
end $$;

create or replace function directory_private.review_business_photo(pid uuid,decision text,note text,rights_checked boolean)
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
   if s.submitted_by=auth.uid() and s.intake_kind='owner' then raise exception 'A different admin must review their own photo submission' using errcode='42501'; end if;
   perform 1 from public.businesses where id=s.business_id and status='approved' and verified=true for update;
   if not found or (s.intake_kind='owner' and not exists(select 1 from public.business_owners where business_id=s.business_id and user_id=s.submitted_by)) or (s.intake_kind='admin_on_behalf' and coalesce(length(trim(s.permission_evidence)),0)<20) then raise exception 'Published listing and current owner required' using errcode='22023'; end if;
   if not exists(select 1 from storage.objects where bucket_id='business-photo-submissions' and name=s.object_path and owner_id=s.submitted_by::text) then raise exception 'Photo object missing' using errcode='22023'; end if;
   select coalesce(max(position),-1)+1 into pos from public.business_images where business_id=s.business_id;
   insert into public.business_images(business_id,image_url,alt_text,position,source,source_reference,verified)
   values(s.business_id,'https://www.moholocal.com/api/business-photo/'||s.id,s.caption,pos,'owner_upload','Photo: '||s.credit||'. Owner-provided; publication permission recorded.',true) returning id into gid;
 end if;
 update public.business_photo_submissions set status=case when decision='approve' then 'approved' else 'rejected' end,
 reviewed_by=auth.uid(),reviewed_at=now(),review_note=trim(note),gallery_image_id=gid where id=pid;
 return pid;
end $$;
notify pgrst,'reload schema';
commit;
