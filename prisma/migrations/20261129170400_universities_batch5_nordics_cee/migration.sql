-- Data: universities in Stockholm, Espoo, Helsinki, Copenhagen, Bergen, Prague, Warsaw and Budapest.
-- Sources checked 2026-11-29 on the schools' and student-welfare organisations' own sites; every housing row carries its source link.
-- Campus coordinates are approximate (from the address) and can be corrected in the admin panel.
-- Skips anything that already exists (same pattern as the Lisbon migration).

INSERT INTO "University" ("id","citySlug","name","shortName","parentUniversity","fields","website","housingPageUrl","offersHousing","housingSummary","published","lastCheckedAt","lastEditedBy","updatedAt") VALUES
('seed_sto_sse','stockholm','Stockholm School of Economics','SSE',NULL,ARRAY['BUSINESS','ECONOMICS']::"StudyField"[],
 'https://www.hhs.se/en/','https://www.hhs.se/life-at-sse/housing/international-students/','LIMITED',
 'SSE has a limited number of furnished rooms and apartments for international and exchange students, and can''t house every applicant. Exchange students get rooms with a private bathroom at Lappkärrsberget (Lappis) for about SEK 6,000–6,300 a month, all utilities included. Contracts usually have a three-month notice period.',
 true,'2026-11-29','initial import',NOW()),
('seed_esp_aalto','espoo','Aalto University School of Business','Aalto BIZ','Aalto University',ARRAY['BUSINESS','ECONOMICS']::"StudyField"[],
 'https://www.aalto.fi/en/school-of-business','https://www.aalto.fi/en/services/housing-for-students','PARTNER',
 'Aalto doesn''t own housing; the student-housing foundation HOAS and the student union AYY have flats right on the Otaniemi campus. Aalto puts student housing at about €300–€500 a month, against €600 and up on the private market. Exchange students get a limited HOAS quota, so a room isn''t guaranteed.',
 true,'2026-11-29','initial import',NOW()),
('seed_hel_hanken','helsinki','Hanken School of Economics','Hanken',NULL,ARRAY['BUSINESS','ECONOMICS']::"StudyField"[],
 'https://www.hanken.fi/en','https://www.hanken.fi/en/node/266','LIMITED',
 'Hanken owns the Isabella and Majsporten apartments, mostly shared flats, for degree students registered in Helsinki. Exchange students apply for rooms from the student-housing foundation HOAS, but only part of them get one; the rest rent privately.',
 true,'2026-11-29','initial import',NOW()),
('seed_cph_cbs','copenhagen','Copenhagen Business School','CBS',NULL,ARRAY['BUSINESS','ECONOMICS','SOCIAL_SCIENCES']::"StudyField"[],
 'https://www.cbs.dk/en','https://www.cbs.dk/en/study/internationals/exchange-students/housing','LIMITED',
 'CBS Housing allocates rooms in student residences to exchange students, who usually live with other internationals and pay the residence directly for the whole semester. Private rooms cost about DKK 4,500–7,500 a month (2024 figures), and you pay 1½–2 months'' rent plus a one-month deposit on arrival.',
 true,'2026-11-29','initial import',NOW()),
('seed_bgo_nhh','bergen','NHH Norwegian School of Economics','NHH',NULL,ARRAY['BUSINESS','ECONOMICS']::"StudyField"[],
 'https://www.nhh.no/en/','https://nhh.no/en/study-programmes/application-and-admission/housing-and-residence-permit-visa/','PARTNER',
 'Student housing in Bergen is run by the student-welfare organisation Sammen; its Hatleberg residence is next to NHH. International students with a non-Nordic degree are guaranteed a room if they apply by 15 May through the guidelines NHH sends out. Sammen rents run from about NOK 3,800 for a shared room to NOK 8,800 a month (2026).',
 true,'2026-11-29','initial import',NOW()),
('seed_prg_vse','prague','Prague University of Economics and Business','VŠE',NULL,ARRAY['BUSINESS','ECONOMICS']::"StudyField"[],
 'https://www.vse.cz/english/','https://exchange.vse.cz/life-in-prague/housing','YES',
 'VŠE runs its own dormitories. Exchange students have two blocks at Jarov (Eislerova and Thalerova); other international students usually live at Jarov II or Palachova. Jarov is about 15 minutes by tram from the main campus. Current prices are on VŠE''s accommodation site.',
 true,'2026-11-29','initial import',NOW()),
('seed_waw_sgh','warsaw','SGH Warsaw School of Economics','SGH',NULL,ARRAY['BUSINESS','ECONOMICS']::"StudyField"[],
 'https://www.sgh.waw.pl/en','https://www.sgh.waw.pl/en/student-residence-halls','YES',
 'SGH has two residence halls: Sabinki, with 368 places, and Grosik, with 86 beds in single and double rooms for students and PhD students. International SGH students are referred by the International Centre. The fee is charged per semester under the halls'' rules.',
 true,'2026-11-29','initial import',NOW()),
('seed_bud_corvinus','budapest','Corvinus University of Budapest','Corvinus',NULL,ARRAY['BUSINESS','ECONOMICS','SOCIAL_SCIENCES']::"StudyField"[],
 'https://www.uni-corvinus.hu/?lang=en','https://www.uni-corvinus.hu/main-page/life-at-corvinus/dormitories/?lang=en','YES',
 'Corvinus runs four dormitories (Gellért Campus, Ráday, Kinizsi and Tarkaréti) with up to about 1,250 places. First-year international self-funded students can apply early; older students only get a place if any are left. The university also recommends private providers and rental agencies.',
 true,'2026-11-29','initial import',NOW())
ON CONFLICT ("citySlug","name") DO NOTHING;

INSERT INTO "Campus" ("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
SELECT v.* FROM (VALUES
  ('seed_sto_sse_c1','seed_sto_sse','Main building','Sveavägen 65, 113 83 Stockholm',59.3420,18.0570,true,0,NOW()),
  ('seed_esp_aalto_c1','seed_esp_aalto','Otaniemi campus','Ekonominaukio 1, 02150 Espoo',60.1867,24.8230,true,0,NOW()),
  ('seed_hel_hanken_c1','seed_hel_hanken','Helsinki campus','Arkadiankatu 22, 00100 Helsinki',60.1720,24.9285,true,0,NOW()),
  ('seed_cph_cbs_c1','seed_cph_cbs','Solbjerg Plads campus','Solbjerg Plads 3, 2000 Frederiksberg',55.6816,12.5300,true,0,NOW()),
  ('seed_bgo_nhh_c1','seed_bgo_nhh','Helleveien campus','Helleveien 30, 5045 Bergen',60.4225,5.3020,true,0,NOW()),
  ('seed_prg_vse_c1','seed_prg_vse','Žižkov campus','nám. W. Churchilla 1938/4, 130 67 Praha 3',50.0843,14.4410,true,0,NOW()),
  ('seed_waw_sgh_c1','seed_waw_sgh','Main campus','al. Niepodległości 162, 02-554 Warszawa',52.2085,21.0080,true,0,NOW()),
  ('seed_bud_corvinus_c1','seed_bud_corvinus','Main building','Fővám tér 8, 1093 Budapest',47.4865,19.0590,true,0,NOW())
) AS v("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "UniversityHousing" ("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl","published","lastCheckedAt","lastEditedBy","updatedAt")
SELECT v."id",v."universityId",v."campusId",v."name",v."provider",v."description",v."audiences"::"StudyLevel"[],v."roomTypes",v."priceMin",v."priceMax",v."currency",v."applicationUrl",v."sourceUrl",true,DATE '2026-11-29','initial import',NOW() FROM (VALUES
  ('seed_sto_sse_h1','seed_sto_sse',NULL,'Lappkärrsberget (Lappis)','SSE Housing',
   'Furnished 18–21 m² rooms with a private bathroom and a kitchen shared by 7–10 students, reserved for incoming exchange students. All utilities included; bedding not included.',
   '{EXCHANGE}','Room with private bathroom, shared kitchen',6048,6298,'SEK ',
   NULL,'https://www.hhs.se/life-at-sse/housing/international-students/lappkarrsberget/'),
  ('seed_sto_sse_h2','seed_sto_sse',NULL,'Liljeholmen','SSE Housing',
   'Furnished apartments mainly for PhD students and some exchange students. Utilities included, internet not included.',
   '{PHD,EXCHANGE}','Furnished apartments',7025,7025,'SEK ',
   NULL,'https://www.hhs.se/life-at-sse/housing/international-students/liljeholmen/'),
  ('seed_esp_aalto_h1','seed_esp_aalto','seed_esp_aalto_c1','HOAS and AYY flats in Otaniemi','HOAS and AYY (Aalto University Student Union)',
   'Student flats and studios in Otaniemi-Teekkarikylä and Otaniemi-Tapiola, closest to campus. Exchange students get a limited HOAS quota.',
   '{ALL}','Shared flats and studios',300,500,'€',
   'https://hoas.fi/en/','https://www.aalto.fi/en/services/housing-for-students'),
  ('seed_hel_hanken_h1','seed_hel_hanken',NULL,'Isabella and Majsporten apartments','Hanken School of Economics',
   'Hanken-owned apartments, usually shared, for degree students registered as present at Hanken in Helsinki.',
   '{BACHELOR,MASTER}','Shared apartments',NULL,NULL,'€',
   NULL,'https://www.hanken.fi/en/node/266'),
  ('seed_cph_cbs_h1','seed_cph_cbs',NULL,'CBS student residences for exchange students','CBS Housing Team',
   'Single and shared rooms in residence halls, mostly with other international students. You pay the residence directly and owe rent for the whole semester once you accept.',
   '{EXCHANGE}','Single and shared rooms',NULL,NULL,'DKK ',
   NULL,'https://www.cbs.dk/en/study/internationals/exchange-students/housing/student-residences'),
  ('seed_bgo_nhh_h1','seed_bgo_nhh',NULL,'Sammen student housing (incl. Hatleberg)','Sammen',
   'Student housing across Bergen; Hatleberg, on a hill just outside the centre, is a short walk from NHH. Electricity at Hatleberg is billed at a fixed price with the rent. Guaranteed for international students with a non-Nordic degree who apply on time.',
   '{ALL}','Shared and single rooms, studios',3800,8800,'NOK ',
   'https://sammen.no/en/bolig/en-hatleberg','https://nhh.no/en/study-programmes/application-and-admission/housing-and-residence-permit-visa/'),
  ('seed_prg_vse_h1','seed_prg_vse',NULL,'VŠE dormitories at Jarov','VŠE accommodation office',
   'University dormitories about 15 minutes by tram from campus. Exchange students live in the Eislerova and Thalerova blocks; degree students mostly at Jarov II or Palachova.',
   '{ALL}','Single and double rooms',NULL,NULL,'CZK ',
   'https://accommodation.vse.cz/','https://exchange.vse.cz/life-in-prague/housing'),
  ('seed_waw_sgh_h1','seed_waw_sgh',NULL,'Sabinki and Grosik residence halls','SGH Student Residence Halls Office',
   'Sabinki (368 places) and Grosik (86 beds in single and double rooms). International students are referred by the International Centre; the fee is charged per semester.',
   '{ALL}','Single and double rooms',NULL,NULL,'PLN ',
   NULL,'https://www.sgh.waw.pl/en/student-residence-halls'),
  ('seed_bud_corvinus_h1','seed_bud_corvinus',NULL,'Corvinus dormitories','Corvinus University of Budapest',
   'Four dormitories with up to about 1,250 places. For 2026–27, Gellért Campus has only triple rooms and Ráday double or triple rooms left. First-year international self-funded students can apply early.',
   '{ALL}','Double and triple rooms',NULL,NULL,'HUF ',
   NULL,'https://www.uni-corvinus.hu/main-page/life-at-corvinus/dormitories/?lang=en')
) AS v("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;

-- NHH: housing guarantee deadline.
INSERT INTO "HousingDeadline" ("id","housingId","intake","audience","closesAt","note","updatedAt")
SELECT v.* FROM (VALUES
  ('seed_bgo_nhh_h1_d1','seed_bgo_nhh_h1','Autumn semester 2027','ALL'::"StudyLevel",TIMESTAMP '2027-05-15','Apply by 15 May to keep the housing guarantee; NHH sends application guidelines to incoming students beforehand.',NOW())
) AS v("id","housingId","intake","audience","closesAt","note","updatedAt")
WHERE EXISTS (SELECT 1 FROM "UniversityHousing" h WHERE h."id" = v."housingId")
ON CONFLICT ("id") DO NOTHING;
