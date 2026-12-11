-- ALREADY EXECUTED December 10, 2026. Do not rerun.
-- Execute once; preserve private before/after snapshots. No cancellation inferred.
begin;
do $$ begin
 if (select count(*) from events where id in ('d61f50d2-683b-444b-9487-4bc9396d8512','fe7847cc-9e24-44cb-a3f2-7586c0476a57') and status='approved' and location='Unity Center, Mountain House (street address not listed on event page)') <> 2 then
  raise exception 'Expected current breakfast records changed';
 end if;
end $$;
update events set location='Town Hall, Mountain House (confirm event entrance with organizer)', description='City holiday breakfast December 12, 9–10 AM Pacific. The current official page lists Town Hall and one seating, $12 per person ages 2 and up, or a table for eight for $90. Registration is required; space and current booking availability must be checked with the City. Event entrance/street address is not specified in the event body. Website details checked December 10, 2026. The previously listed second seating is no longer supported by the current page.' where id='d61f50d2-683b-444b-9487-4bc9396d8512';
update events set status='pending',needs_review=true,description='EDITORIAL HOLD December 10, 2026: the current official City page lists only the 9–10 AM seating at Town Hall. The previously advertised 10:30 AM seating and Unity Center venue are not supported by the current page. Held from publication pending explicit organizer evidence; this is not a cancellation claim. Original record retained in private before snapshot.' where id='fe7847cc-9e24-44cb-a3f2-7586c0476a57';
commit;
