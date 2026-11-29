-- Data: universities in Amsterdam, Rotterdam, London, Dublin, Brussels and Louvain-la-Neuve.
-- Sources checked 2026-11-29 on the schools' own sites; every housing row carries its source link.
-- Campus coordinates are approximate (from the address) and can be corrected in the admin panel.
-- LSE quotes rent per week; the monthly figures below are weekly × 52 / 12, rounded.
-- Skips anything that already exists (same pattern as the Lisbon migration).

INSERT INTO "University" ("id","citySlug","name","shortName","parentUniversity","fields","website","housingPageUrl","offersHousing","housingSummary","published","lastCheckedAt","lastEditedBy","updatedAt") VALUES
('seed_ams_uva','amsterdam','Amsterdam Business School','ABS','University of Amsterdam (UvA)',ARRAY['BUSINESS','ECONOMICS']::"StudyField"[],
 'https://abs.uva.nl/','https://student.uva.nl/en/categories/international-student-housing','LIMITED',
 'UvA''s International Student Housing has rooms reserved with partner providers for roughly half of each semester''s new international students, at €400–€1,000 a month including bills and internet. You pay a non-refundable UvA housing fee (€245 for one semester, €485 for a year or a degree) plus the provider''s first rent, deposit and admin costs. Start your own search too.',
 true,'2026-11-29','initial import',NOW()),
('seed_rtm_rsm','rotterdam','Rotterdam School of Management, Erasmus University','RSM','Erasmus University Rotterdam',ARRAY['BUSINESS']::"StudyField"[],
 'https://www.rsm.nl/','https://www.rsm.nl/education/housing/','PARTNER',
 'RSM and Erasmus University own no student housing, but they reserve about 135 furnished rooms and studios with providers for incoming international students'' first 12 months. Reserved rooms cost about €600–€950 a month including furniture and utilities; registration for 2026–27 is closed, with the next dates still to come. Erasmus suggests budgeting €700–€1,000 a month.',
 true,'2026-11-29','initial import',NOW()),
('seed_lon_lse','london','The London School of Economics and Political Science','LSE',NULL,ARRAY['ECONOMICS','BUSINESS','SOCIAL_SCIENCES','LAW']::"StudyField"[],
 'https://www.lse.ac.uk/','https://www.lse.ac.uk/student-life/accommodation','YES',
 'LSE has its own halls in central London plus a share of University of London intercollegiate halls. For 2026–27, rooms cost roughly £200–£390 a week (about £870–£1,700 a month), with Wi-Fi, bills and insurance included. Several halls are mainly for undergraduates; postgraduates are offered any single rooms still free in late summer.',
 true,'2026-11-29','initial import',NOW()),
('seed_dub_smurfit','dublin','UCD Michael Smurfit Graduate Business School','UCD Smurfit','University College Dublin',ARRAY['BUSINESS']::"StudyField"[],
 'https://www.smurfitschool.ie/','https://www.ucd.ie/residences/residences/blackrockhalls','YES',
 'UCD has residences on its Blackrock campus, next to Smurfit: Proby (en-suite apartments) and Blackrock Halls (rooms with shared kitchens). Only UCD students can apply; Smurfit postgraduates take a full-year licence, applications open in April and rent is paid monthly. UCD''s Accommodation Pad lists private rooms in Blackrock, Booterstown and Dublin 4.',
 true,'2026-11-29','initial import',NOW()),
('seed_bru_solvay','brussels','Solvay Brussels School of Economics and Management','Solvay','Université libre de Bruxelles (ULB)',ARRAY['BUSINESS','ECONOMICS']::"StudyField"[],
 'https://sbsem.ulb.be/','https://www.ulb.be/en/campus-life/accommodation','YES',
 'ULB runs student residences around its campuses, from about €250 for a small room to €870 for a studio in 2026–27, plus partner platforms with discounts on booking fees. Solvay puts typical rents at €400–€700 a month; Belgian law caps deposits at two months'' rent.',
 true,'2026-11-29','initial import',NOW()),
('seed_lln_lsm','louvain-la-neuve','Louvain School of Management','LSM','UCLouvain',ARRAY['BUSINESS','ECONOMICS']::"StudyField"[],
 'https://uclouvain.be/en/faculties/lsm','https://uclouvain.be/en/logement','YES',
 'UCLouvain owns most student rooms (kots) in Louvain-la-Neuve. Rooms in shared university flats cost about €330–€515 a month with all charges included, plus a €150 deposit; they go mainly to Bachelor''s and exchange students, first come, first served. Kots à projet (shared flats around a project) are limited, and private rooms are listed by the Accommodation Office.',
 true,'2026-11-29','initial import',NOW())
ON CONFLICT ("citySlug","name") DO NOTHING;

INSERT INTO "Campus" ("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
SELECT v.* FROM (VALUES
  ('seed_ams_uva_c1','seed_ams_uva','Roeterseiland campus','Plantage Muidergracht 12, 1018 TV Amsterdam',52.3655,4.9120,true,0,NOW()),
  ('seed_rtm_rsm_c1','seed_rtm_rsm','Woudestein campus','Burgemeester Oudlaan 50, 3062 PA Rotterdam',51.9175,4.5257,true,0,NOW()),
  ('seed_lon_lse_c1','seed_lon_lse','Aldwych campus','Houghton Street, London WC2A 2AE',51.5144,-0.1165,true,0,NOW()),
  ('seed_dub_smurfit_c1','seed_dub_smurfit','Blackrock campus','Carysfort Avenue, Blackrock, Co. Dublin',53.2985,-6.1825,true,0,NOW()),
  ('seed_bru_solvay_c1','seed_bru_solvay','Solbosch campus','Avenue Franklin Roosevelt 42, 1050 Bruxelles',50.8130,4.3820,true,0,NOW()),
  ('seed_lln_lsm_c1','seed_lln_lsm','Louvain-la-Neuve campus','Place des Doyens 1, 1348 Louvain-la-Neuve',50.6690,4.6115,true,0,NOW())
) AS v("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "UniversityHousing" ("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl","published","lastCheckedAt","lastEditedBy","updatedAt")
SELECT v."id",v."universityId",v."campusId",v."name",v."provider",v."description",v."audiences"::"StudyLevel"[],v."roomTypes",v."priceMin",v."priceMax",v."currency",v."applicationUrl",v."sourceUrl",true,DATE '2026-11-29','initial import',NOW() FROM (VALUES
  ('seed_ams_uva_h1','seed_ams_uva',NULL,'UvA International Student Housing','UvA with partner housing providers',
   'Rooms reserved for new international students, including gas, electricity, water and internet. On top: the UvA housing fee (€245 one semester, €485 a year) and the provider''s first rent, deposit and admin costs.',
   '{EXCHANGE,BACHELOR,MASTER}','Rooms and studios',400,1000,'€',
   NULL,'https://student.uva.nl/en/categories/international-student-housing'),
  ('seed_rtm_rsm_h1','seed_rtm_rsm',NULL,'Reserved rooms for international students','Erasmus University with partner providers (e.g. ISHR)',
   'About 135 furnished rooms and single studios held for incoming international students for their first 12 months, with furniture, utilities and cleaning of shared areas included. Registration for 2026–27 has closed.',
   '{BACHELOR,MASTER,EXCHANGE}','Furnished rooms and studios',600,950,'€',
   NULL,'https://www.eur.nl/en/education/study-rotterdam/living-here/housing-international-students/reserved-accommodation/ishr'),
  ('seed_lon_lse_h1','seed_lon_lse',NULL,'High Holborn Residence','LSE',
   'LSE hall in Holborn for undergraduates and postgraduates: £218.40–£391.30 a week on a 38-week contract in 2026–27, with Wi-Fi, insurance and bills included.',
   '{BACHELOR,MASTER}','Single and shared rooms',946,1696,'£',
   NULL,'https://lse.ac.uk/student-life/accommodation/halls/high-holborn-residence'),
  ('seed_lon_lse_h2','seed_lon_lse',NULL,'Robeson House','LSE',
   'LSE hall open to graduate offer holders for 2026–27: £226.10–£300.30 a week on a 51-week contract.',
   '{MASTER}','Single rooms and studios',980,1301,'£',
   NULL,'https://www.lse.ac.uk/student-life/accommodation/halls/robeson-house'),
  ('seed_dub_smurfit_h1','seed_dub_smurfit','seed_dub_smurfit_c1','Proby and Blackrock Halls','UCD Residences',
   'UCD''s residences on the Blackrock campus beside Smurfit: Proby has en-suite apartments, Blackrock Halls has rooms with shared kitchens. UCD students only; full-year licence for Smurfit postgraduates, paid monthly.',
   '{MASTER}','En-suite apartments; rooms with shared kitchen',NULL,NULL,'€',
   NULL,'https://www.ucd.ie/residences/residences/blackrockhalls'),
  ('seed_bru_solvay_h1','seed_bru_solvay',NULL,'ULB student residences','Université libre de Bruxelles',
   'University residences in Brussels. 2026–27 examples: €248 for a small room at Heger, €491 at Elio Conte or De Brouckère (utilities included), and €738–€868 at Campus Irena V in Ixelles.',
   '{ALL}','Rooms and studios',248,868,'€',
   NULL,'https://www.ulb.be/en/campus-life/accommodation'),
  ('seed_lln_lsm_h1','seed_lln_lsm','seed_lln_lsm_c1','UCLouvain kots (rooms in shared flats)','UCLouvain Accommodation Office',
   'Furnished rooms in university-owned shared flats in Louvain-la-Neuve, all charges included, on 10- or 12-month contracts, plus a €150 deposit. Priority for Bachelor''s and exchange students, first come, first served.',
   '{BACHELOR,EXCHANGE}','Rooms in shared flats',330,515,'€',
   NULL,'https://www.uclouvain.be/en/logement/types-of-accommodation')
) AS v("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;
