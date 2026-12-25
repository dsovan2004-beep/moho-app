-- Owners can read the daily totals of a listing they own, and Get Directions taps are
-- counted. No existing total, listing, owner or access rule is changed.
begin;
set local lock_timeout='2s';
set local statement_timeout='30s';
alter table directory_private.directory_interaction_daily drop constraint directory_interaction_daily_event_check;
alter table directory_private.directory_interaction_daily add constraint directory_interaction_daily_event_check
  check (event in ('listing_view','call_click','website_click','sms_click','directions_click'));

-- Same function as before with one more accepted event; its grants are kept.
create or replace function public.record_directory_interaction(p_business uuid,p_city text,p_event text) returns void
language plpgsql security definer set search_path='' as $$
begin
  if p_business is null or p_event is null or p_event not in ('listing_view','call_click','website_click','sms_click','directions_click')
    or (p_city is not null and p_city not in ('Mountain House','Tracy','Lathrop','Manteca')) then
    raise exception 'Invalid interaction' using errcode='22023';
  end if;
  if not exists(select 1 from public.businesses b where b.id=p_business and b.status='approved' and b.verified=true) then
    raise exception 'Listing not available' using errcode='22023';
  end if;
  insert into directory_private.directory_interaction_daily as t(day,business_id,city,event)
    values((now() at time zone 'America/Los_Angeles')::date,p_business,coalesce(p_city,'Not specified'),p_event)
    on conflict(day,business_id,city,event) do update set interactions=t.interactions+1 where t.interactions<5000;
end $$;

-- Totals only, for one listing, and only for the account whose claim was approved.
-- The table itself stays unreadable to every signed-in and signed-out visitor.
create function directory_private.owner_listing_numbers(bid uuid) returns jsonb
language plpgsql stable security definer set search_path='' as $$
declare today date:=(now() at time zone 'America/Los_Angeles')::date; totals jsonb;
begin
  if not directory_private.business_photo_account()
    or not exists(select 1 from public.business_owners o where o.business_id=bid and o.user_id=auth.uid()) then
    raise exception 'Approved ownership required' using errcode='42501';
  end if;
  select jsonb_agg(jsonb_build_object('event',e.event,'last7',coalesce(t.last7,0),'last30',coalesce(t.last30,0)) order by e.position) into totals
  from (values (1,'listing_view'),(2,'call_click'),(3,'sms_click'),(4,'website_click'),(5,'directions_click')) e(position,event)
  left join (
    select d.event,sum(d.interactions) filter(where d.day>=today-6) last7,sum(d.interactions) last30
    from directory_private.directory_interaction_daily d
    where d.business_id=bid and d.day between today-29 and today group by d.event
  ) t on t.event=e.event;
  return jsonb_build_object('start_day_7',today-6,'start_day_30',today-29,'end_day',today,'totals',totals);
end $$;
revoke all on function directory_private.owner_listing_numbers(uuid) from public,anon,authenticated;
grant execute on function directory_private.owner_listing_numbers(uuid) to authenticated;
create function public.owner_listing_numbers(bid uuid) returns jsonb
language sql stable security invoker set search_path='' as $$ select directory_private.owner_listing_numbers(bid); $$;
revoke all on function public.owner_listing_numbers(uuid) from public,anon,authenticated;
grant execute on function public.owner_listing_numbers(uuid) to authenticated;
notify pgrst,'reload schema';
commit;
