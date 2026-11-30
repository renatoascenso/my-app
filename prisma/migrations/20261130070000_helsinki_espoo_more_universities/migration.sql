-- Data: more universities in Helsinki (University of Helsinki, Metropolia)
-- and Espoo (Aalto University School of Engineering, Laurea).
-- Sources checked 2026-11-30 on the schools' own sites and HOAS's exchange-student apartment page
-- (rents "in 2027", per month); every housing row carries its source link.
-- Campus coordinates are approximate (from the address) and can be corrected in the admin panel.
-- Skips anything that already exists (same pattern as the Lisbon migration).

INSERT INTO "University" ("id","citySlug","name","shortName","parentUniversity","fields","website","housingPageUrl","offersHousing","housingSummary","published","lastCheckedAt","lastEditedBy","updatedAt") VALUES
('seed_hel_uh','helsinki','University of Helsinki','UH',NULL,ARRAY['HUMANITIES','SOCIAL_SCIENCES','LAW','ECONOMICS','NATURAL_SCIENCES','MEDICINE','COMPUTER_SCIENCE']::"StudyField"[],
 'https://www.helsinki.fi/en','https://studies.helsinki.fi/instructions/article/housing-option-international-bachelors-and-masters-degree-students','PARTNER',
 'The University of Helsinki doesn''t run housing itself, but it reserves furnished rooms and studios from Unihome and HOAS for new international students. For 2026–27 the 76 places for degree students cost about €398–890 a month (shared studio to studio) and last only the first year, with a €500 deposit; applications run from 8 April to 15 May. Exchange students apply for the quota in Mobility Online; the university says everyone who applied for spring has so far got an offer, while autumn is tighter.',
 true,'2026-11-30','initial import',NOW()),
('seed_hel_metropolia','helsinki','Metropolia University of Applied Sciences','Metropolia',NULL,ARRAY['ENGINEERING','COMPUTER_SCIENCE','BUSINESS','ARTS_DESIGN','SOCIAL_SCIENCES','ARCHITECTURE']::"StudyField"[],
 'https://www.metropolia.fi/en','https://www.metropolia.fi/en/international-relations/exchange/accommodation','PARTNER',
 'Metropolia doesn''t provide housing; most of its exchange students live in furnished HOAS apartments from a limited quota, which isn''t guaranteed. HOAS puts 2027 rents at about €477–601 a month for a room in a shared flat and €688–914 for a studio, with furniture, utilities, internet, laundry and sauna included. Contracts cover full semesters; apply 1 April–5 May for autumn and 1 October–5 November for spring.',
 true,'2026-11-30','initial import',NOW()),
('seed_esp_aaltoeng','espoo','Aalto University School of Engineering','Aalto ENG','Aalto University',ARRAY['ENGINEERING','ARCHITECTURE','NATURAL_SCIENCES']::"StudyField"[],
 'https://www.aalto.fi/en/school-of-engineering','https://www.aalto.fi/en/international-students/housing-for-exchange-students','PARTNER',
 'Aalto owns no dormitories. It has an agreement with HOAS for a number of furnished rooms for exchange students, but the quota is limited and housing isn''t guaranteed; exchange students can also apply for unfurnished flats from the student union AYY, many of them on the Otaniemi campus. Aalto tells students to budget at least €400–700 a month and to apply through HOAS, AYY and the private market at the same time.',
 true,'2026-11-30','initial import',NOW()),
('seed_esp_laurea','espoo','Laurea University of Applied Sciences','Laurea',NULL,ARRAY['BUSINESS','SOCIAL_SCIENCES','COMPUTER_SCIENCE','MEDICINE']::"StudyField"[],
 'https://www.laurea.fi/en/','https://www.laurea.fi/en/housing/','PARTNER',
 'Laurea has no dormitories of its own; housing comes through HOAS and private companies, and every student applies for it themselves as soon as they''re accepted. Exchange students can apply for HOAS''s furnished exchange-student quota, which is limited. HOAS rent always includes water, and electricity in shared flats. Laurea tells students to expect €500–800 a month.',
 true,'2026-11-30','initial import',NOW())
ON CONFLICT ("citySlug","name") DO NOTHING;

INSERT INTO "Campus" ("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
SELECT v.* FROM (VALUES
  ('seed_hel_uh_c1','seed_hel_uh','City Centre campus','Yliopistonkatu 3, 00100 Helsinki',60.1695,24.9495,true,0,NOW()),
  ('seed_hel_metropolia_c1','seed_hel_metropolia','Myllypuro campus','Myllypurontie 1, 00920 Helsinki',60.2235,25.0775,true,0,NOW()),
  ('seed_esp_aaltoeng_c1','seed_esp_aaltoeng','Otaniemi campus','Otakaari 4, 02150 Espoo',60.1866,24.8263,true,0,NOW()),
  ('seed_esp_laurea_c1','seed_esp_laurea','Leppävaara campus','Vanha maantie 9, 02650 Espoo',60.2215,24.8105,true,0,NOW())
) AS v("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "UniversityHousing" ("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl","published","lastCheckedAt","lastEditedBy","updatedAt")
SELECT v."id",v."universityId",v."campusId",v."name",v."provider",v."description",v."audiences"::"StudyLevel"[],v."roomTypes",v."priceMin"::int,v."priceMax"::int,v."currency",v."applicationUrl",v."sourceUrl",true,DATE '2026-11-30','initial import',NOW() FROM (VALUES
  ('seed_hel_uh_h1','seed_hel_uh',NULL,'Unihome studios (university quota)','Unihome',
   'Furnished studios at Vuolukiventie 1, handy for the Viikki and Kumpula campuses: 24 accommodation studios at €674–685 per 30 nights and 12 rental studios at €600–690 a month (home insurance required). Residence period 1 August 2026 – 31 July 2027, first study year only; €500 deposit. Kela housing allowance can''t be paid for the accommodation studios.',
   '{BACHELOR,MASTER}','Studios',600,690,'€',
   NULL,'https://studies.helsinki.fi/instructions/article/housing-option-international-bachelors-and-masters-degree-students'),
  ('seed_hel_uh_h2','seed_hel_uh',NULL,'HOAS furnished apartments (university quota)','HOAS',
   'Furnished HOAS flats across the capital region, mostly rooms in shared flats of 3–6 people: about €454–584 a month for a room, €398–485 for a shared studio, €633–890 for a studio, with electricity, water and internet included. For degree students the residence period is 1 August 2026 – 30 June 2027; exchange students apply through Mobility Online.',
   '{BACHELOR,MASTER,EXCHANGE}','Rooms in shared flats, shared studios, studios',398,890,'€',
   'https://hoas.fi/en/applicants/exchange-students/','https://studies.helsinki.fi/instructions/article/housing-option-international-bachelors-and-masters-degree-students'),
  ('seed_hel_metropolia_h1','seed_hel_metropolia',NULL,'HOAS exchange-student apartments','HOAS',
   'Furnished rooms in shared flats (2027: about €477–601 a month), studios (€688–914) and shared studios (€413–508 per person) in Helsinki, Espoo and Vantaa. Furniture, water, heating, electricity, internet, laundry and sauna included; contracts cover full semesters. Limited quota, not guaranteed.',
   '{EXCHANGE}','Rooms in shared flats, studios, shared studios',413,914,'€',
   'https://hoas.fi/en/applicants/exchange-students/','https://hoas.fi/en/applicants/exchange-students/apartment-types-for-exchange-students/'),
  ('seed_esp_aaltoeng_h1','seed_esp_aaltoeng',NULL,'HOAS exchange-student quota','HOAS (Aalto agreement)',
   'Furnished rooms reserved by Aalto for incoming exchange students; 2027 HOAS rents about €477–601 a month for a room in a shared flat, €688–914 for a studio. Limited quota, not guaranteed; AYY''s unfurnished flats in Otaniemi are another option.',
   '{EXCHANGE}','Rooms in shared flats, studios',477,914,'€',
   'https://hoas.fi/en/applicants/exchange-students/','https://www.aalto.fi/en/international-students/housing-for-exchange-students'),
  ('seed_esp_laurea_h1','seed_esp_laurea',NULL,'HOAS exchange-student apartments','HOAS',
   'Furnished HOAS apartments for Laurea exchange students at the Leppävaara, Tikkurila and Otaniemi campuses; 2027 rents about €477–601 a month for a room in a shared flat, €688–914 for a studio. Limited quota, not guaranteed; apply as soon as possible.',
   '{EXCHANGE}','Rooms in shared flats, studios',477,914,'€',
   'https://hoas.fi/en/applicants/exchange-students/','https://hoas.fi/en/applicants/exchange-students/apartment-types-for-exchange-students/')
) AS v("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;
