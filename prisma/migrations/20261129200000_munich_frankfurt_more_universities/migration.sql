-- Data: more universities in Munich (Hochschule München, Munich Business School, Bundeswehr University Munich)
-- and Frankfurt (Frankfurt UAS, ISM Frankfurt).
-- Sources checked 2026-11-29 on the schools' own sites (ISM: a partner university's exchange factsheet);
-- every housing row carries its source link.
-- Campus coordinates are approximate (from the address) and can be corrected in the admin panel.
-- Skips anything that already exists (same pattern as the Lisbon migration).

INSERT INTO "University" ("id","citySlug","name","shortName","parentUniversity","fields","website","housingPageUrl","offersHousing","housingSummary","published","lastCheckedAt","lastEditedBy","updatedAt") VALUES
('seed_muc_hm','munich','Hochschule München University of Applied Sciences','HM',NULL,ARRAY['BUSINESS','ENGINEERING','COMPUTER_SCIENCE','ARCHITECTURE','ARTS_DESIGN','SOCIAL_SCIENCES']::"StudyField"[],
 'https://hm.edu/en/','https://hm.edu/internationales/wege_an_die_hm/exchange/accommodation.en.html','LIMITED',
 'HM has no halls of its own. It gets a small number of furnished rooms from the Studierendenwerk München, only for exchange students from its partner universities, and allocates them by lottery. If you accept one, you pay three months'' rent in advance plus a deposit. Everyone else uses the Studierendenwerk''s private-room service or the private market.',
 true,'2026-11-29','initial import',NOW()),
('seed_muc_mbs','munich','Munich Business School','MBS',NULL,ARRAY['BUSINESS']::"StudyField"[],
 'https://www.munich-business-school.de/en/','https://www.munich-business-school.de/en/mbs/services/accommodation','PARTNER',
 'MBS has rooms reserved for its students with two partners, revo Munich Apartments and The Base Munich (near the Olympiapark), allocated in order of application. Rent is all inclusive and there is no deposit; you sign the contract with the provider, not with MBS.',
 true,'2026-11-29','initial import',NOW()),
('seed_muc_unibw','munich','University of the Bundeswehr Munich','UniBw M',NULL,ARRAY['ENGINEERING','COMPUTER_SCIENCE','BUSINESS','ECONOMICS','SOCIAL_SCIENCES']::"StudyField"[],
 'https://www.unibw.de/home-en','https://unibw.de/internationales-en/inbound/accommodation','LIMITED',
 'The university trains Germany''s officer cadets on a campus in Neubiberg, south-east of Munich. For exchange students from partner universities, its International Office has a handful of furnished double rooms in a Bundeswehr building near the Olympic Park; they can be shared or used alone.',
 true,'2026-11-29','initial import',NOW()),
('seed_fra_uas','frankfurt','Frankfurt University of Applied Sciences','Frankfurt UAS',NULL,ARRAY['BUSINESS','ENGINEERING','COMPUTER_SCIENCE','LAW','SOCIAL_SCIENCES','ARCHITECTURE']::"StudyField"[],
 'https://www.frankfurt-university.de/en/start','https://www.frankfurt-university.de/en/start/international-office/incomings/exchange/living-in-frankfurt','LIMITED',
 'Frankfurt UAS owns no dorms, but its housing office finds rooms for exchange students: you fill in an accommodation form when you apply, get one offer, and hear about it before you arrive. It puts a student dorm room at €390–€800 a month and private housing at €450–€1,200. Degree students apply to the Studierendenwerk Frankfurt halls, which have long waiting lists.',
 true,'2026-11-29','initial import',NOW()),
('seed_fra_ism','frankfurt','ISM International School of Management – Frankfurt','ISM',NULL,ARRAY['BUSINESS']::"StudyField"[],
 'https://en.ism.de/','https://www.kristiania.no/contentassets/458f007768c743e8ba36dfbee0e39e77/factsheet_2025_2026_study_abroad_options_incomings_at_ism.pdf','NO',
 'ISM has no student housing of its own. After admission, its international office sends you an accommodation guide listing student residences, but it can''t guarantee you a room. Cheap rooms in Frankfurt go fast, so start searching early.',
 true,'2026-11-29','initial import',NOW())
ON CONFLICT ("citySlug","name") DO NOTHING;

INSERT INTO "Campus" ("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
SELECT v.* FROM (VALUES
  ('seed_muc_hm_c1','seed_muc_hm','Lothstraße campus','Lothstraße 34, 80335 München',48.1545,11.5535,true,0,NOW()),
  ('seed_muc_mbs_c1','seed_muc_mbs','Campus','Elsenheimerstraße 61, 80687 München',48.1440,11.5170,true,0,NOW()),
  ('seed_muc_unibw_c1','seed_muc_unibw','Neubiberg campus','Werner-Heisenberg-Weg 39, 85579 Neubiberg',48.0805,11.6385,true,0,NOW()),
  ('seed_fra_uas_c1','seed_fra_uas','Nibelungenplatz campus','Nibelungenplatz 1, 60318 Frankfurt am Main',50.1305,8.6920,true,0,NOW()),
  ('seed_fra_ism_c1','seed_fra_ism','Frankfurt campus','Mörfelder Landstraße 55, 60598 Frankfurt am Main',50.0960,8.6750,true,0,NOW())
) AS v("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "UniversityHousing" ("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl","published","lastCheckedAt","lastEditedBy","updatedAt")
SELECT v."id",v."universityId",v."campusId",v."name",v."provider",v."description",v."audiences"::"StudyLevel"[],v."roomTypes",v."priceMin",v."priceMax",v."currency",v."applicationUrl",v."sourceUrl",true,DATE '2026-11-29','initial import',NOW() FROM (VALUES
  ('seed_muc_hm_h1','seed_muc_hm',NULL,'Service-package rooms for exchange students','Studierendenwerk München, through HM''s International Office',
   'Furnished rooms for exchange students from HM partner universities, allocated by lottery. Tick "Yes" for a room in HM''s online application; you can''t apply to the Studierendenwerk directly. Three months'' rent in advance plus a deposit.',
   '{EXCHANGE}','Furnished single rooms',NULL,NULL,'€',
   NULL,'https://hm.edu/internationales/wege_an_die_hm/exchange/accommodation.en.html'),
  ('seed_muc_mbs_h1','seed_muc_mbs',NULL,'revo Munich Apartments','revo Munich (MBS partner)',
   'Contingent for MBS students: a studio on your own at about €1,200 a month, or a shared duplex at about €700 a month. All inclusive, no deposit; lease with revo Munich GmbH.',
   '{ALL}','Studios and shared duplexes',700,1200,'€',
   NULL,'https://www.munich-business-school.de/en/mbs/services/accommodation/revo-munich-apartments'),
  ('seed_muc_mbs_h2','seed_muc_mbs',NULL,'The Base Munich','The Base (MBS partner)',
   'Student residence in northern Munich close to the Olympiapark and BMW Campus, with rooms reserved for MBS students. All inclusive, no deposit.',
   '{ALL}','Furnished apartments',NULL,NULL,'€',
   NULL,'https://www.munich-business-school.de/en/mbs/services/accommodation/the-base-munich'),
  ('seed_muc_unibw_h1','seed_muc_unibw',NULL,'Rooms for exchange students','UniBw M International Office',
   'A few furnished double rooms on one floor of a Bundeswehr building in central Munich, near the Olympic Park, for exchange students from partner universities. Use them as a pair or alone.',
   '{EXCHANGE}','Furnished double rooms',NULL,NULL,'€',
   NULL,'https://unibw.de/internationales-en/inbound/accommodation'),
  ('seed_fra_uas_h1','seed_fra_uas',NULL,'Room offer from the housing office','Frankfurt UAS housing office',
   'One accommodation offer per exchange student, arranged from the form you fill in during your application and confirmed before arrival. Frankfurt UAS''s estimate for a student dorm room.',
   '{EXCHANGE}','Rooms in student dorms',390,800,'€',
   NULL,'https://www.frankfurt-university.de/en/start/international-office/incomings/exchange/living-in-frankfurt'),
  ('seed_fra_ism_h1','seed_fra_ism',NULL,'Student residences from ISM''s accommodation guide','Private student residences',
   'Residences listed in the accommodation guide ISM sends after admission. A room is not guaranteed.',
   '{ALL}','Rooms in student residences',NULL,NULL,'€',
   NULL,'https://www.kristiania.no/contentassets/458f007768c743e8ba36dfbee0e39e77/factsheet_2025_2026_study_abroad_options_incomings_at_ism.pdf')
) AS v("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;
