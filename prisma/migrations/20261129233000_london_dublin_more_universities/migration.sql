-- Data: more universities in London (Imperial, UCL, King's College London, London Business School)
-- and Dublin (Trinity College Dublin, University College Dublin).
-- Sources checked 2026-11-29 on the schools' own sites (LBS: its student admissions blog);
-- every housing row carries its source link.
-- Prices are stored per month: weekly rents × 52 / 12.
-- Campus coordinates are approximate (from the address) and can be corrected in the admin panel.
-- Skips anything that already exists (same pattern as the Lisbon migration).

INSERT INTO "University" ("id","citySlug","name","shortName","parentUniversity","fields","website","housingPageUrl","offersHousing","housingSummary","published","lastCheckedAt","lastEditedBy","updatedAt") VALUES
('seed_lon_imperial','london','Imperial College London','Imperial',NULL,ARRAY['ENGINEERING','NATURAL_SCIENCES','MEDICINE','COMPUTER_SCIENCE','BUSINESS']::"StudyField"[],
 'https://www.imperial.ac.uk/','https://www.imperial.ac.uk/students/accommodation/prospective/ug/fees/','YES',
 'Imperial runs its own undergraduate halls around South Kensington and White City. For 2026–27, rent is £150–£425 a week per person (about £650–£1,842 a month), with bills, internet, contents insurance and cleaning of shared areas included. Twin rooms are the cheapest option, and 38% of bed spaces are priced at the London Plan affordable rent.',
 true,'2026-11-29','initial import',NOW()),
('seed_lon_ucl','london','University College London','UCL',NULL,ARRAY['HUMANITIES','SOCIAL_SCIENCES','LAW','ECONOMICS','ENGINEERING','NATURAL_SCIENCES','MEDICINE','ARCHITECTURE','COMPUTER_SCIENCE']::"StudyField"[],
 'https://www.ucl.ac.uk/','https://www.ucl.ac.uk/study/accommodation','YES',
 'UCL guarantees a place in halls to full-time first-year undergraduates who apply by the deadline, though not a specific hall or price. Its halls and partner residences cost about £154–£529 a week for 2026–27 (about £667–£2,293 a month), with utilities, wifi and contents insurance included. Twin rooms are the cheapest, and 572 affordable rooms are set aside for students from low-income households.',
 true,'2026-11-29','initial import',NOW()),
('seed_lon_kcl','london','King''s College London','King''s',NULL,ARRAY['LAW','HUMANITIES','SOCIAL_SCIENCES','MEDICINE','NATURAL_SCIENCES','BUSINESS','ECONOMICS','COMPUTER_SCIENCE']::"StudyField"[],
 'https://www.kcl.ac.uk/','https://www.kcl.ac.uk/accommodation/undergraduate','YES',
 'King''s Residences guarantees a room to new first-year undergraduates who make King''s their firm choice and book by the June deadline; one-term study-abroad students aren''t covered. Rooms start at £169–£414 a week depending on the residence, with bills included.',
 true,'2026-11-29','initial import',NOW()),
('seed_lon_lbs','london','London Business School','LBS',NULL,ARRAY['BUSINESS','ECONOMICS']::"StudyField"[],
 'https://www.london.edu/','https://admissionsblog.london.edu/finding-accommodation-in-london-as-an-lbs-student/','NO',
 'LBS has no student residences, so students rent privately. Its students recommend the housing group chat on the Meet LBS platform, University of London Housing Services, and flat-share sites such as SpareRoom. Start looking about two months before term; rooms near the Regent''s Park campus go quickly.',
 true,'2026-11-29','initial import',NOW()),
('seed_dub_tcd','dublin','Trinity College Dublin','Trinity',NULL,ARRAY['HUMANITIES','SOCIAL_SCIENCES','LAW','BUSINESS','ECONOMICS','ENGINEERING','NATURAL_SCIENCES','MEDICINE','COMPUTER_SCIENCE']::"StudyField"[],
 'https://www.tcd.ie/','https://www.tcd.ie/accommodation/visiting-students/','LIMITED',
 'Trinity has its own student accommodation, but it isn''t guaranteed for visiting or exchange students. International exchange students on a semester or full year can apply and are prioritised for placement; Erasmus students aren''t eligible for college accommodation. Late applications go on a waiting list.',
 true,'2026-11-29','initial import',NOW()),
('seed_dub_ucd','dublin','University College Dublin','UCD',NULL,ARRAY['BUSINESS','ECONOMICS','LAW','HUMANITIES','SOCIAL_SCIENCES','ENGINEERING','NATURAL_SCIENCES','MEDICINE','ARCHITECTURE','COMPUTER_SCIENCE']::"StudyField"[],
 'https://www.ucd.ie/','https://www.ucd.ie/residences/feespayments/','YES',
 'UCD has several on-campus residences on its Belfield campus, with en-suite rooms, shared-bathroom rooms and studios. Places for international students are given first come, first served and aren''t guaranteed. Rent is paid monthly on the 1st; 2026–27 prices follow a published price list and may rise with inflation. Smurfit students can choose the Blackrock campus residences instead.',
 true,'2026-11-29','initial import',NOW())
ON CONFLICT ("citySlug","name") DO NOTHING;

INSERT INTO "Campus" ("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
SELECT v.* FROM (VALUES
  ('seed_lon_imperial_c1','seed_lon_imperial','South Kensington campus','Exhibition Road, London SW7 2AZ',51.4988,-0.1749,true,0,NOW()),
  ('seed_lon_ucl_c1','seed_lon_ucl','Bloomsbury campus','Gower Street, London WC1E 6BT',51.5246,-0.1340,true,0,NOW()),
  ('seed_lon_kcl_c1','seed_lon_kcl','Strand campus','Strand, London WC2R 2LS',51.5115,-0.1160,true,0,NOW()),
  ('seed_lon_lbs_c1','seed_lon_lbs','Regent''s Park campus','Sussex Place, Regent''s Park, London NW1 4SA',51.5265,-0.1610,true,0,NOW()),
  ('seed_dub_tcd_c1','seed_dub_tcd','College Green campus','College Green, Dublin 2',53.3438,-6.2546,true,0,NOW()),
  ('seed_dub_ucd_c1','seed_dub_ucd','Belfield campus','Belfield, Dublin 4',53.3065,-6.2210,true,0,NOW())
) AS v("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "UniversityHousing" ("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl","published","lastCheckedAt","lastEditedBy","updatedAt")
SELECT v."id",v."universityId",v."campusId",v."name",v."provider",v."description",v."audiences"::"StudyLevel"[],v."roomTypes",v."priceMin",v."priceMax",v."currency",v."applicationUrl",v."sourceUrl",true,DATE '2026-11-29','initial import',NOW() FROM (VALUES
  ('seed_lon_imperial_h1','seed_lon_imperial',NULL,'Imperial undergraduate halls','Imperial College London',
   'Beit, Eastside, Southside, Wilson House, Kemp Porter and Woodward. 2026–27 weekly rent per person: £150 (standard twin, Wilson House) to £425 (premium en-suite single), shown here per month. Bills, internet and contents insurance included.',
   '{BACHELOR}','Twin rooms, standard and en-suite singles',650,1842,'£',
   NULL,'https://www.imperial.ac.uk/students/accommodation/prospective/ug/fees/'),
  ('seed_lon_ucl_h1','seed_lon_ucl',NULL,'UCL halls and partner residences','UCL Accommodation',
   'UCL halls plus partner residences (urbanest, Unite, University of London intercollegiate halls). 2026–27 weekly rent: £153.86 (single, Ann Stephenson or Max Rayne House) to £529.06 (studio, urbanest St Pancras), shown here per month. Utilities and wifi included; £400 prepayment to secure a room.',
   '{ALL}','Twin rooms, singles, en-suites, studios; some catered',667,2293,'£',
   NULL,'https://www.ucl.ac.uk/study/accommodation/fees-guidance-and-payment/fees-and-contract-dates-2026-27'),
  ('seed_lon_kcl_h1','seed_lon_kcl',NULL,'King''s Residences','King''s College London',
   'Residences across London, from Vega (rooms from £169 a week) and Wolfson House (from £200) to Battersea (from £414), with bills included. Prices shown here per month are the starting prices of the cheapest and most expensive residence.',
   '{ALL}','En-suite rooms, studios, shared flats',732,1794,'£',
   NULL,'https://www.kcl.ac.uk/accommodation/residences'),
  ('seed_dub_tcd_h1','seed_dub_tcd',NULL,'Trinity accommodation for visiting students','Trinity College Dublin',
   'Rooms on campus and in Trinity residences for one-semester or full-year exchange students who aren''t on Erasmus. Not guaranteed; charges are in Trinity''s residential charges list for 2026–27.',
   '{EXCHANGE}','Rooms in campus residences',NULL,NULL,'€',
   NULL,'https://www.tcd.ie/accommodation/visiting-students/'),
  ('seed_dub_ucd_h1','seed_dub_ucd','seed_dub_ucd_c1','UCD Belfield residences','UCD Residences',
   'On-campus residences on the Belfield campus, with en-suite, shared-bathroom and studio rooms; Merville and Belgrove are the cheapest. First come, first served; rent paid monthly.',
   '{ALL}','En-suite rooms, shared-bathroom rooms, studios',NULL,NULL,'€',
   'https://www.ucd.ie/residences/','https://www.ucd.ie/residences/feespayments/')
) AS v("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;
