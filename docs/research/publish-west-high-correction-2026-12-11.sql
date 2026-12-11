-- ALREADY EXECUTED December 11, 2026. Do not rerun.
-- Scoped corrections: preserve original approval/creation, audit old/new.
begin;
do $fix$ declare r jsonb;oldrow jsonb;newrow jsonb;oldchecks jsonb;begin
for r in select value from jsonb_array_elements('[{"id": "58fe45e0-d890-4652-9c9c-96d061319d50", "old_phone": "(209) 832-8012", "phone": "(209) 830-3370", "address": "1775 W. Lowell Avenue, Tracy, CA 95376", "url": "https://westhigh.tracy.k12.ca.us/about-us/contact-us", "city": "Tracy", "description": "West High School campus in Tracy Unified. Official contact page lists 1775 W. Lowell Avenue and main phone (209) 830-3370. Confirm attendance boundaries, enrollment, programs and visitor arrangements with the school or district.", "extra": "Exact school identity, main phone and campus address checked against the official school contact page; fax is a separate number."}]'::jsonb) loop
select to_jsonb(b) into oldrow from businesses b where id=(r->>'id')::uuid and status='approved' and phone=r->>'old_phone' and claimed=false for update;
if oldrow is null then raise exception 'Expected current record changed: %',r->>'id';end if;
select coalesce(jsonb_agg(to_jsonb(c)),'[]') into oldchecks from listing_checks c where business_id=(r->>'id')::uuid;
update businesses set phone=r->>'phone',address=r->>'address',website=r->>'url',description=r->>'description',source_url=r->>'url',verification_source='first_party_website_desk_check',needs_review=false where id=(r->>'id')::uuid;
insert into listing_checks(business_id,source_url,checked_fields,service_areas,service_tags,scope_note)values((r->>'id')::uuid,r->>'url',array['institution identity','main phone','office/campus address','official website','contact scope'],array[r->>'city'],array['school and district contacts'],'Official school/district website information checked December11,2026. '||(r->>'extra')||' City identifies office/campus location only, not attendance boundaries, enrollment eligibility or mobile coverage. No student/staff personal records, school quality/rating, accreditation, available places, current office hours or owner confirmation validated. Original approval/creation retained.');
select to_jsonb(b) into newrow from businesses b where id=(r->>'id')::uuid;
insert into directory_private.listing_corrections(business_id,previous_values,applied_values,reason,source_reference)values((r->>'id')::uuid,oldrow||jsonb_build_object('listing_checks',oldchecks),newrow||jsonb_build_object('checked_fields',array['institution identity','main phone','office/campus address','official website','contact scope']),'December11 legacy education contact correction against current official source; not a new listing',r->>'url');
end loop;end $fix$;
commit;
