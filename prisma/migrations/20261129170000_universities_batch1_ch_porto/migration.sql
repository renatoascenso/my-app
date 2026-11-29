-- Data: universities in Zurich, Lausanne, Geneva, Bern and Porto.
-- Sources checked 2026-11-29 on the schools' and housing providers' own sites; every housing row carries its source link.
-- Campus coordinates are approximate (from the address) and can be corrected in the admin panel.
-- Skips anything that already exists (same pattern as the Lisbon migration).

INSERT INTO "University" ("id","citySlug","name","shortName","parentUniversity","fields","website","housingPageUrl","offersHousing","housingSummary","published","lastCheckedAt","lastEditedBy","updatedAt") VALUES
('seed_zrh_uzh','zurich','University of Zurich','UZH',NULL,ARRAY['BUSINESS','ECONOMICS','LAW','MEDICINE','NATURAL_SCIENCES','SOCIAL_SCIENCES','HUMANITIES']::"StudyField"[],
 'https://www.uzh.ch/en.html','https://www.uzh.ch/en/studies/planning/accomodation.html','LIMITED',
 'UZH has no residences of its own. The Housing Office it runs with ETH manages a pool of rooms for exchange students from partner universities and helps everyone else search. Most students rent through the WOKO cooperative (over 4,000 rooms for students in the canton) or the private market; start early, as demand is high.',
 true,'2026-11-29','initial import',NOW()),
('seed_zrh_eth','zurich','ETH Zurich','ETH',NULL,ARRAY['ENGINEERING','COMPUTER_SCIENCE','NATURAL_SCIENCES','ARCHITECTURE','BUSINESS']::"StudyField"[],
 'https://ethz.ch/en.html','https://ethz.ch/en/studies/international/after-admission/accommodation.html','LIMITED',
 'ETH has a small room contingent for international Master''s students with an Excellence Scholarship and some direct-doctorate and joint-master''s students. Everyone else uses the UZH/ETH Housing Office, the WOKO cooperative and the private market.',
 true,'2026-11-29','initial import',NOW()),
('seed_lau_unil','lausanne','HEC Lausanne','HEC Lausanne','Université de Lausanne (UNIL)',ARRAY['BUSINESS','ECONOMICS']::"StudyField"[],
 'https://www.unil.ch/hec/en/home.html','https://unil.ch/unil/en/home/menuinst/campus/aides-et-soutiens/logement/fmel.html','PARTNER',
 'UNIL doesn''t run housing itself; its partner foundation FMEL has over 3,300 furnished rooms and studios reserved for UNIL and EPFL Bachelor''s and Master''s students. Waiting times are 6 to 9 months, so apply as soon as you are admitted. Allow for a deposit of about CHF 1,200 and a municipal tax of around CHF 37 a month.',
 true,'2026-11-29','initial import',NOW()),
('seed_lau_epfl','lausanne','EPFL','EPFL',NULL,ARRAY['ENGINEERING','COMPUTER_SCIENCE','NATURAL_SCIENCES','ARCHITECTURE']::"StudyField"[],
 'https://www.epfl.ch/en/','https://www.epfl.ch/campus/services/housing/housing-options/renting_studenthall','PARTNER',
 'EPFL students share the FMEL foundation''s 3,300 furnished rooms and studios with UNIL, plus a few other student halls around Lausanne. Waiting times are 6 to 9 months. EPFL''s housing service lists the halls and private options.',
 true,'2026-11-29','initial import',NOW()),
('seed_gva_unige','geneva','Geneva School of Economics and Management','GSEM','Université de Genève (UNIGE)',ARRAY['BUSINESS','ECONOMICS']::"StudyField"[],
 'https://www.unige.ch/gsem/en/','https://www.unige.ch/logement','YES',
 'UNIGE''s housing office (BLOG) sublets rooms and studios to students enrolled at UNIGE or the Graduate Institute, and the Cité Universitaire de Genève houses students aged 18 to 35. Places are limited: if you turn down an offer or pay the first rent late, your request is cancelled. UNIGE estimates CHF 1,924–2,244 a month for living alone in student housing.',
 true,'2026-11-29','initial import',NOW()),
('seed_brn_unibe','bern','University of Bern','UniBE',NULL,ARRAY['BUSINESS','ECONOMICS','LAW','MEDICINE','NATURAL_SCIENCES','SOCIAL_SCIENCES','HUMANITIES']::"StudyField"[],
 'https://www.unibe.ch/index_eng.html','https://www.unibe.ch/studies/mobility/incoming/general_information/accommodation___living/index_eng.html','NO',
 'The University of Bern has no student housing. Independent providers such as studentlodge.ch and the Studentenwohnheim Bern rent rooms and studios to students, and the Student Union (SUB) runs a housing platform. The university can''t guarantee you a room.',
 true,'2026-11-29','initial import',NOW()),
('seed_brn_bfh','bern','BFH Business School','BFH','Bern University of Applied Sciences',ARRAY['BUSINESS']::"StudyField"[],
 'https://www.bfh.ch/en/','https://www.bfh.ch/en/studies/studies-life/wohnen/','LIMITED',
 'BFH says students are responsible for finding their own accommodation, but it has a student residence with a limited number of furnished rooms for its students, especially those coming from abroad.',
 true,'2026-11-29','initial import',NOW()),
('seed_opo_fep','porto','Faculty of Economics of the University of Porto','FEP','Universidade do Porto',ARRAY['ECONOMICS','BUSINESS']::"StudyField"[],
 'https://www.fep.up.pt/','https://sigarra.up.pt/fep/en/p/alojamento','LIMITED',
 'The University of Porto''s social services (SASUP) run nine halls with about 1,200 places. Scholarship holders come first, and some places are kept each year for exchange students, who apply through the International Office. FEP also has deals with Livensa Living (30% off the booking fee) and the U.hub residence on the Asprela campus.',
 true,'2026-11-29','initial import',NOW())
ON CONFLICT ("citySlug","name") DO NOTHING;

INSERT INTO "Campus" ("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
SELECT v.* FROM (VALUES
  ('seed_zrh_uzh_c1','seed_zrh_uzh','Zentrum campus','Rämistrasse 71, 8006 Zürich',47.3745,8.5486,true,0,NOW()),
  ('seed_zrh_eth_c1','seed_zrh_eth','Zentrum campus','Rämistrasse 101, 8092 Zürich',47.3766,8.5477,true,0,NOW()),
  ('seed_zrh_eth_c2','seed_zrh_eth','Hönggerberg campus','Stefano-Franscini-Platz 5, 8093 Zürich',47.4085,8.5076,false,1,NOW()),
  ('seed_lau_unil_c1','seed_lau_unil','Internef, Dorigny campus','Quartier UNIL-Chamberonne, 1015 Lausanne',46.5225,6.5806,true,0,NOW()),
  ('seed_lau_epfl_c1','seed_lau_epfl','Écublens campus','Route Cantonale, 1015 Lausanne',46.5191,6.5668,true,0,NOW()),
  ('seed_gva_unige_c1','seed_gva_unige','Uni Mail','Boulevard du Pont-d''Arve 40, 1205 Genève',46.1953,6.1402,true,0,NOW()),
  ('seed_brn_unibe_c1','seed_brn_unibe','Main building','Hochschulstrasse 4, 3012 Bern',46.9505,7.4381,true,0,NOW()),
  ('seed_brn_bfh_c1','seed_brn_bfh','Business School','Brückenstrasse 73, 3005 Bern',46.9435,7.4520,true,0,NOW()),
  ('seed_opo_fep_c1','seed_opo_fep','Asprela campus','Rua Dr. Roberto Frias, 4200-464 Porto',41.1780,-8.5980,true,0,NOW())
) AS v("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "UniversityHousing" ("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl","published","lastCheckedAt","lastEditedBy","updatedAt")
SELECT v."id",v."universityId",v."campusId",v."name",v."provider",v."description",v."audiences"::"StudyLevel"[],v."roomTypes",v."priceMin",v."priceMax",v."currency",v."applicationUrl",v."sourceUrl",true,DATE '2026-11-29','initial import',NOW() FROM (VALUES
  ('seed_zrh_uzh_h1','seed_zrh_uzh',NULL,'WOKO student rooms','WOKO (Student Housing Cooperative Zurich)',
   'Over 4,000 rooms, mostly in shared flats, for students at UZH, ETH and other universities in the canton. Rent depends on location, size and furnishing; doctoral students above a set income pay a surcharge.',
   '{ALL}','Rooms in shared flats',540,870,'CHF ',
   'https://www.woko.ch/','https://www.woko.ch/en/our-service/who-is-eligible-to-rent'),
  ('seed_zrh_uzh_h2','seed_zrh_uzh',NULL,'Rooms for exchange students','UZH/ETH Housing Office',
   'A pool of rooms reserved for exchange students from UZH''s partner universities, allocated by the joint Housing Office.',
   '{EXCHANGE}','Furnished rooms',NULL,NULL,'CHF ',
   NULL,'https://www.uzh.ch/en/studies/planning/accomodation.html'),
  ('seed_zrh_eth_h1','seed_zrh_eth',NULL,'WOKO student rooms','WOKO (Student Housing Cooperative Zurich)',
   'Over 4,000 rooms, mostly in shared flats, for students at ETH, UZH and other universities in the canton. Rent depends on location, size and furnishing.',
   '{ALL}','Rooms in shared flats',540,870,'CHF ',
   'https://www.woko.ch/','https://www.woko.ch/en/our-service/who-is-eligible-to-rent'),
  ('seed_lau_unil_h1','seed_lau_unil',NULL,'FMEL student residences','FMEL (Fondation Maisons pour Étudiants Lausanne)',
   'Furnished rooms and studios in residences around Lausanne, for UNIL and EPFL Bachelor''s and Master''s students. Example: at Planète Bleue, rooms cost CHF 665–890 a month all inclusive (2024–2025 figures). Waiting time 6 to 9 months.',
   '{BACHELOR,MASTER}','Rooms and studios',665,890,'CHF ',
   'https://www.fmel.ch/en/book','https://unil.ch/unil/en/home/menuinst/campus/aides-et-soutiens/logement/fmel.html'),
  ('seed_lau_epfl_h1','seed_lau_epfl',NULL,'FMEL student residences','FMEL (Fondation Maisons pour Étudiants Lausanne)',
   'Furnished rooms and studios in residences around Lausanne, shared with UNIL. Example: at Planète Bleue, rooms cost CHF 665–890 a month all inclusive (2024–2025 figures). Waiting time 6 to 9 months.',
   '{BACHELOR,MASTER}','Rooms and studios',665,890,'CHF ',
   'https://www.fmel.ch/en/book','https://www.epfl.ch/campus/services/housing/housing-options/renting_studenthall'),
  ('seed_gva_unige_h1','seed_gva_unige',NULL,'UNIGE housing office rooms and the Cité Universitaire','Bureau des logements (BLOG), Université de Genève',
   'Rooms and studios sublet by the university to students enrolled at UNIGE or the Graduate Institute, plus the four-building Cité Universitaire de Genève for students aged 18 to 35. Apply through the housing office.',
   '{ALL}','Rooms and studios',NULL,NULL,'CHF ',
   NULL,'https://www.unige.ch/logement'),
  ('seed_brn_unibe_h1','seed_brn_unibe',NULL,'Independent student lodgings','studentlodge.ch, Studentenwohnheim Bern and others',
   'Rooms and studios from independent student-housing providers that the university points to; it cannot guarantee a place. The Student Union (SUB) also runs a housing platform.',
   '{ALL}','Rooms and studios',NULL,NULL,'CHF ',
   NULL,'https://www.unibe.ch/studies/mobility/incoming/general_information/accommodation___living/index_eng.html'),
  ('seed_brn_bfh_h1','seed_brn_bfh',NULL,'BFH student residence','Bern University of Applied Sciences',
   'Furnished rooms in a BFH student residence, mainly for students coming from abroad. Places are limited.',
   '{ALL}','Furnished rooms',NULL,NULL,'CHF ',
   NULL,'https://www.bfh.ch/en/studies/studies-life/wohnen/'),
  ('seed_opo_fep_h1','seed_opo_fep',NULL,'University of Porto halls of residence','SASUP (University of Porto social services)',
   'Nine halls across the university''s three campuses, with bed linen and towels provided. Scholarship holders have priority; exchange students apply through FEP''s International Office. Places are not guaranteed.',
   '{ALL}','Rooms in halls of residence',NULL,NULL,'€',
   NULL,'https://sigarra.up.pt/fep/en/p/alojamento')
) AS v("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;
