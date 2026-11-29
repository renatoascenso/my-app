-- Data: more universities in Amsterdam (VU Amsterdam, Amsterdam University of Applied Sciences)
-- and Vienna (University of Vienna, TU Wien, BOKU).
-- Sources checked 2026-11-29 on the schools' own sites; every housing row carries its source link.
-- Campus coordinates are approximate (from the address) and can be corrected in the admin panel.
-- Skips anything that already exists (same pattern as the Lisbon migration).

INSERT INTO "University" ("id","citySlug","name","shortName","parentUniversity","fields","website","housingPageUrl","offersHousing","housingSummary","published","lastCheckedAt","lastEditedBy","updatedAt") VALUES
('seed_ams_vu','amsterdam','Vrije Universiteit Amsterdam','VU',NULL,ARRAY['BUSINESS','ECONOMICS','LAW','SOCIAL_SCIENCES','HUMANITIES','NATURAL_SCIENCES','COMPUTER_SCIENCE','MEDICINE']::"StudyField"[],
 'https://vu.nl/en','https://vu.nl/en/education/more-about/looking-for-accommodation-in-amsterdam','YES',
 'VU''s housing service offers furnished rooms through partner providers to exchange students and to first-year international students on English-taught degrees. Rent is about €560–€1,300 a month (average around €750) with water, electricity and internet. You pay a VU housing fee (€250 a semester or €500 a year) and rooms go first-paid, first-served. Housing isn''t guaranteed and contracts last one year at most.',
 true,'2026-11-29','initial import',NOW()),
('seed_ams_auas','amsterdam','Amsterdam University of Applied Sciences','AUAS (HvA)',NULL,ARRAY['BUSINESS','ECONOMICS','ENGINEERING','COMPUTER_SCIENCE','LAW','SOCIAL_SCIENCES','ARTS_DESIGN']::"StudyField"[],
 'https://www.amsterdamuas.com/','https://www.amsterdamuas.com/study/international-admissions/housing','YES',
 'AUAS has a limited number of furnished rooms in buildings across Amsterdam and Diemen, allocated by lottery: about 90% of exchange students and 50–60% of international degree students get one. Rent is €370–€1,150 a month with utilities and internet. You pay an AUAS housing fee (€245 a semester or €485 a year), a provider admin fee of €150–€250, a deposit and about three months'' rent up front.',
 true,'2026-11-29','initial import',NOW()),
('seed_vie_univie','vienna','University of Vienna','Uni Wien',NULL,ARRAY['HUMANITIES','SOCIAL_SCIENCES','LAW','ECONOMICS','BUSINESS','NATURAL_SCIENCES','COMPUTER_SCIENCE']::"StudyField"[],
 'https://www.univie.ac.at/en/','https://international.univie.ac.at/en/information-for-incoming-exchange-students/living-and-studying-in-vienna','PARTNER',
 'The University of Vienna has no halls of its own, so students organise housing themselves. Exchange students can book a hall place through the OeAD housing office or use the university''s partner residence operators WIHAST and STUWO. The university puts rent at about €450–€700 a month including heating and electricity.',
 true,'2026-11-29','initial import',NOW()),
('seed_vie_tuwien','vienna','TU Wien','TU Wien',NULL,ARRAY['ENGINEERING','COMPUTER_SCIENCE','ARCHITECTURE','NATURAL_SCIENCES']::"StudyField"[],
 'https://www.tuwien.at/en/','https://www.tuwien.at/en/studies/international/incoming-exchange-students/arrival-and-stay/accommodation-in-vienna','PARTNER',
 'TU Wien has no rooms of its own. It points students to OeAD student housing, its partner, and to residence operators such as Akademikerhilfe, Viennabase, Home4students, ÖJAB and STUWO, where a room costs about €250–€700 a month. You book directly with the provider, ideally before you arrive.',
 true,'2026-11-29','initial import',NOW()),
('seed_vie_boku','vienna','BOKU University','BOKU',NULL,ARRAY['NATURAL_SCIENCES','ENGINEERING','ECONOMICS']::"StudyField"[],
 'https://boku.ac.at/en/','https://boku.ac.at/en/international/themen/international-students-coming-to-boku/wie-plane-ich-mein-leben-in-wien/wie-plane-ich-mein-leben-in-wien-vor-der-ankunft/accommodation','PARTNER',
 'BOKU can''t find housing for you, but it recommends booking a student residence through OeAD, or applying to residences directly, which is cheaper but more work. Expect to pay €300–€700 a month. Apply in April or May for the winter semester.',
 true,'2026-11-29','initial import',NOW())
ON CONFLICT ("citySlug","name") DO NOTHING;

INSERT INTO "Campus" ("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
SELECT v.* FROM (VALUES
  ('seed_ams_vu_c1','seed_ams_vu','Zuidas campus','De Boelelaan 1105, 1081 HV Amsterdam',52.3340,4.8660,true,0,NOW()),
  ('seed_ams_auas_c1','seed_ams_auas','Amstelcampus','Wibautstraat 3b, 1091 GH Amsterdam',52.3590,4.9090,true,0,NOW()),
  ('seed_vie_univie_c1','seed_vie_univie','Main building','Universitätsring 1, 1010 Wien',48.2130,16.3600,true,0,NOW()),
  ('seed_vie_tuwien_c1','seed_vie_tuwien','Karlsplatz campus','Karlsplatz 13, 1040 Wien',48.1990,16.3700,true,0,NOW()),
  ('seed_vie_boku_c1','seed_vie_boku','Türkenschanze campus','Gregor-Mendel-Straße 33, 1180 Wien',48.2370,16.3370,true,0,NOW())
) AS v("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "UniversityHousing" ("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl","published","lastCheckedAt","lastEditedBy","updatedAt")
SELECT v."id",v."universityId",v."campusId",v."name",v."provider",v."description",v."audiences"::"StudyLevel"[],v."roomTypes",v."priceMin",v."priceMax",v."currency",v."applicationUrl",v."sourceUrl",true,DATE '2026-11-29','initial import',NOW() FROM (VALUES
  ('seed_ams_vu_h1','seed_ams_vu',NULL,'VU housing service rooms','VU Amsterdam with DUWO, Student Experience, The Social Hub and others',
   'Furnished rooms with private or shared facilities, for exchange students and first-year international degree students. Water, electricity and internet included. VU housing fee €250 a semester or €500 a year; providers may add an admin fee and deposit. One-year contracts at most.',
   '{EXCHANGE,BACHELOR,MASTER}','Furnished single rooms, studios',560,1300,'€',
   NULL,'https://vu.nl/en/education/more-about/looking-for-accommodation-in-amsterdam'),
  ('seed_ams_auas_h1','seed_ams_auas',NULL,'AUAS student housing','AUAS with partner housing providers',
   'Furnished rooms in Amsterdam and Diemen, allocated by lottery, for one or two semesters. Utilities and internet included; exchange rooms start at €620 for one semester. AUAS fee €245–€485, provider admin fee €150–€250, refundable deposit, and about three months'' rent at booking.',
   '{EXCHANGE,BACHELOR,MASTER}','Rooms and studios',370,1150,'€',
   NULL,'https://www.amsterdamuas.com/study/international-admissions/housing/costs-of-auas-student-housing'),
  ('seed_vie_univie_h1','seed_vie_univie',NULL,'OeAD student housing','OeAD student housing',
   'Non-profit residences for international students in Vienna, bookable through the OeAD housing office; you upload your nomination or admission letter and confirm an offer by paying a deposit. Book early: Vienna was fully booked for winter semester 2026.',
   '{ALL}','Rooms in student residences',NULL,NULL,'€',
   'https://www.oeadstudenthousing.at/','https://international.univie.ac.at/en/information-for-incoming-exchange-students/living-and-studying-in-vienna'),
  ('seed_vie_tuwien_h1','seed_vie_tuwien',NULL,'Student residences recommended by TU Wien','OeAD student housing, Akademikerhilfe, Viennabase, Home4students, ÖJAB, STUWO',
   'Rooms in student residences across Vienna, booked directly with each provider. TU Wien''s estimate for a residence room.',
   '{ALL}','Rooms in student residences',250,700,'€',
   NULL,'https://www.tuwien.at/en/studies/international/incoming-exchange-students/arrival-and-stay/accommodation-in-vienna'),
  ('seed_vie_boku_h1','seed_vie_boku',NULL,'Student residences via OeAD or direct','OeAD and Vienna residence operators',
   'Rooms in student residences, booked through OeAD (easiest) or directly with the residence. BOKU''s estimate for accommodation.',
   '{ALL}','Rooms in student residences',300,700,'€',
   NULL,'https://boku.ac.at/en/international/themen/international-students-coming-to-boku/wie-plane-ich-mein-leben-in-wien/wie-plane-ich-mein-leben-in-wien-vor-der-ankunft/accommodation')
) AS v("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;
