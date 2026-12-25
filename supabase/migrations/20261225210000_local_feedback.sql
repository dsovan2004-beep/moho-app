begin;
-- Signals from locals, for a person to check. Nothing here changes, hides or publishes
-- a listing, and no visitor, account, IP, browser or contact field is stored.
create table directory_private.listing_feedback_daily (
  day date not null,
  business_id uuid not null references public.businesses(id) on delete cascade,
  answer text not null check (answer in ('helpful','wrong_phone','wrong_details','closed','not_my_area','not_helpful')),
  answers integer not null default 1 check (answers between 1 and 25),
  -- Answers not yet looked at by an administrator.
  open_answers integer not null default 1 check (open_answers between 0 and answers),
  primary key(day,business_id,answer)
);
create index listing_feedback_daily_business on directory_private.listing_feedback_daily(business_id);
alter table directory_private.listing_feedback_daily enable row level security;
revoke all on directory_private.listing_feedback_daily from public,anon,authenticated;

create table directory_private.quick_suggestions (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(name) between 2 and 120),
  city text not null check (city in ('Mountain House','Tracy','Lathrop','Manteca')),
  service text check (length(service) between 1 and 160),
  times integer not null default 1 check (times between 1 and 1000),
  first_day date not null,
  last_day date not null,
  handled_at timestamptz
);
create unique index quick_suggestions_waiting on directory_private.quick_suggestions(lower(name),city) where handled_at is null;
create index quick_suggestions_first_day on directory_private.quick_suggestions(first_day);
alter table directory_private.quick_suggestions enable row level security;
revoke all on directory_private.quick_suggestions from public,anon,authenticated;

-- As with interaction totals, the web Worker holds only the public key, so visitors may
-- execute these two narrow writes and read nothing back. Calls can be spoofed; the caps
-- bound the damage, and every answer is only a reason to look.
create function public.record_listing_feedback(p_business uuid,p_answer text) returns void
language plpgsql security definer set search_path='' as $$
begin
  if p_business is null or p_answer is null or p_answer not in ('helpful','wrong_phone','wrong_details','closed','not_my_area','not_helpful') then
    raise exception 'Invalid feedback' using errcode='22023';
  end if;
  if not exists(select 1 from public.businesses b where b.id=p_business and b.status='approved' and b.verified=true) then
    raise exception 'Listing not available' using errcode='22023';
  end if;
  insert into directory_private.listing_feedback_daily as t(day,business_id,answer)
    values((now() at time zone 'America/Los_Angeles')::date,p_business,p_answer)
    on conflict(day,business_id,answer) do update set answers=t.answers+1,open_answers=t.open_answers+1 where t.answers<25;
end $$;
revoke all on function public.record_listing_feedback(uuid,text) from public,anon,authenticated;
grant execute on function public.record_listing_feedback(uuid,text) to anon,authenticated;

create function public.suggest_missing_business(p_name text,p_city text,p_service text) returns void
language plpgsql security definer set search_path='' as $$
declare today date:=(now() at time zone 'America/Los_Angeles')::date;
  v_name text:=trim(regexp_replace(coalesce(p_name,''),'\s+',' ','g'));
  v_service text:=nullif(trim(regexp_replace(coalesce(p_service,''),'\s+',' ','g')),'');
begin
  if length(v_name) not between 2 and 120 or length(v_service)>160
    or p_city is null or p_city not in ('Mountain House','Tracy','Lathrop','Manteca') then
    raise exception 'Invalid suggestion' using errcode='22023';
  end if;
  -- Links, email addresses and phone numbers are refused: they invite spam and private details.
  if concat_ws(' ',v_name,v_service) ~* '(://|www\.|\S@\S+\.|(\d[\s().-]*){7})' then
    raise exception 'Links and contact details are not accepted' using errcode='22023';
  end if;
  perform pg_advisory_xact_lock(hashtextextended('quick_suggestions',0));
  update directory_private.quick_suggestions s set times=least(s.times+1,1000),last_day=today,service=coalesce(s.service,v_service)
    where lower(s.name)=lower(v_name) and s.city=p_city and s.handled_at is null;
  if found then return; end if;
  if (select count(*) from directory_private.quick_suggestions where first_day=today)>=60
    or (select count(*) from directory_private.quick_suggestions where handled_at is null)>=300 then
    raise exception 'Suggestion limit reached' using errcode='P0001';
  end if;
  insert into directory_private.quick_suggestions(name,city,service,first_day,last_day) values(v_name,p_city,v_service,today,today);
end $$;
revoke all on function public.suggest_missing_business(text,text,text) from public,anon,authenticated;
grant execute on function public.suggest_missing_business(text,text,text) to anon,authenticated;

create function directory_private.require_admin() returns void
language plpgsql stable security definer set search_path='' as $$
begin
  if not directory_private.is_admin() or not exists(select 1 from auth.users u where u.id=auth.uid() and u.email_confirmed_at is not null and u.is_anonymous is not true and (u.banned_until is null or u.banned_until<now())) then
    raise exception 'Administrator required' using errcode='42501';
  end if;
end $$;
revoke all on function directory_private.require_admin() from public,anon,authenticated;

create function directory_private.local_feedback() returns jsonb
language plpgsql stable security definer set search_path='' as $$
declare today date:=(now() at time zone 'America/Los_Angeles')::date; totals jsonb; listing_rows jsonb; suggestion_rows jsonb;
begin
  perform directory_private.require_admin();
  select jsonb_build_object('helpful',coalesce(sum(d.answers) filter(where d.answer='helpful'),0),
    'problems',coalesce(sum(d.answers) filter(where d.answer<>'helpful'),0)) into totals
  from directory_private.listing_feedback_daily d where d.day between today-29 and today;
  select coalesce(jsonb_agg(to_jsonb(r) order by r.waiting desc,r.last_day desc,r.name,r.id),'[]'::jsonb) into listing_rows from (
    select b.id,b.name,b.city,sum(d.open_answers) waiting,max(d.day) last_day,
      coalesce(sum(d.open_answers) filter(where d.answer='wrong_phone'),0) wrong_phone,
      coalesce(sum(d.open_answers) filter(where d.answer='wrong_details'),0) wrong_details,
      coalesce(sum(d.open_answers) filter(where d.answer='closed'),0) closed,
      coalesce(sum(d.open_answers) filter(where d.answer='not_my_area'),0) not_my_area,
      coalesce(sum(d.open_answers) filter(where d.answer='not_helpful'),0) not_helpful
    from directory_private.listing_feedback_daily d join public.businesses b on b.id=d.business_id
    where d.answer<>'helpful' and d.open_answers>0 group by b.id,b.name,b.city
    order by waiting desc,last_day desc,b.name,b.id limit 50
  ) r;
  select coalesce(jsonb_agg(to_jsonb(s) order by s.times desc,s.last_day desc,s.name,s.id),'[]'::jsonb) into suggestion_rows from (
    select q.id,q.name,q.city,q.service,q.times,q.last_day from directory_private.quick_suggestions q
    where q.handled_at is null order by q.times desc,q.last_day desc,q.name,q.id limit 100
  ) s;
  return jsonb_build_object('start_day',today-29,'end_day',today,'totals',totals,'listings',listing_rows,'suggestions',suggestion_rows);
end $$;
revoke all on function directory_private.local_feedback() from public,anon,authenticated;
grant execute on function directory_private.local_feedback() to authenticated;
create function public.admin_local_feedback() returns jsonb
language sql stable security invoker set search_path='' as $$ select directory_private.local_feedback(); $$;
revoke all on function public.admin_local_feedback() from public,anon,authenticated;
grant execute on function public.admin_local_feedback() to authenticated;

-- Clears the "to check" mark only. The listing and the daily totals stay as they are.
create function directory_private.close_local_feedback(p_kind text,p_id uuid) returns boolean
language plpgsql security definer set search_path='' as $$
begin
  perform directory_private.require_admin();
  if p_kind='listing' then
    update directory_private.listing_feedback_daily set open_answers=0 where business_id=p_id and answer<>'helpful' and open_answers>0;
  elsif p_kind='suggestion' then
    update directory_private.quick_suggestions set handled_at=now() where id=p_id and handled_at is null;
  else
    raise exception 'Invalid feedback' using errcode='22023';
  end if;
  return found;
end $$;
revoke all on function directory_private.close_local_feedback(text,uuid) from public,anon,authenticated;
grant execute on function directory_private.close_local_feedback(text,uuid) to authenticated;
create function public.admin_close_local_feedback(p_kind text,p_id uuid) returns boolean
language sql security invoker set search_path='' as $$ select directory_private.close_local_feedback(p_kind,p_id); $$;
revoke all on function public.admin_close_local_feedback(text,uuid) from public,anon,authenticated;
grant execute on function public.admin_close_local_feedback(text,uuid) to authenticated;
notify pgrst,'reload schema';
commit;
