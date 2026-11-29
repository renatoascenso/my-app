-- Data: business schools in Paris (HEC Paris, ESCP, Université Paris Dauphine-PSL).
-- Sources checked 2026-11-29 on hec.edu, campuslife.escp.eu and dauphine.psl.eu; every housing row carries its source link.
-- Skips anything that already exists (same pattern as the Lisbon migration).

INSERT INTO "University" ("id","citySlug","name","shortName","parentUniversity","fields","website","housingPageUrl","offersHousing","housingSummary","published","lastCheckedAt","lastEditedBy","updatedAt") VALUES
('seed_par_hec','paris','HEC Paris','HEC',NULL,ARRAY['BUSINESS','ECONOMICS']::"StudyField"[],
 'https://www.hec.edu/en','https://www.hec.edu/en/masters-programs/student-life/accomodation','YES',
 'HEC has over 1,750 furnished units in 18 residences on its Jouy-en-Josas campus, about 20 km south-west of Paris. Rent for 2026–2027 is €593–€699 a month for a single room with a shared kitchen, and €670–€870 for a room with its own kitchenette; bills and Wi-Fi are included. For off-campus housing, HEC works with Studapart.',
 true,'2026-11-29','initial import',NOW()),
('seed_par_escp','paris','ESCP Business School','ESCP',NULL,ARRAY['BUSINESS','ECONOMICS']::"StudyField"[],
 'https://escp.eu/paris','https://campuslife.escp.eu/admitted/accommodation/','PARTNER',
 'ESCP doesn''t provide housing itself. Once admitted, you get access to its housing marketplace (including landlords who rent only to ESCP students), discounts on Studapart, Spotahome and HousingAnywhere, and a limited number of rooms it reserves in partner residences each year.',
 true,'2026-11-29','initial import',NOW()),
('seed_par_dauphine','paris','Université Paris Dauphine-PSL','Dauphine','PSL University',ARRAY['BUSINESS','ECONOMICS','LAW','SOCIAL_SCIENCES']::"StudyField"[],
 'https://dauphine.psl.eu/en','https://dauphine.psl.eu/en/campus-life/housing','YES',
 'Dauphine''s Housing Department allocates around 800 rooms in its own residences, housing associations and CROUS halls, mostly in Paris and the near suburbs and within about 45 minutes of campus. Rooms are let by the semester or the year. Exchange students hear from the department after their nomination.',
 true,'2026-11-29','initial import',NOW())
ON CONFLICT ("citySlug","name") DO NOTHING;

INSERT INTO "Campus" ("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
SELECT v.* FROM (VALUES
  ('seed_par_hec_c1','seed_par_hec','Jouy-en-Josas campus','1 rue de la Libération, 78350 Jouy-en-Josas',48.7565,2.1700,true,0,NOW()),
  ('seed_par_escp_c1','seed_par_escp','République campus','79 avenue de la République, 75011 Paris',48.8644,2.3828,true,0,NOW()),
  ('seed_par_escp_c2','seed_par_escp','Montparnasse campus','3 rue Armand Moisant, 75015 Paris',48.8417,2.3157,false,1,NOW()),
  ('seed_par_escp_c3','seed_par_escp','Champerret campus','6–8 avenue de la Porte de Champerret, 75017 Paris',48.8858,2.2920,false,2,NOW()),
  ('seed_par_dauphine_c1','seed_par_dauphine','Porte Dauphine campus','Place du Maréchal de Lattre de Tassigny, 75016 Paris',48.8710,2.2741,true,0,NOW())
) AS v("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "UniversityHousing" ("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl","published","lastCheckedAt","lastEditedBy","updatedAt")
SELECT v."id",v."universityId",v."campusId",v."name",v."provider",v."description",v."audiences"::"StudyLevel"[],v."roomTypes",v."priceMin",v."priceMax",v."currency",v."applicationUrl",v."sourceUrl",true,DATE '2026-11-29','initial import',NOW() FROM (VALUES
  ('seed_par_hec_h1','seed_par_hec','seed_par_hec_c1','On-campus rooms with shared kitchen','HEC Paris',
   'About 750 furnished single rooms with a private bathroom and a kitchen shared per floor. Electricity, water, heating, Wi-Fi and campus parking are included. Prices are for 2026–2027 and may change for 2027–2028.',
   '{ALL}','Single room, private bathroom, shared kitchen',593,699,'€',
   NULL,'https://www.hec.edu/en/masters-programs/student-life/accomodation'),
  ('seed_par_hec_h2','seed_par_hec','seed_par_hec_c1','On-campus rooms with kitchenette','HEC Paris',
   'About 1,000 furnished studios with a private bathroom and a small kitchen (two hotplates, fridge, microwave). Bills and Wi-Fi are included. Prices are for 2026–2027 and may change for 2027–2028.',
   '{ALL}','Studio with kitchenette and private bathroom',670,870,'€',
   NULL,'https://www.hec.edu/en/masters-programs/student-life/accomodation'),
  ('seed_par_escp_h1','seed_par_escp',NULL,'Partner residences and platforms','ESCP CampusLife',
   'ESCP reserves a limited number of rooms each year in local partner residences; names, prices and contacts are shared only after admission. Admitted students also get the ESCP housing marketplace and discounts on Studapart, Spotahome and HousingAnywhere.',
   '{ALL}','Rooms in partner residences; private listings',NULL,NULL,'€',
   NULL,'https://campuslife.escp.eu/admitted/accommodation/'),
  ('seed_par_dauphine_h1','seed_par_dauphine','seed_par_dauphine_c1','Dauphine Housing Department rooms','Université Paris Dauphine-PSL',
   'Around 800 rooms in Dauphine residences (including Nanterre and Saint-Ouen-sur-Seine), housing associations and CROUS halls, within about 45 minutes of campus. Student housing costs roughly €500–€800 a month; private rentals €700–€1,000.',
   '{ALL}','Rooms and studios in student residences',500,800,'€',
   NULL,'https://dauphine.psl.eu/en/campus-life/housing/housing-department')
) AS v("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;
