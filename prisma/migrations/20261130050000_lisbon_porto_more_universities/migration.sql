-- Data: more universities in Lisbon (Instituto Superior Técnico, NOVA School of Science and Technology)
-- and Porto (FEUP, Polytechnic of Porto, Católica Porto School of Business and Economics).
-- Sources checked 2026-11-29 on the schools' own sites and the 2026–27 price tables of
-- SASULisboa and SAS P.PORTO (both monthly); every housing row carries its source link.
-- Campus coordinates are approximate (from the address) and can be corrected in the admin panel.
-- Skips anything that already exists (same pattern as the Lisbon migration).

INSERT INTO "University" ("id","citySlug","name","shortName","parentUniversity","fields","website","housingPageUrl","offersHousing","housingSummary","published","lastCheckedAt","lastEditedBy","updatedAt") VALUES
('seed_lis_ist','lisbon','Instituto Superior Técnico','Técnico','Universidade de Lisboa',ARRAY['ENGINEERING','ARCHITECTURE','COMPUTER_SCIENCE','NATURAL_SCIENCES']::"StudyField"[],
 'https://tecnico.ulisboa.pt/en/','https://aai.tecnico.ulisboa.pt/en/nucleo-de-mobilidade-e-parcerias-internacionais/do-mundo-para-o-tecnico/informacao-util-2/perguntas-frequentes-incoming/','LIMITED',
 'Técnico places exchange students in ULisboa residences, Duarte Pacheco for the Alameda campus and Ramôa Ribeiro for Taguspark, first come, first served once acceptance letters are out; the number of places changes each year. From 1 October 2026 a ULisboa student pays €175–230 a month for a bed in a shared room (depending on household income) or €280 for a single, with internet and bed linen included. Técnico warns that housing is very tight, and most exchange students rent rooms in shared flats.',
 true,'2026-11-29','initial import',NOW()),
('seed_lis_novafct','lisbon','NOVA School of Science and Technology','NOVA FCT','NOVA University Lisbon',ARRAY['ENGINEERING','NATURAL_SCIENCES','COMPUTER_SCIENCE']::"StudyField"[],
 'https://www.fct.unl.pt/en','https://fct.unl.pt/en/student/accommodation','LIMITED',
 'NOVA''s social services (SASNOVA) run three halls with about 460 beds, including the Fraústo da Silva residence (214 beds) used by the Caparica campus. Exchange (Erasmus) students and scholarship holders get priority, and exchange students request a room through their faculty''s Erasmus office; others can apply only once those places are filled. NOVA FCT says most students arrange their own housing.',
 true,'2026-11-29','initial import',NOW()),
('seed_opo_feup','porto','Faculty of Engineering of the University of Porto','FEUP','Universidade do Porto',ARRAY['ENGINEERING','COMPUTER_SCIENCE','NATURAL_SCIENCES']::"StudyField"[],
 'https://www.up.pt/feup/en/','https://fe.up.pt/studyresearch/accommodation/','LIMITED',
 'FEUP doesn''t run housing itself: the University of Porto''s social services (SASUP) manage about 1,200 places in nine halls, six of which take exchange students. Exchange students ask for a room on their application form; requests are considered only after the learning agreement is approved, places are limited and not guaranteed, and SASUP confirms by email.',
 true,'2026-11-29','initial import',NOW()),
('seed_opo_ipp','porto','Polytechnic of Porto','P.Porto',NULL,ARRAY['ENGINEERING','COMPUTER_SCIENCE','BUSINESS','ARTS_DESIGN']::"StudyField"[],
 'https://www.ipp.pt/','https://www.sas.ipp.pt/alojamento/residencias','YES',
 'P.Porto''s social services run four residences in Porto (Azenha, Bento Carqueja, Gustavo Gonçalves e Sousa and Parada Leitão) and two in Póvoa de Varzim and Vila do Conde, for students of its schools, including ISEP. For 2026–27 students without a scholarship pay €159–190 a month (triple to single room), with electricity, water, gas, internet and laundry included, plus a €110 deposit. Apply online through SAS P.PORTO.',
 true,'2026-11-29','initial import',NOW()),
('seed_opo_catolica','porto','Católica Porto School of Business and Economics','Católica Porto','Universidade Católica Portuguesa',ARRAY['BUSINESS','ECONOMICS']::"StudyField"[],
 'https://cpsbe.porto.ucp.pt/','https://cpsbe.porto.ucp.pt/node/25586','PARTNER',
 'Católica Porto doesn''t say it has residences of its own; it points students to private residences and rooms, and its campus-life office emails a list of rooms and flats on request. Católica students get perks at several providers: 10% off the monthly rent at U-World, 5% off at The Social Hub and Foz Cool Living, no reservation fee at CSFM, and 30% off Uniplaces service fees.',
 true,'2026-11-29','initial import',NOW())
ON CONFLICT ("citySlug","name") DO NOTHING;

INSERT INTO "Campus" ("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
SELECT v.* FROM (VALUES
  ('seed_lis_ist_c1','seed_lis_ist','Alameda campus','Av. Rovisco Pais 1, 1049-001 Lisboa',38.7368,-9.1386,true,0,NOW()),
  ('seed_lis_novafct_c1','seed_lis_novafct','Caparica campus','Largo da Torre, 2829-516 Caparica',38.6610,-9.2050,true,0,NOW()),
  ('seed_opo_feup_c1','seed_opo_feup','Asprela campus','Rua Dr. Roberto Frias, 4200-465 Porto',41.1775,-8.5955,true,0,NOW()),
  ('seed_opo_ipp_c1','seed_opo_ipp','ISEP campus','Rua Dr. António Bernardino de Almeida 431, 4249-015 Porto',41.1780,-8.6085,true,0,NOW()),
  ('seed_opo_catolica_c1','seed_opo_catolica','Foz campus','Rua Diogo Botelho 1327, 4169-005 Porto',41.1545,-8.6720,true,0,NOW())
) AS v("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "UniversityHousing" ("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl","published","lastCheckedAt","lastEditedBy","updatedAt")
SELECT v."id",v."universityId",v."campusId",v."name",v."provider",v."description",v."audiences"::"StudyLevel"[],v."roomTypes",v."priceMin"::int,v."priceMax"::int,v."currency",v."applicationUrl",v."sourceUrl",true,DATE '2026-11-29','initial import',NOW() FROM (VALUES
  ('seed_lis_ist_h1','seed_lis_ist',NULL,'ULisboa residences','SASULisboa',
   '2026–27 monthly prices from 1 October 2026: ULisboa students pay €175 or €230 per bed in a shared room (by household income) or €280 for a single; students from other schools pay €370–440. Bed linen (changed weekly) and internet included. Mobility students come after scholarship holders in the priority order.',
   '{ALL}','Shared and single rooms',175,440,'€',
   'https://www.sas.ulisboa.pt/','https://www.sas.ulisboa.pt/_archive/_sas_documento/9546ab0e32af1dca2.44718162.pdf'),
  ('seed_lis_novafct_h1','seed_lis_novafct',NULL,'SASNOVA halls of residence','SASNOVA',
   'Alfredo de Sousa (180 beds), Fraústo da Silva (214) and Lumiar (63). Priority for exchange students and scholarship holders; one academic year at a time, with a new application each year. No 2026–27 price list published yet.',
   '{EXCHANGE,BACHELOR,MASTER}','Rooms in halls of residence',NULL,NULL,'€',
   'https://sas.unl.pt/en/accommodation/applications/','https://sas.unl.pt/en/accommodation'),
  ('seed_opo_feup_h1','seed_opo_feup',NULL,'University of Porto halls of residence','SASUP (University of Porto social services)',
   'Halls open to exchange students include Campo Alegre, Paranhos, Bandeirinha, Alberto Amaral, José Novais Barbosa and Campo Alegre Pólo III (postgraduates). Request a room on the exchange application form; not guaranteed.',
   '{EXCHANGE}','Rooms in halls of residence',NULL,NULL,'€',
   NULL,'https://www.up.pt/portal/en/sasup/accommodation/residences/'),
  ('seed_opo_ipp_h1','seed_opo_ipp',NULL,'P.Porto residences','SAS P.PORTO',
   '2026–27 monthly price per person for students without a social-action scholarship: €190 single, €174 double, €159 triple; €110 deposit. Electricity, water, gas, internet and laundry included. Students from other institutions pay €174–205.',
   '{ALL}','Single, double and triple rooms',159,190,'€',
   NULL,'https://www.sas.ipp.pt/alojamento/residencias/tabela-de-precos-2025-2026'),
  ('seed_opo_catolica_h1','seed_opo_catolica',NULL,'Partner private residences','U-World, The Social Hub, Foz Cool Living, CSFM, Livensa Living',
   'Private student residences in Porto with discounts for Católica students: 10% off monthly rent at U-World, 5% at The Social Hub and Foz Cool Living, no reservation fee at CSFM, a payback offer at Livensa Living. Benefits may change.',
   '{ALL}','Rooms and studios in private residences',NULL,NULL,'€',
   NULL,'https://cpsbe.porto.ucp.pt/node/25586')
) AS v("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;
