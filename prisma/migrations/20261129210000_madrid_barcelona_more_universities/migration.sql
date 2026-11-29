-- Data: more universities in Madrid (UC3M, Complutense, UAM) and Barcelona (UPF, IESE, UB, UAB).
-- Sources checked 2026-11-29 on the schools' and residences' own sites (IESE: its MBA factsheet);
-- every housing row carries its source link.
-- Campus coordinates are approximate (from the address) and can be corrected in the admin panel.
-- Skips anything that already exists (same pattern as the Lisbon migration).

INSERT INTO "University" ("id","citySlug","name","shortName","parentUniversity","fields","website","housingPageUrl","offersHousing","housingSummary","published","lastCheckedAt","lastEditedBy","updatedAt") VALUES
('seed_mad_uc3m','madrid','Universidad Carlos III de Madrid','UC3M',NULL,ARRAY['BUSINESS','ECONOMICS','LAW','ENGINEERING','SOCIAL_SCIENCES']::"StudyField"[],
 'https://www.uc3m.es/home','https://colegiosmayores.fund.uc3m.es/en/','YES',
 'The UC3M Foundation runs residence halls on the Getafe, Leganés and Colmenarejo campuses, priced per person per month. The International Office doesn''t handle housing: exchange students apply to the halls directly, and full-year students get priority. Getafe and Leganés usually have waiting lists.',
 true,'2026-11-29','initial import',NOW()),
('seed_mad_ucm','madrid','Complutense University of Madrid – Faculty of Economics and Business','UCM','Universidad Complutense de Madrid',ARRAY['BUSINESS','ECONOMICS','SOCIAL_SCIENCES']::"StudyField"[],
 'https://www.ucm.es/english','https://www.ucm.es/ccee-en/ucm-accommodation','YES',
 'Complutense has five colegios mayores of its own, with over 700 places allocated in a yearly call around April, and more than 6,000 places in 33 colleges and residences in the Ciudad Universitaria and central Madrid. The economics and business faculty is on the Somosaguas campus, west of the city, with a direct bus from the colleges.',
 true,'2026-11-29','initial import',NOW()),
('seed_mad_uam','madrid','Universidad Autónoma de Madrid – Faculty of Economics and Business','UAM','Universidad Autónoma de Madrid',ARRAY['BUSINESS','ECONOMICS']::"StudyField"[],
 'https://www.uam.es/uam/en/inicio','https://www.uam.es/uam/en/internacional/estudiantes/alojamiento','PARTNER',
 'UAM doesn''t house incoming students itself, but the Resa Erasmo residence sits on its Cantoblanco campus, north of Madrid, and the Colegio Mayor Juan Luis Vives near Plaza de Castilla is well connected to it. Many exchange students rent in the city and commute by train (about 30 minutes).',
 true,'2026-11-29','initial import',NOW()),
('seed_bcn_upf','barcelona','Universitat Pompeu Fabra – Faculty of Economics and Business','UPF','Universitat Pompeu Fabra',ARRAY['ECONOMICS','BUSINESS','LAW','SOCIAL_SCIENCES']::"StudyField"[],
 'https://www.upf.edu/web/econ','https://www.upf.edu/web/barcelona/allotjament','PARTNER',
 'UPF points international students to residences that give its students priority, such as Resa Campus del Mar next to the Ciutadella campus and the beach, and to Viure i Conviure, the housing service for all Barcelona universities. It also backs HousingAnywhere for private rooms. Start looking two to three months ahead.',
 true,'2026-11-29','initial import',NOW()),
('seed_bcn_iese','barcelona','IESE Business School','IESE','Universidad de Navarra',ARRAY['BUSINESS']::"StudyField"[],
 'https://www.iese.edu/','https://www.iese.edu/mba/barcelona/','NO',
 'IESE has no dorms; MBA students rent flats, often shared, and find flatmates through the student network. Many live in Gràcia, Sarrià or Sant Gervasi near the Pedralbes campus. IESE estimates about €1,900 a month in total living costs for a single student sharing a flat (2024–25).',
 true,'2026-11-29','initial import',NOW()),
('seed_bcn_ub','barcelona','University of Barcelona – Faculty of Economics and Business','UB','Universitat de Barcelona',ARRAY['ECONOMICS','BUSINESS']::"StudyField"[],
 'https://web.ub.edu/en/web/facultat-economia-empresa','https://www.ub.edu/mobilitat-internacional/en/incoming-students/preparing-your-stay/accommodation','PARTNER',
 'UB works with partner organisations, mainly Barcelona Centre Universitari (BCU), which lists residences, flats and rooms for short and long stays. The faculty asks exchange students to use these official channels rather than unknown private listings.',
 true,'2026-11-29','initial import',NOW()),
('seed_bcn_uab','barcelona','Universitat Autònoma de Barcelona – Faculty of Economics and Business','UAB','Universitat Autònoma de Barcelona',ARRAY['ECONOMICS','BUSINESS']::"StudyField"[],
 'https://www.uab.cat/web/universitat-autonoma-de-barcelona-1345467954774.html','https://vilauniversitaria.uab.cat/en/','YES',
 'UAB has its own student village, Vila Universitària, on the Bellaterra campus, 25 minutes by train from central Barcelona. For 2026–27, a place in a shared flat or studio costs about €427 a person a month with utilities, and a studio for one up to about €822. You pay a €300 deposit when you book.',
 true,'2026-11-29','initial import',NOW())
ON CONFLICT ("citySlug","name") DO NOTHING;

INSERT INTO "Campus" ("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
SELECT v.* FROM (VALUES
  ('seed_mad_uc3m_c1','seed_mad_uc3m','Getafe campus','Calle Madrid 126, 28903 Getafe',40.3170,-3.7270,true,0,NOW()),
  ('seed_mad_ucm_c1','seed_mad_ucm','Somosaguas campus','Campus de Somosaguas, 28223 Pozuelo de Alarcón',40.4300,-3.7900,true,0,NOW()),
  ('seed_mad_uam_c1','seed_mad_uam','Cantoblanco campus','Calle Francisco Tomás y Valiente 5, 28049 Madrid',40.5450,-3.6960,true,0,NOW()),
  ('seed_bcn_upf_c1','seed_bcn_upf','Ciutadella campus','Ramon Trias Fargas 25–27, 08005 Barcelona',41.3905,2.1910,true,0,NOW()),
  ('seed_bcn_iese_c1','seed_bcn_iese','Barcelona campus','Av. Pearson 21, 08034 Barcelona',41.3960,2.1100,true,0,NOW()),
  ('seed_bcn_ub_c1','seed_bcn_ub','Diagonal campus','Av. Diagonal 690, 08034 Barcelona',41.3870,2.1135,true,0,NOW()),
  ('seed_bcn_uab_c1','seed_bcn_uab','Bellaterra campus','Plaça Cívica, 08193 Bellaterra',41.5010,2.1050,true,0,NOW())
) AS v("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "UniversityHousing" ("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl","published","lastCheckedAt","lastEditedBy","updatedAt")
SELECT v."id",v."universityId",v."campusId",v."name",v."provider",v."description",v."audiences"::"StudyLevel"[],v."roomTypes",v."priceMin",v."priceMax",v."currency",v."applicationUrl",v."sourceUrl",true,DATE '2026-11-29','initial import',NOW() FROM (VALUES
  ('seed_mad_uc3m_h1','seed_mad_uc3m',NULL,'UC3M residence halls','UC3M Foundation',
   'Residence halls on the Getafe and Leganés campuses (Fernando de los Ríos, Gregorio Peces-Barba and others) and in Colmenarejo. Apply to the halls directly; full-year students have priority.',
   '{ALL}','Single and double rooms, studios',NULL,NULL,'€',
   'https://colegiosmayores.fund.uc3m.es/en/','https://colegiosmayores.fund.uc3m.es/en/'),
  ('seed_mad_ucm_h1','seed_mad_ucm',NULL,'Complutense colegios mayores','Universidad Complutense de Madrid',
   'Five university-owned colegios mayores (Antonio de Nebrija, Diego de Covarrubias, Santa María de Europa, Teresa de Jesús and Ximénez de Cisneros), allocated in a yearly call published around April.',
   '{ALL}','Rooms in residential colleges',NULL,NULL,'€',
   NULL,'https://www.ucm.es/english/halls-of-residence'),
  ('seed_mad_uam_h1','seed_mad_uam','seed_mad_uam_c1','Resa Erasmo residence','Resa',
   'Student residence inside the Cantoblanco campus, opened in 2004, with buses 827 and 827A and the train to central Madrid.',
   '{ALL}','Single rooms and studios',NULL,NULL,'€',
   'https://resa.es/en/residences/madrid/erasmo','https://www.uam.es/uam/en/internacional/estudiantes/alojamiento'),
  ('seed_bcn_upf_h1','seed_bcn_upf','seed_bcn_upf_c1','Resa Campus del Mar','Resa (residence with priority for UPF students)',
   'Private student residence beside the beach, very close to UPF''s Ciutadella faculties.',
   '{ALL}','Single rooms and studios',NULL,NULL,'€',
   'https://resa.es/en/residences/barcelona/campus-mar/','https://www.upf.edu/web/barcelona/allotjament'),
  ('seed_bcn_ub_h1','seed_bcn_ub',NULL,'Barcelona Centre Universitari (BCU) listings','Barcelona Centre Universitari',
   'Residences, flats and rooms for short and long stays, recommended by UB''s Faculty of Economics and Business for exchange students.',
   '{ALL}','Residences, flats and rooms',NULL,NULL,'€',
   'https://ub.edu/allotjament/en','https://www.ub.edu/mobilitat-internacional/en/incoming-students/preparing-your-stay/accommodation'),
  ('seed_bcn_uab_h1','seed_bcn_uab','seed_bcn_uab_c1','Vila Universitària','Vila Universitària UAB',
   'Flats, studios and rooms on the Bellaterra campus. 2026–27 prices per person with utilities: about €427 in a shared studio or four-person flat, up to about €822 for a studio on your own. €300 deposit; bed linen and kitchenware can be rented for €14.52 a month.',
   '{ALL}','Shared flats, studios and rooms',427,822,'€',
   'https://vilauniversitaria.uab.cat/en/','https://vilauniversitaria.uab.cat/en/choose-your-flat/studios/')
) AS v("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;
