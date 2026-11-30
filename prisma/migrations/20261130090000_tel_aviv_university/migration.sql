-- Data: Tel Aviv University's Coller School of Management (new city: Tel Aviv).
-- Sources checked 2026-11-30: TAU International's 2026/2027 dormitory prices and contracts, and Coller's
-- exchange "Living in Israel" page. Every housing row carries its source link.
-- Dorm prices are per month. Program-specific contracts (which cover exchange students) are priced in
-- US dollars with utilities included; full-academic-year contracts are in shekels without utilities.
-- The rows use the dollar prices; the shekel prices are quoted in the descriptions.
-- Campus coordinates are approximate (from the address) and can be corrected in the admin panel.
-- Skips anything that already exists (same pattern as the Lisbon migration).

INSERT INTO "University" ("id","citySlug","name","shortName","parentUniversity","fields","website","housingPageUrl","offersHousing","housingSummary","published","lastCheckedAt","lastEditedBy","updatedAt") VALUES
('seed_tlv_coller','tel-aviv','Tel Aviv University – Coller School of Management','Coller','Tel Aviv University',ARRAY['BUSINESS','ECONOMICS']::"StudyField"[],
 'https://en-coller.tau.ac.il/','https://en-coller.tau.ac.il/the-programs/exchange/living-in-israel?tab=2','LIMITED',
 'Coller says the university has very limited on-campus housing for exchange students, so most rent in Tel Aviv, Ramat Aviv or nearby; it tells them to budget about ₪2,500 a month living with roommates to ₪4,500 living alone, and to set aside two to three weeks for flat-hunting. TAU''s own dorms — Einstein next to campus and Broshim a 10-minute walk away — cost $1,070–2,150 a month in 2026–27 on program-specific contracts (utilities included, payable from abroad), or ₪1,584–4,278 plus utilities on a full-year contract that needs an Israeli bank account.',
 true,'2026-11-30','initial import',NOW())
ON CONFLICT ("citySlug","name") DO NOTHING;

INSERT INTO "Campus" ("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
SELECT v.* FROM (VALUES
  ('seed_tlv_coller_c1','seed_tlv_coller','Ramat Aviv campus','Haim Levanon St 55, Ramat Aviv, Tel Aviv',32.1130,34.8045,true,0,NOW())
) AS v("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "UniversityHousing" ("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl","published","lastCheckedAt","lastEditedBy","updatedAt")
SELECT v."id",v."universityId",v."campusId",v."name",v."provider",v."description",v."audiences"::"StudyLevel"[],v."roomTypes",v."priceMin"::int,v."priceMax"::int,v."currency",v."applicationUrl",v."sourceUrl",true,DATE '2026-11-30','initial import',NOW() FROM (VALUES
  ('seed_tlv_coller_h1','seed_tlv_coller','seed_tlv_coller_c1','Einstein dormitories','Tel Aviv University (TAU International)',
   'Shared rooms in shared apartments next to campus. 2026–27 program-specific contracts: $1,070 (degree programs) to $1,170 (semester programs) a month with ₪370 of utilities included; full-year contract ₪1,584 a month plus utilities, ₪4,000 deposit and two months up front. Very limited places for exchange students.',
   '{ALL}','Shared rooms in shared apartments',1070,1170,'$',
   NULL,'https://international.tau.ac.il/housing?tab=4'),
  ('seed_tlv_coller_h2','seed_tlv_coller',NULL,'Broshim dormitories','Tel Aviv University (TAU International)',
   'Single rooms in shared apartments, studios and couples'' apartments about a 10-minute walk from campus. 2026–27 program-specific contracts: $1,250–1,950 (degree programs) or $1,350–2,050 (semester programs) a month, utilities included; full-year contract ₪2,372–4,278 a month plus utilities. Contracts can''t be ended early unless an approved replacement is found.',
   '{ALL}','Single rooms in shared apartments, studios',1250,2050,'$',
   NULL,'https://international.tau.ac.il/housing?tab=4')
) AS v("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;
