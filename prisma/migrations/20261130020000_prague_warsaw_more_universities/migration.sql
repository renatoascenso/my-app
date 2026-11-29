-- Data: more universities in Prague (Charles University, Czech Technical University)
-- and Warsaw (University of Warsaw, Warsaw University of Technology, Kozminski University).
-- Sources checked 2026-11-29 on the schools' own sites and price lists; every housing row carries its source link.
-- Prague dorms are priced per bed per night; monthly figures here are × 30 nights.
-- Campus coordinates are approximate (from the address) and can be corrected in the admin panel.
-- Skips anything that already exists (same pattern as the Lisbon migration).

INSERT INTO "University" ("id","citySlug","name","shortName","parentUniversity","fields","website","housingPageUrl","offersHousing","housingSummary","published","lastCheckedAt","lastEditedBy","updatedAt") VALUES
('seed_prg_cuni','prague','Charles University','Charles Uni',NULL,ARRAY['HUMANITIES','SOCIAL_SCIENCES','LAW','ECONOMICS','NATURAL_SCIENCES','MEDICINE','COMPUTER_SCIENCE']::"StudyField"[],
 'https://cuni.cz/UKEN-1.html','https://kam.cuni.cz/KAMEN-297.html','YES',
 'Charles University runs its own dormitories across Prague. From May 2026 a bed costs CZK 89–444 a night depending on the dorm and room (about CZK 2,700–13,300 a month); double rooms mostly cost CZK 126–226 a night. International students book through their faculty; a reservation is confirmed once you pay a CZK 2,100 long-term deposit and the first month''s rent.',
 true,'2026-11-29','initial import',NOW()),
('seed_prg_cvut','prague','Czech Technical University in Prague','CTU',NULL,ARRAY['ENGINEERING','COMPUTER_SCIENCE','ARCHITECTURE','NATURAL_SCIENCES']::"StudyField"[],
 'https://www.cvut.cz/en','https://www.suz.cvut.cz/en/dormitory-accommodation/price-list-documents','YES',
 'CTU''s dormitories (Strahov, Podolí, Masarykova, Bubeneč, Sinkuleho, Hlávkova, Orlík and Dejvická) are run by its Service Facilities Administration. From September 2026 students pay CZK 92–280 per bed per night, about CZK 2,760–8,400 a month, with a minimum stay of 30 days. Most rooms are doubles; living alone in a double costs 70% more.',
 true,'2026-11-29','initial import',NOW()),
('seed_waw_uw','warsaw','University of Warsaw','UW',NULL,ARRAY['HUMANITIES','SOCIAL_SCIENCES','LAW','ECONOMICS','BUSINESS','NATURAL_SCIENCES','COMPUTER_SCIENCE']::"StudyField"[],
 'https://en.uw.edu.pl/','https://bwz.uw.edu.pl/en/incoming/students-and-phd-candidates-incoming/short-term-studies-incoming/incoming-students/before-you-arrive/accepted-student/costs-of-living/','YES',
 'The University of Warsaw has seven dormitories with about 2,700 places around the city, and exchange students are given rooms from a pool reserved for them. Rent is about PLN 600–1,000 a month depending on the dorm and room type, plus a refundable deposit paid on arrival. A room in a private shared flat costs about PLN 1,000–1,500.',
 true,'2026-11-29','initial import',NOW()),
('seed_waw_pw','warsaw','Warsaw University of Technology','WUT',NULL,ARRAY['ENGINEERING','COMPUTER_SCIENCE','ARCHITECTURE','NATURAL_SCIENCES','BUSINESS']::"StudyField"[],
 'https://eng.pw.edu.pl/','https://www.students.pw.edu.pl/Resources/Students-Life/Accommodation','LIMITED',
 'WUT has 11 dormitories in Warsaw, mostly double and triple rooms, at PLN 420–770 a month for 2026–27 with electricity, water and internet included, plus a PLN 500 guarantee fee. Rooms are allocated through a recruitment process before each semester and aren''t guaranteed; short-term exchange students may not get one.',
 true,'2026-11-29','initial import',NOW()),
('seed_waw_kozminski','warsaw','Kozminski University','Kozminski',NULL,ARRAY['BUSINESS','ECONOMICS','LAW','SOCIAL_SCIENCES']::"StudyField"[],
 'https://www.kozminski.edu.pl/en','https://www.kozminski.edu.pl/en/community/welcome-point/accommodation','PARTNER',
 'Kozminski has no dormitory of its own. Its Welcome Point recommends partner private dormitories, such as Xior (3–4 km from campus) and Zeitraum Solec, with student discounts, and shares verified flat offers. The Kozminski Life app has an accommodation group for finding flatmates.',
 true,'2026-11-29','initial import',NOW())
ON CONFLICT ("citySlug","name") DO NOTHING;

INSERT INTO "Campus" ("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
SELECT v.* FROM (VALUES
  ('seed_prg_cuni_c1','seed_prg_cuni','Carolinum (main building)','Ovocný trh 560/5, 116 36 Praha 1',50.0866,14.4235,true,0,NOW()),
  ('seed_prg_cvut_c1','seed_prg_cvut','Dejvice campus','Jugoslávských partyzánů 1580/3, 160 00 Praha 6',50.1035,14.3920,true,0,NOW()),
  ('seed_waw_uw_c1','seed_waw_uw','Main campus','Krakowskie Przedmieście 26/28, 00-927 Warszawa',52.2400,21.0190,true,0,NOW()),
  ('seed_waw_pw_c1','seed_waw_pw','Central campus','Plac Politechniki 1, 00-661 Warszawa',52.2205,21.0105,true,0,NOW()),
  ('seed_waw_kozminski_c1','seed_waw_kozminski','Campus','Jagiellońska 57/59, 03-301 Warszawa',52.2690,21.0230,true,0,NOW())
) AS v("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "UniversityHousing" ("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl","published","lastCheckedAt","lastEditedBy","updatedAt")
SELECT v."id",v."universityId",v."campusId",v."name",v."provider",v."description",v."audiences"::"StudyLevel"[],v."roomTypes",v."priceMin",v."priceMax",v."currency",v."applicationUrl",v."sourceUrl",true,DATE '2026-11-29','initial import',NOW() FROM (VALUES
  ('seed_prg_cuni_h1','seed_prg_cuni',NULL,'Charles University dormitories','Charles University Dormitories and Refectories (KaM)',
   'Dorms such as Hvězda, Kajetánka, 17. listopadu, Otava and Vltava, and Na Kotli. Standard price list from 1 May 2026: CZK 89 (four-bed room, Na Kotli) to CZK 444 (premium single) per bed per night, shown here × 30 nights. CZK 2,100 long-term deposit plus first month''s rent to confirm.',
   '{ALL}','Single, double and multi-bed rooms',2670,13320,'CZK ',
   NULL,'https://kam.cuni.cz/KAMEN-297-version1-anj_stand_cenik_cen_studentsky_cenik_od_152026.pdf'),
  ('seed_prg_cvut_h1','seed_prg_cvut',NULL,'CTU dormitories','CTU Service Facilities Administration (SFA)',
   'Student price list from 1 September 2026: CZK 92 (four-bed room) to CZK 280 (single with own bathroom, Bubeneč) per bed per night, shown here × 30 nights. Minimum stay 30 days.',
   '{ALL}','Single, double and multi-bed rooms',2760,8400,'CZK ',
   NULL,'https://www.suz.cvut.cz/en/dormitory-accommodation/price-list-documents'),
  ('seed_waw_uw_h1','seed_waw_uw',NULL,'University of Warsaw dormitories','University of Warsaw',
   'Places in seven residence halls, assigned to exchange students from a reserved pool. Rent depends on the dorm and room type; refundable deposit on arrival.',
   '{EXCHANGE}','Single and double rooms',600,1000,'PLN ',
   NULL,'https://bwz.uw.edu.pl/en/incoming/students-and-phd-candidates-incoming/short-term-studies-incoming/incoming-students/before-you-arrive/accepted-student/costs-of-living/'),
  ('seed_waw_pw_h1','seed_waw_pw',NULL,'WUT dormitories','WUT Accommodation Center',
   '11 dormitories in Warsaw; double or triple rooms (singles mostly for PhD students or health reasons). 2026–27 rent with utilities and internet; PLN 500 guarantee fee. Apply through the Electronic Students Accommodation System.',
   '{ALL}','Double and triple rooms',420,770,'PLN ',
   NULL,'https://www.students.pw.edu.pl/Resources/Students-Life/Accommodation'),
  ('seed_waw_kozminski_h1','seed_waw_kozminski',NULL,'Partner private dormitories','Xior, Zeitraum and others (Kozminski partners)',
   'Private student residences recommended by Kozminski''s Welcome Point, with discounts for its students.',
   '{ALL}','Rooms and studios in private dorms',NULL,NULL,'PLN ',
   NULL,'https://www.kozminski.edu.pl/en/community/welcome-point/accommodation')
) AS v("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;
