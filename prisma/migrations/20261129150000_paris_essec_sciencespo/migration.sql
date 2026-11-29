-- Data: ESSEC Business School (Cergy campus) and Sciences Po (Paris campus).
-- Sources checked 2026-11-29 on essec.edu and sciencespo.fr; every housing row carries its source link.
-- Skips anything that already exists (same pattern as the Lisbon migration).

INSERT INTO "University" ("id","citySlug","name","shortName","parentUniversity","fields","website","housingPageUrl","offersHousing","housingSummary","published","lastCheckedAt","lastEditedBy","updatedAt") VALUES
('seed_par_essec','paris','ESSEC Business School','ESSEC',NULL,ARRAY['BUSINESS','ECONOMICS']::"StudyField"[],
 'https://www.essec.edu/en/campus/paris-cergy/','https://essec.edu/en/pages/housing','YES',
 'ESSEC''s main campus is in Cergy, about 30 km north-west of central Paris (RER A). Its housing association ALEGESSEC runs four residences next to the campus with 1,095 furnished rooms, studios and flats, open to students from other schools when there is space. Water, electricity, heating and 24/7 security are included in the rent; internet is extra. ESSEC doesn''t publish its rents online.',
 true,'2026-11-29','initial import',NOW()),
('seed_par_sciencespo','paris','Sciences Po','Sciences Po',NULL,ARRAY['SOCIAL_SCIENCES','LAW','ECONOMICS']::"StudyField"[],
 'https://www.sciencespo.fr/en/','https://www.sciencespo.fr/students/en/living/housing/partnerships-paris/','PARTNER',
 'Sciences Po doesn''t run its own housing, but it holds a limited number of places in partner residences: around 200 at the Cité Internationale Universitaire, plus CROUS, Yugo and other residences across Paris. Priority goes to new scholarship students. You apply through one form between April and June; decisions come in July. Its free site logements.sciencespo.fr lists private rooms.',
 true,'2026-11-29','initial import',NOW())
ON CONFLICT ("citySlug","name") DO NOTHING;

INSERT INTO "Campus" ("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
SELECT v.* FROM (VALUES
  ('seed_par_essec_c1','seed_par_essec','Paris-Cergy campus','3 avenue Bernard Hirsch, 95000 Cergy',49.0337,2.0717,true,0,NOW()),
  ('seed_par_sciencespo_c1','seed_par_sciencespo','Saint-Germain campus','27 rue Saint-Guillaume, 75007 Paris',48.8541,2.3283,true,0,NOW())
) AS v("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "UniversityHousing" ("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl","published","lastCheckedAt","lastEditedBy","updatedAt")
SELECT v."id",v."universityId",v."campusId",v."name",v."provider",v."description",v."audiences"::"StudyLevel"[],v."roomTypes",v."priceMin",v."priceMax",v."currency",v."applicationUrl",v."sourceUrl",true,DATE '2026-11-29','initial import',NOW() FROM (VALUES
  ('seed_par_essec_h1','seed_par_essec','seed_par_essec_c1','ALEGESSEC residences (Parc, Port, Linandes, Hauts-de-Cergy)','ALEGESSEC (ESSEC housing association)',
   'Four residences around the Cergy campus with 1,095 furnished rooms, studios (about 19 m²) and couple flats. Water, electricity, heating, maintenance and 24/7 security are included; Wi-Fi is a paid extra. ESSEC students apply through the ALEGESSEC portal in myessec; others email ALEGESSEC.',
   '{ALL}','Rooms, single and double studios, couple flats',NULL,NULL,'€',
   'https://housing.alegessec.fr/authenticate','https://essec.edu/en/pages/faq-housing-campus-paris-cergy/'),
  ('seed_par_sciencespo_h1','seed_par_sciencespo',NULL,'Cité Internationale Universitaire de Paris (CIUP)','CIUP, through Sciences Po',
   'About 200 studios and single or shared rooms in the 14th arrondissement. No guarantor needed; one month''s rent is paid up front as a non-refundable deposit. Priority for new international scholarship students in Master''s programmes. Rents are for 2025–2026.',
   '{BACHELOR,MASTER}','Studios, single and shared rooms',393,837,'€',
   NULL,'https://www.sciencespo.fr/students/en/living/housing/partnerships-paris/'),
  ('seed_par_sciencespo_h2','seed_par_sciencespo',NULL,'CROUS and partner residences across Paris','Paris CROUS, Yugo, ALJT and others, through Sciences Po',
   'Small allocations of furnished studios in about ten residences, including Jourdan and Alésia (14th), Carré des Invalides (7th), Cîteaux (12th), Chevaleret (13th), Lecourbe and Montparnasse (15th) and Martin Luther King (17th). Mostly for CROUS scholarship holders; €300 deposit.',
   '{BACHELOR,MASTER}','Furnished studios, 14–29 m²',320,1069,'€',
   NULL,'https://www.sciencespo.fr/students/en/living/housing/partnerships-paris/')
) AS v("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;

-- Sciences Po: one application round for all partner residences.
INSERT INTO "HousingDeadline" ("id","housingId","intake","audience","note","updatedAt")
SELECT h."id" || '_d1', h."id", 'Academic year 2027–2028', 'ALL', 'Apply through Sciences Po''s housing form between April and June; late applications go on a waiting list. Decisions are sent by email in July.', NOW()
FROM "UniversityHousing" h
WHERE h."id" IN ('seed_par_sciencespo_h1','seed_par_sciencespo_h2')
ON CONFLICT ("id") DO NOTHING;
