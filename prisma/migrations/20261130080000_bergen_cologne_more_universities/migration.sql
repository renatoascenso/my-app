-- Data: more universities in Bergen (University of Bergen, Western Norway University of Applied Sciences)
-- and Cologne (TH Köln, German Sport University Cologne).
-- Sources checked 2026-11-30 on the schools' own sites; every housing row carries its source link.
-- KStW (Kölner Studierendenwerk) doesn't publish a room price list on its English pages, so the
-- TH Köln row has no price.
-- Campus coordinates are approximate (from the address) and can be corrected in the admin panel.
-- Skips anything that already exists (same pattern as the Lisbon migration).

INSERT INTO "University" ("id","citySlug","name","shortName","parentUniversity","fields","website","housingPageUrl","offersHousing","housingSummary","published","lastCheckedAt","lastEditedBy","updatedAt") VALUES
('seed_bgo_uib','bergen','University of Bergen','UiB',NULL,ARRAY['HUMANITIES','SOCIAL_SCIENCES','LAW','ECONOMICS','NATURAL_SCIENCES','MEDICINE','COMPUTER_SCIENCE','ARTS_DESIGN']::"StudyField"[],
 'https://www.uib.no/en','https://www.uib.no/en/for-students/exchange-program/student-housing-for-international-students','PARTNER',
 'Exchange students and international master''s students applying from abroad are guaranteed a place in a student dorm run by the student welfare organisation Sammen, if they apply by 15 May (autumn) or 1 November (spring) and arrive at the start of the semester. Room type and location aren''t guaranteed, and short-term students get shared rooms. Most end up at Fantoft, where rent in 2026 is NOK 3,800 (shared room) to 8,800 a month, with internet, water and heating included but not electricity. Regular degree students and PhD candidates aren''t covered by the guarantee.',
 true,'2026-11-30','initial import',NOW()),
('seed_bgo_hvl','bergen','Western Norway University of Applied Sciences','HVL',NULL,ARRAY['ENGINEERING','COMPUTER_SCIENCE','BUSINESS','SOCIAL_SCIENCES','ARTS_DESIGN','MEDICINE']::"StudyField"[],
 'https://www.hvl.no/en/','https://www.hvl.no/en/campus-life/campus-life-in-bergen/accommodation-in-bergen/','PARTNER',
 'Full-semester exchange students (5–6 months) get a housing guarantee from Sammen if they apply by 15 May (autumn) or 1 November (spring); wait for HVL''s email, which says which queue to apply to. Half-semester students can get Sammen housing only in spring and if there''s room. Full-degree students apply by 15 April, without a guarantee. For stays under five months HVL suggests Bergen Hostel Montana, which gives HVL students reduced prices.',
 true,'2026-11-30','initial import',NOW()),
('seed_cgn_thk','cologne','TH Köln – University of Applied Sciences','TH Köln',NULL,ARRAY['ENGINEERING','COMPUTER_SCIENCE','ARCHITECTURE','ARTS_DESIGN','BUSINESS','SOCIAL_SCIENCES','NATURAL_SCIENCES']::"StudyField"[],
 'https://www.th-koeln.de/en/','https://www.th-koeln.de/en/international_office/accommodation_54136.php','PARTNER',
 'TH Köln has no dormitories of its own. The Kölner Studierendenwerk (KStW) runs more than 90 dorms with about 4,900 places, open to all Cologne students, mostly rooms in shared flats; you can register before you''re admitted, the wait can be six months or more, and you must confirm your interest every 30 days. KStW says exchange students staying a few months are likely to get a room straight away. On the private market TH Köln puts the average at €672 a month for a room in a shared flat and €714 for an apartment, utilities included.',
 true,'2026-11-30','initial import',NOW()),
('seed_cgn_dshs','cologne','German Sport University Cologne','GSU',NULL,ARRAY['NATURAL_SCIENCES','MEDICINE','SOCIAL_SCIENCES','BUSINESS']::"StudyField"[],
 'https://www.dshs-koeln.de/en/','https://www.dshs-koeln.de/en/university/campus-life/housing-and-lodging','YES',
 'GSU has four halls of residence on its Müngersdorf campus with 77 furnished units, for its own students only. Exchange students who ask for a room are guaranteed one on campus, at about €300–450 a month depending on the hall; they apply through the International Office with their enrolment application, sign for at least one full semester and pay the full rent and deposit before arrival. KStW''s 357-place tower on campus is being refurbished until the end of 2027.',
 true,'2026-11-30','initial import',NOW())
ON CONFLICT ("citySlug","name") DO NOTHING;

INSERT INTO "Campus" ("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
SELECT v.* FROM (VALUES
  ('seed_bgo_uib_c1','seed_bgo_uib','Main campus (Nygårdshøyden)','Muséplass 1, 5007 Bergen',60.3870,5.3220,true,0,NOW()),
  ('seed_bgo_hvl_c1','seed_bgo_hvl','Kronstad campus','Inndalsveien 28, 5063 Bergen',60.3695,5.3505,true,0,NOW()),
  ('seed_cgn_thk_c1','seed_cgn_thk','Deutz campus','Betzdorfer Straße 2, 50679 Köln',50.9370,6.9870,true,0,NOW()),
  ('seed_cgn_dshs_c1','seed_cgn_dshs','Müngersdorf campus','Am Sportpark Müngersdorf 6, 50933 Köln',50.9370,6.8710,true,0,NOW())
) AS v("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "UniversityHousing" ("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl","published","lastCheckedAt","lastEditedBy","updatedAt")
SELECT v."id",v."universityId",v."campusId",v."name",v."provider",v."description",v."audiences"::"StudyLevel"[],v."roomTypes",v."priceMin"::int,v."priceMax"::int,v."currency",v."applicationUrl",v."sourceUrl",true,DATE '2026-11-30','initial import',NOW() FROM (VALUES
  ('seed_bgo_uib_h1','seed_bgo_uib',NULL,'Fantoft student housing','Sammen',
   'Bergen''s largest student housing complex. 2026 rent NOK 3,800 (shared room) to 8,800 a month, internet, water and heating included, electricity extra. Guaranteed for new exchange and international master''s students who apply by 15 May / 1 November; allocations are random.',
   '{EXCHANGE,MASTER}','Shared and single rooms, apartments',3800,8800,'NOK ',
   'https://sammen.no/en/boligressurser/for-students-with-housing-guarantee','https://www.uib.no/en/for-students/exchange-program/student-housing-for-international-students'),
  ('seed_bgo_hvl_h1','seed_bgo_hvl',NULL,'Sammen student housing (housing guarantee)','Sammen',
   'Guaranteed for full-semester exchange students who apply by 15 May (autumn) or 1 November (spring) in the queue HVL names in its email. Half-semester stays only in spring, subject to capacity.',
   '{EXCHANGE}','Rooms in student housing',NULL,NULL,'NOK ',
   'https://sammen.no/en/boligressurser/for-students-with-housing-guarantee','https://www.hvl.no/en/campus-life/campus-life-in-bergen/accommodation-in-bergen/'),
  ('seed_cgn_thk_h1','seed_cgn_thk',NULL,'KStW dormitories','Kölner Studierendenwerk (KStW)',
   'More than 90 dorms with about 4,900 places for all Cologne students, mostly rooms in shared flats. Register online (free, no admission letter needed), then confirm every 30 days; waits can be six months or more, but short-stay exchange students are usually offered a room quickly.',
   '{ALL}','Rooms in shared flats, small apartments',NULL,NULL,'€',
   'https://www.kstw.de/en/student-housing/application/','https://www.th-koeln.de/en/international_office/accommodation_54136.php'),
  ('seed_cgn_dshs_h1','seed_cgn_dshs','seed_cgn_dshs_c1','GSU halls of residence A–D','German Sport University Cologne',
   '77 furnished units on campus: single rooms with shared bathrooms in Halls A–C, singles and twins with their own bathroom in Hall D. Exchange students pay about €300–450 a month; contracts run one semester at a time (1 Oct – 31 Mar, 1 Apr – 30 Sep), up to three semesters. Guaranteed for exchange students who apply.',
   '{ALL}','Single and twin rooms',300,450,'€',
   NULL,'https://www.dshs-koeln.de/en/studium/vor-dem-studium/study-at-spoho')
) AS v("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;
