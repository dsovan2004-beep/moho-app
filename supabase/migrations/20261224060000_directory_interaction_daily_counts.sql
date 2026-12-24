begin;
-- Daily totals only: no visitor, account, IP, browser, search or contact fields.
create table directory_private.directory_interaction_daily (
  day date not null,
  business_id uuid not null references public.businesses(id) on delete cascade,
  city text not null check (city in ('Mountain House','Tracy','Lathrop','Manteca','Not specified')),
  event text not null check (event in ('listing_view','call_click','website_click','sms_click')),
  interactions integer not null default 1 check (interactions between 1 and 5000),
  primary key(day,business_id,city,event)
);
create index directory_interaction_daily_business on directory_private.directory_interaction_daily(business_id);
alter table directory_private.directory_interaction_daily enable row level security;
revoke all on directory_private.directory_interaction_daily from public,anon,authenticated;

-- The web Worker holds only the public key, so visitors' role may execute this one
-- narrow increment. It cannot read totals. Like the page events themselves, calls can
-- be spoofed; the per-row daily cap bounds inflation. Totals are never proof of leads.
create function public.record_directory_interaction(p_business uuid,p_city text,p_event text) returns void
language plpgsql security definer set search_path='' as $$
begin
  if p_business is null or p_event is null or p_event not in ('listing_view','call_click','website_click','sms_click')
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
revoke all on function public.record_directory_interaction(uuid,text,text) from public,anon,authenticated;
grant execute on function public.record_directory_interaction(uuid,text,text) to anon,authenticated;

create function directory_private.directory_interaction_summary() returns jsonb
language plpgsql stable security definer set search_path='' as $$
declare today date:=(now() at time zone 'America/Los_Angeles')::date; first_day date; city_rows jsonb; business_rows jsonb;
begin
  if not directory_private.is_admin() or not exists(select 1 from auth.users u where u.id=auth.uid() and u.email_confirmed_at is not null and u.is_anonymous is not true and (u.banned_until is null or u.banned_until<now())) then
    raise exception 'Administrator required' using errcode='42501';
  end if;
  select min(day) into first_day from directory_private.directory_interaction_daily;
  select jsonb_agg(jsonb_build_object('city',c.city,'event',e.event,'last7',coalesce(t.last7,0),'last30',coalesce(t.last30,0)) order by c.position,e.position) into city_rows
  from (values (1,'Mountain House'),(2,'Tracy'),(3,'Lathrop'),(4,'Manteca'),(5,'Not specified')) c(position,city)
  cross join (values (1,'listing_view'),(2,'call_click'),(3,'website_click'),(4,'sms_click')) e(position,event)
  left join (
    select d.city,d.event,sum(d.interactions) filter(where d.day>=today-6) last7,sum(d.interactions) last30
    from directory_private.directory_interaction_daily d where d.day between today-29 and today group by d.city,d.event
  ) t on t.city=c.city and t.event=e.event;
  select coalesce(jsonb_agg(to_jsonb(b) order by b.contacts30 desc,b.views30 desc,b.name,b.id),'[]'::jsonb) into business_rows from (
    select b.id,b.name,
      coalesce(sum(d.interactions) filter(where d.event='listing_view' and d.day>=today-6),0) views7,
      coalesce(sum(d.interactions) filter(where d.event<>'listing_view' and d.day>=today-6),0) contacts7,
      coalesce(sum(d.interactions) filter(where d.event='listing_view'),0) views30,
      coalesce(sum(d.interactions) filter(where d.event<>'listing_view'),0) contacts30
    from directory_private.directory_interaction_daily d join public.businesses b on b.id=d.business_id
    where d.day between today-29 and today group by b.id,b.name
    order by contacts30 desc,views30 desc,b.name,b.id limit 25
  ) b;
  return jsonb_build_object('start_day_7',today-6,'start_day_30',today-29,'end_day',today,'first_recorded_day',first_day,'cities',city_rows,'businesses',business_rows);
end $$;
revoke all on function directory_private.directory_interaction_summary() from public,anon,authenticated;
grant execute on function directory_private.directory_interaction_summary() to authenticated;
create function public.admin_directory_interaction_summary() returns jsonb
language sql stable security invoker set search_path='' as $$ select directory_private.directory_interaction_summary(); $$;
revoke all on function public.admin_directory_interaction_summary() from public,anon,authenticated;
grant execute on function public.admin_directory_interaction_summary() to authenticated;
notify pgrst,'reload schema';
commit;
