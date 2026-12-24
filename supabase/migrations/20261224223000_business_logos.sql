-- Business logos reuse the private photo intake, evidence and review. One published logo per
-- listing, kept out of the photo gallery. No existing business, review, photo or gallery row changes.
begin;
set local lock_timeout='2s';
set local statement_timeout='30s';
alter table public.business_photo_submissions add column purpose text not null default 'gallery'
 check(purpose in ('gallery','logo'));
alter table public.business_photo_submissions drop constraint business_photo_submissions_status_check;
alter table public.business_photo_submissions add constraint business_photo_submissions_status_check
 check(status in ('uploading','pending','approved','rejected','withdrawn') or (status='replaced' and purpose='logo'));
alter table public.business_photo_submissions add constraint business_logo_not_in_gallery
 check(purpose<>'logo' or gallery_image_id is null);
create unique index business_logo_one_published on public.business_photo_submissions(business_id)
 where purpose='logo' and status='approved';

create or replace function directory_private.business_photo_published(path text) returns boolean
language sql stable security definer set search_path='' as $$
 select exists(select 1 from public.business_photo_submissions s
 join public.businesses b on b.id=s.business_id
 where s.object_path=path and s.status='approved' and b.status='approved' and b.verified=true
 and (s.purpose='logo' or exists(select 1 from public.business_images i where i.id=s.gallery_image_id
 and i.business_id=s.business_id and i.verified=true and i.source='owner_upload')));
$$;

-- Both reservations keep every check in the photo functions they call: account, ownership or
-- admin role, published listing, rights, evidence and quotas.
create function directory_private.reserve_business_logo(bid uuid,pid uuid,caption text,credit text,permission boolean)
returns text language plpgsql security definer set search_path='' as $$
declare path text;
begin
 path:=directory_private.reserve_business_photo(bid,pid,caption,credit,permission);
 -- A retry finds the logo row again; a gallery reservation can never become a logo.
 if exists(select 1 from public.business_photo_submissions where id=pid and purpose='gallery' and created_at<now()) then
   raise exception 'Photo reference unavailable' using errcode='22023'; end if;
 update public.business_photo_submissions set purpose='logo',permission_text=
 'I own this logo or am authorized to use it for this business, and authorize MoHoLocal to publish it on this business listing.'
 where id=pid and purpose='gallery';
 return path;
end $$;
revoke all on function directory_private.reserve_business_logo(uuid,uuid,text,text,boolean) from public,anon;
grant execute on function directory_private.reserve_business_logo(uuid,uuid,text,text,boolean) to authenticated;
create function public.reserve_business_logo(bid uuid,pid uuid,caption text,credit text,permission boolean) returns text
language sql security invoker set search_path='' as $$select directory_private.reserve_business_logo(bid,pid,caption,credit,permission);$$;
revoke all on function public.reserve_business_logo(uuid,uuid,text,text,boolean) from public,anon;
grant execute on function public.reserve_business_logo(uuid,uuid,text,text,boolean) to authenticated;

create function directory_private.reserve_admin_business_logo(bid uuid,pid uuid,caption text,credit text,evidence text,permission boolean)
returns text language plpgsql security definer set search_path='' as $$
declare path text;
begin
 path:=directory_private.reserve_admin_business_photo(bid,pid,caption,credit,evidence,permission);
 if exists(select 1 from public.business_photo_submissions where id=pid and purpose='gallery' and created_at<now()) then
   raise exception 'Photo reference unavailable' using errcode='22023'; end if;
 update public.business_photo_submissions set purpose='logo',permission_text=
 'An administrator records that the business explicitly authorizes publication of this logo on this business listing. The administrator must inspect the logo and permission evidence before publication.'
 where id=pid and purpose='gallery';
 return path;
end $$;
revoke all on function directory_private.reserve_admin_business_logo(uuid,uuid,text,text,text,boolean) from public,anon;
grant execute on function directory_private.reserve_admin_business_logo(uuid,uuid,text,text,text,boolean) to authenticated;
create function public.reserve_admin_business_logo(bid uuid,pid uuid,caption text,credit text,evidence text,permission boolean)
returns text language sql security invoker set search_path='' as $$select directory_private.reserve_admin_business_logo(bid,pid,caption,credit,evidence,permission);$$;
revoke all on function public.reserve_admin_business_logo(uuid,uuid,text,text,text,boolean) from public,anon;
grant execute on function public.reserve_admin_business_logo(uuid,uuid,text,text,text,boolean) to authenticated;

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
   if s.purpose='logo' then
     -- The business row lock above serializes approvals: the earlier logo steps down first.
     update public.business_photo_submissions set status='replaced'
     where business_id=s.business_id and purpose='logo' and status='approved' and id<>pid;
   else
     select coalesce(max(position),-1)+1 into pos from public.business_images where business_id=s.business_id;
     insert into public.business_images(business_id,image_url,alt_text,position,source,source_reference,verified)
     values(s.business_id,'https://www.moholocal.com/api/business-photo/'||s.id,s.caption,pos,'owner_upload','Photo: '||s.credit||'. Owner-provided; publication permission recorded.',true) returning id into gid;
   end if;
 end if;
 update public.business_photo_submissions set status=case when decision='approve' then 'approved' else 'rejected' end,
 reviewed_by=auth.uid(),reviewed_at=now(),review_note=trim(note),gallery_image_id=gid where id=pid;
 return pid;
end $$;

-- Public lookup returns only the published logo's media reference, never submission details.
create function directory_private.business_logo(bid uuid) returns uuid
language sql stable security definer set search_path='' as $$
 select s.id from public.business_photo_submissions s where s.business_id=bid and s.purpose='logo'
 and s.status='approved' and directory_private.business_photo_published(s.object_path);
$$;
revoke all on function directory_private.business_logo(uuid) from public;
grant execute on function directory_private.business_logo(uuid) to anon,authenticated;
create function public.business_logo(bid uuid) returns uuid language sql stable security invoker set search_path='' as $$select directory_private.business_logo(bid);$$;
revoke all on function public.business_logo(uuid) from public;
grant execute on function public.business_logo(uuid) to anon,authenticated;
notify pgrst,'reload schema';
commit;
