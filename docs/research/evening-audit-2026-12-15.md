# Evening legacy audit, home-care coverage and Activity investigation — December 15, 2026

Resident outcome: remove unsupported contacts from public discovery, correct real center contacts, add useful non-medical care options across four cities and investigate Activity with scoped evidence. Data-only increment; existing stack/security/editorial workflow retained.

## Published additions

- **AEA Homecare Agency** `ca99e955-ba10-4f88-bcf9-cd5c82aed5be`. [Source](https://www.aeahomecareagency.com/contact/). (916) 857-3552; 17036 S Harlan Road, Lathrop, CA 95330. Four named cities: Mountain House, Tracy, Lathrop, Manteca. Advertised non-medical home assistance, companionship and respite.
- **Legacy Home Care** `b1f905fd-ac71-4d13-9f61-87bce9d5f35f`. [Source](https://www.legacyhcs.com/areas-we-serve). (209) 800-7333; 4701 Sisk Road, Suite 103, Modesto, CA 95356. Four named cities: Mountain House, Tracy, Lathrop, Manteca. Advertised non-medical home assistance, companionship and respite.

AEA current homepage/contact explicitly names four cities and currentLathropoffice; Legacy area/companion pages explicitly name them from Modesto office. Non-medical care only. No independentHCOlicense, caregiverregistry/backgroundscreening/CPR/insurance/suitability/quality/availability validation. No clients/medicaldetails/photos/testimonials/ratings imported. No generic errands/taxi or clinical-nursing tag. Two distinctproviders, not eight because coverage overlaps cities.

## Individually audited legacy records

- **Code Ninjas Tracy** `5262b454-9589-4c33-a5ba-c0e453bf1258`: legacy2098328101/3830WCloverRd/genericbrandURL replaced with **(209)319-0600,1841W11thStreet,TracyCA95377**, [exact brand center](https://www.codeninjas.com/locations/en-us/ca/tracy/coding-school-cn-618.html). BrandZIP95377 preferred over marketingterms95376; no visitor location guessed. ScopeTracycenteronly, not tutoringhomevisits or Lathropbranch.
- **Sylvan Learning Manteca** `cd7233d5-f1dd-43f6-886c-a6cd52d32ea7`: legacy2092398008/2490WYosemiteAve/genericbrandURL replaced with **(209)207-0005,1162SMainStreet,MantecaCA95337**, [exact center](https://www.sylvanlearning.com/locations/us/ca/manteca-tutoring/manteca-ripon/). Team page hours conflict with currentcenterpage, so hoursnotpublished. Nearbyfamilyreferences do not establish mobiletravel or Lathropbranch. ScopeManteca centeronly.
- **Code Ninjas Lathrop** `155af88c-fdba-4765-8540-215c3b7171cb` and **Sylvan Learning Lathrop** `47c72338-6e42-405a-ad99-29d127ce371c`: exactLathropidentity/address/phone not substantiated after individualbrand/localitysearches. Corresponding official nearbycenters have different contacts. Each unclaimed record had no scopedcheck. Guarded reversible hold sets pending/verifiedfalse/needsreviewtrue and retains fullprivatebeforeafter. Not a closure/fraud finding or automaticmerge; newprimaryevidence can restorecorrectidentity. Otherlegacys remain individuallyaudited, not blanketremoved.

Twoexistingcorrections preserve originalMarch12created_at and verified_at(null); replace unsupportedqualitycopy with scopedprogram/contactdescriptions.2newpublicationaudits+2correctionaudits+2holdaudits.4actualpublicchecks, nofreshpubliccheckcreatedforunsupportedholds. Publicdatareadback HTTP2004businesses/4checks exactcontacts/areas;2heldrecords absentanonymouspublicquery. No secrets/accesschanges.

## Activity investigation

Read-only Supabase endpoint logs **Dec16 02:00–03:23UTC / Dec15 18:00–19:23Pacific**: businesses176HTTP200/1HTTP206,events14HTTP200,checks2HTTP200,pets2HTTP200. Not attribution to Activityorvisitors.

Separate24hwindow Dec15 03:23UTC–Dec16 03:23UTC: unexpectedstatuses businesses13x401/10x406,posts3x401,events1x401/10x406,pets2x401. No5xx/414 recorded for selected exactendpoints. Privacy-preservingclientclasses:5business401 node-tool,1browser/no-knownreferrer,remaining401/406 other/no-knownreferrer. Noquerystrings,PII,JWTs or fullheaders copied. Missingbrowserreferrer doesnotidentifyWorker versus otherclient; cannotattribute failures toActivity orassertall401sarelocaltools. Earlierlocalwildcardselect401resolved separately; nocausalshortcut.

All4cityproductionActivityloadedthispass andshowsnewhomecareentries; correctedcenterchecks accepted via publicreadback/details. Noactual failingActivity request orcorrelatedWorkertracecaptured; rootcauseOPEN. No speculativepermissionschange,retryexpansion orcodefix. Next: capture actualsafe stage/status/code plusWorkerrequest evidence onreproduction, whilecontinuingusefuldatawork.

## Public acceptance

Normalbrowserall4cityActivityandDirectoryNewestshowbothhomecareproviders. Fourdetailscall/source fields accepted: AEA9168573552,Legacy2098007333,CodeNinjas2093190600,Sylvan2070005. Anonymousreadback provesheldrecordsarenotpublic andall4publiccheckedrecords match. Noappcode/buildneeded. No calls,forms,messages,accounts,photos or fabricatedengagement.

FBresearch steering handled separately [aggregate findings](fb-resident-needs-2026-12-15-evening.md). FBUNPUBLISHED;photo tasksOPEN/satellite retained;petreportingLIVE. ScheduledTuesday09:00refresh has no completedentryfound; do notbackfillthiseveningincrementasfullscheduledcompletion. Moreevents/near-termfreshnessremainopen.
