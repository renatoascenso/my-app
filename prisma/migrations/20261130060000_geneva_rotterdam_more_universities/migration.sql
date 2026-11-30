-- Data: more universities in Geneva (Geneva Graduate Institute, HES-SO Genève)
-- and Rotterdam (Rotterdam University of Applied Sciences, Codarts).
-- Sources checked 2026-11-30 on the schools' own sites (Graduate Institute: its 2026–27 student price list);
-- every housing row carries its source link.
-- Campus coordinates are approximate (from the address) and can be corrected in the admin panel.
-- Skips anything that already exists (same pattern as the Lisbon migration).

INSERT INTO "University" ("id","citySlug","name","shortName","parentUniversity","fields","website","housingPageUrl","offersHousing","housingSummary","published","lastCheckedAt","lastEditedBy","updatedAt") VALUES
('seed_gva_iheid','geneva','Geneva Graduate Institute','IHEID',NULL,ARRAY['SOCIAL_SCIENCES','ECONOMICS','LAW','HUMANITIES']::"StudyField"[],
 'https://www.graduateinstitute.ch/','https://www.graduateinstitute.ch/housing/our-rooms','YES',
 'The Graduate Institute runs its own residences: the de Picciotto Student House (231 beds, for its own students only) next to campus, the Grand Morillon residence (678 beds) and the Barton Sequoia Houses. For 2026–27 students pay CHF 714–1,224 a month at de Picciotto for a room in a shared flat or a single apartment, with charges included. Rooms go first come, first served once you''re admitted, and you pay a deposit of one month''s rent (at least CHF 1,000).',
 true,'2026-11-30','initial import',NOW()),
('seed_gva_hesge','geneva','HES-SO Genève','HES-SO GE','HES-SO University of Applied Sciences and Arts Western Switzerland',ARRAY['BUSINESS','ENGINEERING','ARCHITECTURE','ARTS_DESIGN','SOCIAL_SCIENCES']::"StudyField"[],
 'https://www.hesge.ch/','https://www.hesge.ch/vie-etudiante/vivre-geneve-formalites/logement','YES',
 'The Geloge foundation runs three residences reserved for adult students of HES-SO Genève''s schools (including HEG, HEAD and HEPIA): Champel, Pinchat (Carouge) and Dassier (near Cornavin), at CHF 580–745 a month with charges included. Registration for 2026–27 is closed and should reopen in January 2027. HES-SO Genève students can also apply to Grand Morillon, the Cité Universitaire and the new La Concorde student housing in Vernier.',
 true,'2026-11-30','initial import',NOW()),
('seed_rtm_ruas','rotterdam','Rotterdam University of Applied Sciences','RUAS',NULL,ARRAY['BUSINESS','ENGINEERING','COMPUTER_SCIENCE','ARTS_DESIGN','SOCIAL_SCIENCES','ARCHITECTURE']::"StudyField"[],
 'https://rotterdamuas.com/','https://rotterdamuas.com/study-information/practical-information/Student-Housing/ssh-short-stay-accommodations/','PARTNER',
 'RUAS reserves short-stay rooms with SSH for international students without Dutch nationality, in Erasmus International House, the Hatta Building and Robert Baeldestraat, for up to a year. Rent is €650–800 a month depending on the building and room. There aren''t enough rooms for everyone; booking opens once the international office has approved you, and for six months you pay three months'' rent up front plus a €113 reservation fee.',
 true,'2026-11-30','initial import',NOW()),
('seed_rtm_codarts','rotterdam','Codarts University for the Arts','Codarts',NULL,ARRAY['ARTS_DESIGN']::"StudyField"[],
 'https://www.codarts.nl/en/','https://codarts.nl/en/practical-matters/practical/housing','NO',
 'Codarts has very limited means to arrange housing, so students find rooms on the private market, where it says rents run from €500 to €1,000 a month and extra costs aren''t always included. It partners with HousingAnywhere and suggests starting the search in May or June; some neighbourhoods require a housing permit.',
 true,'2026-11-30','initial import',NOW())
ON CONFLICT ("citySlug","name") DO NOTHING;

INSERT INTO "Campus" ("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
SELECT v.* FROM (VALUES
  ('seed_gva_iheid_c1','seed_gva_iheid','Maison de la paix','Chemin Eugène-Rigot 2, 1202 Genève',46.2215,6.1405,true,0,NOW()),
  ('seed_gva_hesge_c1','seed_gva_hesge','HEPIA (Prairie)','Rue de la Prairie 4, 1202 Genève',46.2095,6.1335,true,0,NOW()),
  ('seed_rtm_ruas_c1','seed_rtm_ruas','Museumpark campus','Museumpark 40, 3015 CX Rotterdam',51.9125,4.4730,true,0,NOW()),
  ('seed_rtm_codarts_c1','seed_rtm_codarts','Kruisplein building','Kruisplein 26, 3012 CC Rotterdam',51.9215,4.4710,true,0,NOW())
) AS v("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "UniversityHousing" ("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl","published","lastCheckedAt","lastEditedBy","updatedAt")
SELECT v."id",v."universityId",v."campusId",v."name",v."provider",v."description",v."audiences"::"StudyLevel"[],v."roomTypes",v."priceMin"::int,v."priceMax"::int,v."currency",v."applicationUrl",v."sourceUrl",true,DATE '2026-11-30','initial import',NOW() FROM (VALUES
  ('seed_gva_iheid_h1','seed_gva_iheid','seed_gva_iheid_c1','Edgar & Danièle de Picciotto Student House','Geneva Graduate Institute',
   'Avenue de France 20–22, next to the Maison de la paix. 2026–27 student rates per month: CHF 714–969 for a room in a shared flat, CHF 1,122–1,224 for a single apartment, up to CHF 2,244 for a one-bedroom apartment; charges included, VAT may be added. Graduate Institute students only.',
   '{MASTER,PHD}','Rooms in shared flats, single and one-bedroom apartments',714,1224,'CHF ',
   'https://www.graduateinstitute.ch/housing/apply-room','https://www.graduateinstitute.ch/sites/internet/files/2025-12/StudentPricing_2026-27.pdf'),
  ('seed_gva_iheid_h2','seed_gva_iheid',NULL,'Grand Morillon Student Residence','Geneva Graduate Institute',
   'Rue Michelle-Nicod 8–10, 678 beds, open to students of the Graduate Institute, UNIGE, HES-SO Genève and other Geneva universities. 2026–27 student rates per month: CHF 867–1,122 for rooms in shared flats and studios, more for one-bedroom and family flats.',
   '{ALL}','Rooms in shared flats, studios, apartments',867,1122,'CHF ',
   'https://www.graduateinstitute.ch/housing/apply-room','https://www.graduateinstitute.ch/sites/internet/files/2025-12/StudentPricing_2026-27.pdf'),
  ('seed_gva_hesge_h1','seed_gva_hesge',NULL,'Geloge residences','Fondation Geloge',
   'Foyer Champel (129 rooms in shared flats, CHF 580–745), Foyer Pinchat in Carouge (111 studios with kitchen, CHF 715) and Foyer Dassier (16 rooms, CHF 680–695), per month with charges included (internet extra at Champel). Only for adult HES-SO Genève students; 2026–27 registration closed, reopening January 2027.',
   '{ALL}','Rooms in shared flats, studios',580,745,'CHF ',
   'https://www.geloge.ch/inscriptions/','https://www.geloge.ch/'),
  ('seed_rtm_ruas_h1','seed_rtm_ruas',NULL,'SSH short-stay rooms','SSH (for RUAS)',
   'Erasmus International House and Hatta Building (full year, 1 Aug – 29 Jul) and Robert Baeldestraat (one semester). €650–800 a month. For international students aged 16–27 approved by the RUAS international office; book on the SSH platform. Limited rooms.',
   '{EXCHANGE,BACHELOR}','Furnished rooms',650,800,'€',
   'https://www.sshxl.nl/en/register/short-stay','https://rotterdamuas.com/study-information/practical-information/Student-Housing/ssh-short-stay-accommodations/')
) AS v("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;
