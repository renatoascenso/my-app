-- Data: more universities in Copenhagen (University of Copenhagen, DTU, IT University of Copenhagen)
-- and Stockholm (KTH, Stockholm University, Karolinska Institutet).
-- Sources checked 2026-11-29 on the schools' own sites; every housing row carries its source link.
-- Stockholm University quotes rent per semester; monthly figures here divide by 4.8 months (22 Aug – 15 Jan).
-- Campus coordinates are approximate (from the address) and can be corrected in the admin panel.
-- Skips anything that already exists (same pattern as the Lisbon migration).

INSERT INTO "University" ("id","citySlug","name","shortName","parentUniversity","fields","website","housingPageUrl","offersHousing","housingSummary","published","lastCheckedAt","lastEditedBy","updatedAt") VALUES
('seed_cph_ku','copenhagen','University of Copenhagen','UCPH',NULL,ARRAY['HUMANITIES','SOCIAL_SCIENCES','LAW','ECONOMICS','NATURAL_SCIENCES','MEDICINE','COMPUTER_SCIENCE']::"StudyField"[],
 'https://www.ku.dk/','https://ku.dk/studies/student-life/housing','PARTNER',
 'Exchange students get an invitation to book a room through Housing Foundation Copenhagen about two and a half months before the semester, and almost all of them book this way. Rooms cost about DKK 4,000–10,000 a month. You pay three months'' rent in advance plus a deposit of three months'' rent. Degree students look for dorms themselves through KKIK and S.dk.',
 true,'2026-11-29','initial import',NOW()),
('seed_cph_dtu','copenhagen','Technical University of Denmark','DTU',NULL,ARRAY['ENGINEERING','COMPUTER_SCIENCE','NATURAL_SCIENCES','BUSINESS']::"StudyField"[],
 'https://www.dtu.dk/english','https://www.dtu.dk/english/Education/Student-Guide/Living-in-Denmark/Accommodation','PARTNER',
 'International students and staff at DTU can apply for rooms in residences run by Boligfonden DTU (BDTU), a non-profit foundation; most of them are at the Lyngby campus, north of Copenhagen. You apply on BDTU''s own website.',
 true,'2026-11-29','initial import',NOW()),
('seed_cph_itu','copenhagen','IT University of Copenhagen','ITU',NULL,ARRAY['COMPUTER_SCIENCE','BUSINESS','ARTS_DESIGN']::"StudyField"[],
 'https://en.itu.dk/','https://en.itu.dk/Programmes/International-students/Practical-information-for-international-students','YES',
 'ITU offers furnished dorm rooms, run by Housing Foundation Copenhagen, to all incoming exchange students and to some international degree students in their first year, first come, first served. Signalhuset in Ørestad costs DKK 4,141–4,425 a month plus a DKK 250 service fee, and there''s a DKK 6,925 administration fee each semester. Apply by 1 November (spring) or 1 June (autumn).',
 true,'2026-11-29','initial import',NOW()),
('seed_sto_kth','stockholm','KTH Royal Institute of Technology','KTH',NULL,ARRAY['ENGINEERING','COMPUTER_SCIENCE','ARCHITECTURE','NATURAL_SCIENCES']::"StudyField"[],
 'https://www.kth.se/en','https://www.kth.se/en/student/studier/newatkth/exchange-student/kth-housing','LIMITED',
 'KTH guarantees housing for the first year to tuition-fee-paying bachelor''s and master''s students. Exchange students come third in line and get a room only if one is left. Rent runs from SEK 5,700 a month for a corridor room at Lappis to SEK 10,500 for a studio on campus, with water and electricity included, paid monthly in advance.',
 true,'2026-11-29','initial import',NOW()),
('seed_sto_su','stockholm','Stockholm University','SU',NULL,ARRAY['HUMANITIES','SOCIAL_SCIENCES','LAW','ECONOMICS','BUSINESS','NATURAL_SCIENCES','COMPUTER_SCIENCE']::"StudyField"[],
 'https://www.su.se/english/','https://www.su.se/english/education/student-life/housing-for-international-students','LIMITED',
 'Stockholm University''s Housing Office has furnished rooms and flats for exchange students, tuition-fee-paying students and scholarship holders, but no guarantee. Rent is charged per semester (SEK 28,000–90,750 for 2026–27, utilities and broadband included), in two instalments. Applications open for two weeks each semester; spring 2027 closed on 29 October.',
 true,'2026-11-29','initial import',NOW()),
('seed_sto_ki','stockholm','Karolinska Institutet','KI',NULL,ARRAY['MEDICINE','NATURAL_SCIENCES']::"StudyField"[],
 'https://ki.se/en','https://ki.se/en/about-ki/ki-housing/applying-for-ki-housing/accommodation-areas','YES',
 'KI Housing rents furnished rooms and apartments in Solna and Flemingsberg to incoming international students and researchers at KI, for up to a year. Rent starts at SEK 4,403 a month for an en-suite room at Pax, Solna, with water, heating, electricity, internet and laundry included. A refundable deposit applies.',
 true,'2026-11-29','initial import',NOW())
ON CONFLICT ("citySlug","name") DO NOTHING;

INSERT INTO "Campus" ("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
SELECT v.* FROM (VALUES
  ('seed_cph_ku_c1','seed_cph_ku','City campus','Nørregade 10, 1165 København K',55.6797,12.5724,true,0,NOW()),
  ('seed_cph_dtu_c1','seed_cph_dtu','Lyngby campus','Anker Engelunds Vej 1, 2800 Kongens Lyngby',55.7858,12.5235,true,0,NOW()),
  ('seed_cph_itu_c1','seed_cph_itu','ITU campus','Rued Langgaards Vej 7, 2300 København S',55.6596,12.5910,true,0,NOW()),
  ('seed_sto_kth_c1','seed_sto_kth','KTH Campus','Valhallavägen 79, 114 28 Stockholm',59.3498,18.0707,true,0,NOW()),
  ('seed_sto_su_c1','seed_sto_su','Frescati campus','Universitetsvägen 10, 114 18 Stockholm',59.3650,18.0580,true,0,NOW()),
  ('seed_sto_ki_c1','seed_sto_ki','Campus Solna','Solnavägen 1, 171 77 Solna',59.3486,18.0262,true,0,NOW())
) AS v("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "UniversityHousing" ("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl","published","lastCheckedAt","lastEditedBy","updatedAt")
SELECT v."id",v."universityId",v."campusId",v."name",v."provider",v."description",v."audiences"::"StudyLevel"[],v."roomTypes",v."priceMin",v."priceMax",v."currency",v."applicationUrl",v."sourceUrl",true,DATE '2026-11-29','initial import',NOW() FROM (VALUES
  ('seed_cph_ku_h1','seed_cph_ku',NULL,'Housing Foundation Copenhagen','Housing Foundation Copenhagen',
   'Rooms and flats for exchange students, booked by invitation in late June (autumn) or November (spring). Three months'' rent in advance plus a three-month deposit; strict cancellation rules.',
   '{EXCHANGE}','Rooms in residence halls and shared flats',4000,10000,'DKK ',
   'https://housingfoundation.dk/','https://ku.dk/studies/student-life/housing'),
  ('seed_cph_dtu_h1','seed_cph_dtu',NULL,'Boligfonden DTU (BDTU) residences','Boligfonden DTU',
   'Student residences for international students and staff at DTU, mostly at the Lyngby campus. Apply on bdtu.dk.',
   '{ALL}','Rooms and apartments',NULL,NULL,'DKK ',
   'https://www.bdtu.dk/','https://www.dtu.dk/english/Education/Student-Guide/Living-in-Denmark/Accommodation'),
  ('seed_cph_itu_h1','seed_cph_itu','seed_cph_itu_c1','Signalhuset','Housing Foundation Copenhagen (for ITU)',
   'Hall of residence in Ørestad near the ITU campus: sections of four single rooms sharing two bathrooms and a kitchen. DKK 4,141–4,425 a month plus DKK 250 service fee; DKK 6,925 administration fee per semester. ITU also uses Øresundskollegiet.',
   '{EXCHANGE,BACHELOR,MASTER}','Single rooms in shared sections',4141,4425,'DKK ',
   NULL,'https://en.itu.dk/Programmes/International-students/Practical-information-for-international-students'),
  ('seed_sto_kth_h1','seed_sto_kth',NULL,'KTH Accommodation','KTH',
   'Malvinas väg (studios, SEK 8,400–10,000), Teknikringen (studios and shared flats, SEK 7,500–9,700, internet extra), Hemmet (studios, SEK 8,900–10,500) on campus, and corridor rooms at Lappkärrsberget (SEK 5,700), all per month with water and electricity.',
   '{ALL}','Corridor rooms, studios, shared apartments',5700,10500,'SEK ',
   NULL,'https://www.kth.se/en/student/studier/housing/locations'),
  ('seed_sto_su_h1','seed_sto_su',NULL,'Stockholm University Housing Office','Stockholm University',
   'Furnished rooms and flats at Lappis (exchange only), Albano, Nora torg, Remus and Solna. 2026–27 rent per semester runs from SEK 28,000 (Lappis) to SEK 90,750 (largest Albano flats), about SEK 5,830–18,900 a month; heating, water, electricity and broadband included.',
   '{EXCHANGE,BACHELOR,MASTER}','Corridor rooms, studios, shared and family apartments',5830,18900,'SEK ',
   NULL,'https://www.su.se/english/education/student-life/housing-for-international-students'),
  ('seed_sto_ki_h1','seed_sto_ki',NULL,'KI Housing','Karolinska Institutet',
   'Pax, Solna (en-suite dorm rooms from SEK 4,403), KI Residence Flemingsberg (apartments from SEK 5,418) and KI Residence Solna (apartments from SEK 6,813), per month. Furnished, internet and utilities included; up to one year.',
   '{ALL}','En-suite rooms, apartments',4403,NULL,'SEK ',
   NULL,'https://ki.se/en/about-ki/ki-housing/applying-for-ki-housing/accommodation-areas')
) AS v("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;
