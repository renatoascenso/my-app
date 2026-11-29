-- Data: universities in Lyon, Berlin, Munich, Frankfurt and Cologne.
-- Sources checked 2026-11-29 on the schools' and student unions' own sites; every housing row carries its source link.
-- Campus coordinates are approximate (from the address) and can be corrected in the admin panel.
-- Skips anything that already exists (same pattern as the Lisbon migration).

INSERT INTO "University" ("id","citySlug","name","shortName","parentUniversity","fields","website","housingPageUrl","offersHousing","housingSummary","published","lastCheckedAt","lastEditedBy","updatedAt") VALUES
('seed_lyo_emlyon','lyon','emlyon business school','emlyon',NULL,ARRAY['BUSINESS','ECONOMICS']::"StudyField"[],
 'https://em-lyon.com/en','https://em-lyon.com/en/student/bachelor/global-bba/exchange-students','LIMITED',
 'emlyon''s on-campus housing is limited and not guaranteed: rooms in two residences five minutes'' walk from the Écully campus, Le Galion and Le Drakkar (run by Cardinal Campus), go first come, first served. Once enrolled, you get a code for emlyon''s housing platform with rentals and roommates near campus. Most landlords want a guarantor with French income; a rent-guarantee service can stand in.',
 true,'2026-11-29','initial import',NOW()),
('seed_ber_esmt','berlin','ESMT Berlin','ESMT',NULL,ARRAY['BUSINESS']::"StudyField"[],
 'https://esmt.berlin/','https://esmt.berlin/degrees/student-life/moving-berlin','LIMITED',
 'ESMT runs seven shared flats near its campus by the Schlossplatz, one of them for women only. Full-time students can apply for a single or double room; rent is set each year at cost and includes water, electricity, heating and Wi-Fi. Places are not guaranteed; ESMT puts private rooms in shared flats at €400–€800 a month.',
 true,'2026-11-29','initial import',NOW()),
('seed_muc_tum','munich','TUM School of Management','TUM','Technical University of Munich',ARRAY['BUSINESS','ECONOMICS','ENGINEERING']::"StudyField"[],
 'https://www.mgt.tum.de/','https://www.tum.de/en/university-life/accommodations/student-halls-of-residence','LIMITED',
 'TUM has no halls of its own; most are run by the Studierendenwerk München and cost about €400–€600 a month plus a deposit. Exchange students can''t apply to the Studierendenwerk directly: TUM''s international office places them in a small allocation of rooms. Apply early, as the halls are in high demand.',
 true,'2026-11-29','initial import',NOW()),
('seed_muc_lmu','munich','LMU Munich School of Management','LMU','Ludwig-Maximilians-Universität München',ARRAY['BUSINESS','ECONOMICS']::"StudyField"[],
 'https://www.som.lmu.de/en/','https://www.lmu.de/en/workspace-for-students/student-life/housing/','LIMITED',
 'LMU has no halls of its own. Degree students apply to the Studierendenwerk München (about €400–€600 a month); exchange students get only a very limited number of places through LMU. A room on the private market averages about €750 a month.',
 true,'2026-11-29','initial import',NOW()),
('seed_fra_fs','frankfurt','Frankfurt School of Finance & Management','Frankfurt School',NULL,ARRAY['BUSINESS','ECONOMICS']::"StudyField"[],
 'https://www.frankfurt-school.de/en','https://www.frankfurt-school.de/en/about/campus/dorms','PARTNER',
 'Frankfurt School has a contingent of furnished apartments in an i Live residence next to campus that you can only get through the school, at about €770 a month with all running costs included (contracts 1 August–31 July). i Live also rents more rooms directly.',
 true,'2026-11-29','initial import',NOW()),
('seed_fra_goethe','frankfurt','Goethe University Frankfurt – Faculty of Economics and Business','Goethe','Goethe University Frankfurt',ARRAY['BUSINESS','ECONOMICS']::"StudyField"[],
 'https://www.wiwi.uni-frankfurt.de/','https://www.swffm.de/en/','NO',
 'Goethe University has no housing of its own. The Studierendenwerk Frankfurt runs student halls across the city, with rent that varies by building, utilities usually included and a deposit of two months'' rent; expect long waiting lists. Private rooms start at around €500 a month.',
 true,'2026-11-29','initial import',NOW()),
('seed_cgn_uzk','cologne','University of Cologne – Faculty of Management, Economics and Social Sciences','UoC','University of Cologne',ARRAY['BUSINESS','ECONOMICS','SOCIAL_SCIENCES']::"StudyField"[],
 'https://wiso.uni-koeln.de/en/','https://uni-koeln.de/en/studying-teaching/international/study-in-cologne/accommodation-for-international-students','PARTNER',
 'The university has no halls itself; the Kölner Studierendenwerk (KSTW) runs about 90 halls with 5,000 places for students of all Cologne universities, at low rents. Apply online, for free, three to six months before you start. Exchange students staying a few months are often offered a room straight away. A room in a shared flat costs about €400–€600.',
 true,'2026-11-29','initial import',NOW())
ON CONFLICT ("citySlug","name") DO NOTHING;

INSERT INTO "Campus" ("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
SELECT v.* FROM (VALUES
  ('seed_lyo_emlyon_c1','seed_lyo_emlyon','Lyon-Écully campus','23 avenue Guy de Collongue, 69130 Écully',45.7860,4.7661,true,0,NOW()),
  ('seed_ber_esmt_c1','seed_ber_esmt','Schlossplatz campus','Schlossplatz 1, 10178 Berlin',52.5170,13.4005,true,0,NOW()),
  ('seed_muc_tum_c1','seed_muc_tum','Main campus','Arcisstraße 21, 80333 München',48.1490,11.5680,true,0,NOW()),
  ('seed_muc_lmu_c1','seed_muc_lmu','Main building','Geschwister-Scholl-Platz 1, 80539 München',48.1508,11.5803,true,0,NOW()),
  ('seed_fra_fs_c1','seed_fra_fs','Campus','Adickesallee 32–34, 60322 Frankfurt am Main',50.1263,8.6880,true,0,NOW()),
  ('seed_fra_goethe_c1','seed_fra_goethe','Westend campus','Theodor-W.-Adorno-Platz 1, 60323 Frankfurt am Main',50.1257,8.6668,true,0,NOW()),
  ('seed_cgn_uzk_c1','seed_cgn_uzk','Main campus','Albertus-Magnus-Platz, 50923 Köln',50.9285,6.9290,true,0,NOW())
) AS v("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "UniversityHousing" ("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl","published","lastCheckedAt","lastEditedBy","updatedAt")
SELECT v."id",v."universityId",v."campusId",v."name",v."provider",v."description",v."audiences"::"StudyLevel"[],v."roomTypes",v."priceMin",v."priceMax",v."currency",v."applicationUrl",v."sourceUrl",true,DATE '2026-11-29','initial import',NOW() FROM (VALUES
  ('seed_lyo_emlyon_h1','seed_lyo_emlyon','seed_lyo_emlyon_c1','Le Galion and Le Drakkar','Cardinal Campus',
   'Two student residences five minutes'' walk from the Écully campus. Rooms are limited and allocated first come, first served.',
   '{ALL}','Furnished rooms and studios',NULL,NULL,'€',
   NULL,'https://em-lyon.com/en/student/bachelor/global-bba/exchange-students'),
  ('seed_ber_esmt_h1','seed_ber_esmt','seed_ber_esmt_c1','ESMT shared flats','ESMT Student Services',
   'Seven shared flats near campus, one for women only, with single and double rooms for full-time students. Rent is set yearly at cost and includes water, electricity, heating and Wi-Fi.',
   '{MASTER}','Single and double rooms in shared flats',NULL,NULL,'€',
   NULL,'https://esmt.berlin/degrees/student-life/moving-berlin'),
  ('seed_muc_tum_h1','seed_muc_tum',NULL,'Studierendenwerk München halls','Studierendenwerk München',
   'Student halls across Munich, run by the student union. Exchange students are placed through TUM''s international office instead of applying directly. Refundable deposit on top of the rent.',
   '{ALL}','Rooms and apartments in student halls',400,600,'€',
   NULL,'https://www.tum.de/en/university-life/accommodations/student-halls-of-residence'),
  ('seed_muc_lmu_h1','seed_muc_lmu',NULL,'Studierendenwerk München halls','Studierendenwerk München',
   'Student halls across Munich. Degree students apply to the Studierendenwerk directly; exchange students get a very limited number of places through LMU.',
   '{ALL}','Rooms and apartments in student halls',400,600,'€',
   NULL,'https://www.lmu.de/en/study/all-degrees-and-programs/programs-for-international-visiting-students/erasmus-and-lmuexchange/housing-for-exchange-students/'),
  ('seed_fra_fs_h1','seed_fra_fs','seed_fra_fs_c1','i Live apartments for Frankfurt School students','i Live (contingent through Frankfurt School)',
   'Furnished 19–22 m² apartments, with all running costs included in the rent. Contracts run 1 August–31 July. Questions go to Frankfurt School''s student dorms team.',
   '{ALL}','Furnished apartments, 19–22 m²',770,770,'€',
   NULL,'https://www.frankfurt-school.de/en/about/campus/dorms'),
  ('seed_fra_goethe_h1','seed_fra_goethe',NULL,'Studierendenwerk Frankfurt halls','Studierendenwerk Frankfurt am Main',
   'Student halls across Frankfurt; rent varies by building and usually includes utilities. Deposit of two months'' rent. Waiting lists are long.',
   '{ALL}','Rooms and apartments in student halls',NULL,NULL,'€',
   NULL,'https://www.swffm.de/en/'),
  ('seed_cgn_uzk_h1','seed_cgn_uzk',NULL,'Kölner Studierendenwerk halls','Kölner Studierendenwerk (KSTW)',
   'About 90 halls with 5,000 places for students of all Cologne universities. The university quotes €141–€361 a month for a room (older figures; check kstw.de for current rents). Apply online, three to six months ahead.',
   '{ALL}','Rooms and apartments in student halls',NULL,NULL,'€',
   'https://www.kstw.de/en/student-housing/','https://uni-koeln.de/en/studying-teaching/international/study-in-cologne/accommodation-for-international-students')
) AS v("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;
