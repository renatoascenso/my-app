-- Data: more universities in Budapest (ELTE, BME, Semmelweis)
-- and Vienna (Medical University of Vienna, University of Applied Arts Vienna, Central European University).
-- Sources checked 2026-11-29 on the schools' own sites (ELTE: its 2026–27 dormitory fee table);
-- every housing row carries its source link.
-- Campus coordinates are approximate (from the address) and can be corrected in the admin panel.
-- Skips anything that already exists (same pattern as the Lisbon migration).

INSERT INTO "University" ("id","citySlug","name","shortName","parentUniversity","fields","website","housingPageUrl","offersHousing","housingSummary","published","lastCheckedAt","lastEditedBy","updatedAt") VALUES
('seed_bud_elte','budapest','Eötvös Loránd University','ELTE',NULL,ARRAY['HUMANITIES','SOCIAL_SCIENCES','LAW','ECONOMICS','NATURAL_SCIENCES','COMPUTER_SCIENCE']::"StudyField"[],
 'https://www.elte.hu/en','https://www.elte.hu/en/dormitory-centre','YES',
 'ELTE''s Dormitory Centre runs seven dormitories in Budapest with places set aside for international students, open to any ELTE student. For 2026–27 self-paying students pay HUF 50,000–70,000 a person a month in a two- or three-bed room, with electricity, water, heating and internet included. Scholarship holders get priority; applications for spring 2027 opened on 16 November.',
 true,'2026-11-29','initial import',NOW()),
('seed_bud_bme','budapest','Budapest University of Technology and Economics','BME',NULL,ARRAY['ENGINEERING','COMPUTER_SCIENCE','ARCHITECTURE','NATURAL_SCIENCES','ECONOMICS','BUSINESS']::"StudyField"[],
 'https://www.bme.hu/en','https://www.imt.bme.hu/dormitories','LIMITED',
 'BME''s dormitories are mainly for scholarship holders (free for them); fee-paying students can apply for a limited number of places in seven faculty dormitories, ranked by their results, one semester at a time. Its International Mentor Team helps with private options: a room in a shared flat costs about EUR 250–450 a month.',
 true,'2026-11-29','initial import',NOW()),
('seed_bud_semmelweis','budapest','Semmelweis University','Semmelweis',NULL,ARRAY['MEDICINE','NATURAL_SCIENCES']::"StudyField"[],
 'https://semmelweis.hu/english/','https://semmelweis.hu/english/students/housing/','LIMITED',
 'Semmelweis has five dormitories and two professional dormitories for more than 900 students, but places are given only on social and financial need, and the committee decides in August, often too late for students who need a visa. Most international students rent privately: about EUR 300 a month for a room or EUR 500 for a studio in central districts.',
 true,'2026-11-29','initial import',NOW()),
('seed_vie_meduni','vienna','Medical University of Vienna','MedUni Wien',NULL,ARRAY['MEDICINE','NATURAL_SCIENCES']::"StudyField"[],
 'https://www.meduniwien.ac.at/web/en/','https://www.meduniwien.ac.at/web/en/international-affairs/student-staff-exchange/student-mobility/general-information/housing/','PARTNER',
 'MedUni Vienna has no housing of its own. Incoming students rent rooms through OeAD student housing, and the university also lists other residence operators such as ÖJAB, Akademikerhilfe, STUWO, Home4Students and Viennabase.',
 true,'2026-11-29','initial import',NOW()),
('seed_vie_angewandte','vienna','University of Applied Arts Vienna','Angewandte',NULL,ARRAY['ARTS_DESIGN','ARCHITECTURE']::"StudyField"[],
 'https://www.dieangewandte.at/en','https://www.dieangewandte.at/tuitionfees','NO',
 'The Angewandte offers no housing and has no cooperation with any student hall, so students find their own. It points to ÖJAB student halls, OeAD Housing and room platforms. Register your address at a district office within three days of moving in.',
 true,'2026-11-29','initial import',NOW()),
('seed_vie_ceu','vienna','Central European University','CEU',NULL,ARRAY['SOCIAL_SCIENCES','ECONOMICS','BUSINESS','LAW','HUMANITIES']::"StudyField"[],
 'https://www.ceu.edu/','https://www.ceu.edu/student-life/arriving/accommodation','PARTNER',
 'CEU doesn''t run dormitories in Vienna, but CEU students get priority at three OeAD guesthouses (first come, first served) and can book partner residences such as Heim-Vorteil Ankerbrot (€545–€600 a month with utilities) and The Social Hub. CEU says rooms start at about €350 a month and most residence rooms cost around €600.',
 true,'2026-11-29','initial import',NOW())
ON CONFLICT ("citySlug","name") DO NOTHING;

INSERT INTO "Campus" ("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
SELECT v.* FROM (VALUES
  ('seed_bud_elte_c1','seed_bud_elte','Lágymányos campus','Pázmány Péter sétány 1/A, 1117 Budapest',47.4745,19.0620,true,0,NOW()),
  ('seed_bud_bme_c1','seed_bud_bme','Main campus','Műegyetem rakpart 3, 1111 Budapest',47.4815,19.0560,true,0,NOW()),
  ('seed_bud_semmelweis_c1','seed_bud_semmelweis','Central campus','Üllői út 26, 1085 Budapest',47.4875,19.0680,true,0,NOW()),
  ('seed_vie_meduni_c1','seed_vie_meduni','Spitalgasse campus','Spitalgasse 23, 1090 Wien',48.2205,16.3510,true,0,NOW()),
  ('seed_vie_angewandte_c1','seed_vie_angewandte','Main building','Oskar-Kokoschka-Platz 2, 1010 Wien',48.2075,16.3820,true,0,NOW()),
  ('seed_vie_ceu_c1','seed_vie_ceu','Vienna campus','Quellenstraße 51, 1100 Wien',48.1745,16.3820,true,0,NOW())
) AS v("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "UniversityHousing" ("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl","published","lastCheckedAt","lastEditedBy","updatedAt")
SELECT v."id",v."universityId",v."campusId",v."name",v."provider",v."description",v."audiences"::"StudyLevel"[],v."roomTypes",v."priceMin",v."priceMax",v."currency",v."applicationUrl",v."sourceUrl",true,DATE '2026-11-29','initial import',NOW() FROM (VALUES
  ('seed_bud_elte_h1','seed_bud_elte',NULL,'ELTE dormitories','ELTE Dormitory Centre',
   'Ajtósi Dürer, Damjanich, Erdős Pál, Kőrösi Csoma Sándor, Márton Áron, Nándorfejérvári and Vezér dormitories. 2026–27 self-paying fee per person per month in two- and three-bed rooms, utilities and internet included; charged per begun month through Neptun, plus a refundable deposit.',
   '{ALL}','Two- and three-bed rooms',50000,70000,'HUF ',
   NULL,'https://www.elte.hu/en/dstore/document/330723/Comparison%20of%20the%20dormitory%20fees%20and%20international%20places_2026-27.pdf'),
  ('seed_bud_bme_h1','seed_bud_bme',NULL,'BME faculty dormitories','BME',
   'Seven dormitories, each linked to a faculty, with a limited number of places for fee-paying students; apply each semester through KEFIR. Scholarship holders are housed separately (e.g. Óbudai Diák Hotel). Not for PhD students.',
   '{BACHELOR,MASTER}','Two- to four-bed rooms',NULL,NULL,'HUF ',
   NULL,'https://www.imt.bme.hu/dormitories'),
  ('seed_bud_semmelweis_h1','seed_bud_semmelweis',NULL,'Semmelweis dormitories','Semmelweis University',
   'Five dormitories and two professional dormitories, allocated on social and financial need. New students apply in August (about 15 days).',
   '{ALL}','Shared rooms',NULL,NULL,'HUF ',
   NULL,'https://semmelweis.hu/english/students/housing/'),
  ('seed_vie_meduni_h1','seed_vie_meduni',NULL,'OeAD student housing','OeAD student housing',
   'Rooms for MedUni Vienna''s incoming students, booked on the OeAD website.',
   '{EXCHANGE}','Rooms in student residences',NULL,NULL,'€',
   'https://www.oeadstudenthousing.at/en/','https://www.meduniwien.ac.at/web/en/international-affairs/student-staff-exchange/student-mobility/general-information/housing/'),
  ('seed_vie_ceu_h1','seed_vie_ceu',NULL,'Heim-Vorteil Ankerbrot','studentenwohnen (CEU partner)',
   'Student residence with 187 places; €545–€600 a month including utilities. Register on the operator''s portal, mention CEU, then email CEU''s Student Center.',
   '{ALL}','Rooms in a student residence',545,600,'€',
   NULL,'https://www.ceu.edu/student-life/arriving/accommodation'),
  ('seed_vie_ceu_h2','seed_vie_ceu',NULL,'OeAD guesthouses','OeAD student housing (priority for CEU students)',
   'Simmeringer Hauptstraße, Sechshauser Straße and Gasgasse guesthouses; all-inclusive (utilities, weekly cleaning, bedding). Limited, first come, first served; register with your CEU acceptance letter.',
   '{ALL}','Rooms in guesthouses',NULL,NULL,'€',
   'https://www.oeadstudenthousing.at/en/','https://www.ceu.edu/student-life/arriving/accommodation')
) AS v("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;
