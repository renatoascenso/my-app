-- Data: more universities in Lyon (IAE Lyon, Lyon 2, Sciences Po Lyon, INSA Lyon) and Berlin (HU, FU, TU, HWR).
-- Sources checked 2026-11-29 on the schools' own sites; every housing row carries its source link.
-- Campus coordinates are approximate (from the address) and can be corrected in the admin panel.
-- Skips anything that already exists (same pattern as the Lisbon migration).

INSERT INTO "University" ("id","citySlug","name","shortName","parentUniversity","fields","website","housingPageUrl","offersHousing","housingSummary","published","lastCheckedAt","lastEditedBy","updatedAt") VALUES
('seed_lyo_iae','lyon','iaelyon School of Management','iaelyon','Université Jean Moulin Lyon 3',ARRAY['BUSINESS','ECONOMICS']::"StudyField"[],
 'https://iae.univ-lyon3.fr/','https://www.univ-lyon3.fr/accommodation','LIMITED',
 'Lyon 3 has no residences of its own. Exchange students get help from the Lyon III International Association to find a room in a CROUS residence, a private residence or with a host family. CROUS rooms are cheap but scarce, and they go first to French grant holders.',
 true,'2026-11-29','initial import',NOW()),
('seed_lyo_lyon2','lyon','Université Lumière Lyon 2','Lyon 2',NULL,ARRAY['ECONOMICS','BUSINESS','SOCIAL_SCIENCES','HUMANITIES','LAW']::"StudyField"[],
 'https://www.univ-lyon2.fr/','https://welcome.univ-lyon2.fr/study/courses/exchange-programs/crous-housing-faq','LIMITED',
 'Lyon 2''s International Relations Department places exchange students in CROUS residences. A typical CROUS room is about 9 m² with a shared kitchen and bathroom, for around €170 a month all inclusive. You need a guarantor; the free Visale scheme covers students aged 18 to 30.',
 true,'2026-11-29','initial import',NOW()),
('seed_lyo_scpo','lyon','Sciences Po Lyon','Sciences Po Lyon',NULL,ARRAY['SOCIAL_SCIENCES','ECONOMICS','LAW']::"StudyField"[],
 'https://www.sciencespo-lyon.fr/','https://en.sciencespo-lyon.fr/?p=92','PARTNER',
 'Sciences Po Lyon has no housing of its own. It holds a very limited number of places in CROUS residences, and enrolled students get an online platform for finding housing, with paperwork help in English, Spanish and Chinese. Most students rent privately.',
 true,'2026-11-29','initial import',NOW()),
('seed_lyo_insa','lyon','INSA Lyon','INSA Lyon',NULL,ARRAY['ENGINEERING','COMPUTER_SCIENCE','NATURAL_SCIENCES']::"StudyField"[],
 'https://www.insa-lyon.fr/en/','https://www.insa-lyon.fr/en/node/166','YES',
 'INSA Lyon has its own residences on the LyonTech–La Doua campus in Villeurbanne. Engineering students come first, then some Master''s and PhD students; a stay is at most 10 months. Exchange students apply on INSA''s housing form. Private student residences nearby start at around €485–€535 a month.',
 true,'2026-11-29','initial import',NOW()),
('seed_ber_hu','berlin','Humboldt-Universität zu Berlin – School of Business and Economics','HU Berlin','Humboldt-Universität zu Berlin',ARRAY['BUSINESS','ECONOMICS']::"StudyField"[],
 'https://www.wiwi.hu-berlin.de/en','https://www.international.hu-berlin.de/en/studierende/welcomecentre/accommodation-1','LIMITED',
 'HU has no dorms of its own, but it holds a limited number of rooms for international programme and exchange students in two Studierendenwerk halls (Allee der Kosmonauten and Studentendorf Adlershof); exchange students apply through HU, not the Studierendenwerk. Degree students apply to the Studierendenwerk themselves. HU suggests budgeting about €600 for a room in a shared flat.',
 true,'2026-11-29','initial import',NOW()),
('seed_ber_fu','berlin','Freie Universität Berlin – School of Business and Economics','FU Berlin','Freie Universität Berlin',ARRAY['BUSINESS','ECONOMICS']::"StudyField"[],
 'https://www.wiwiss.fu-berlin.de/en/','https://www.fu-berlin.de/en/sites/unterbringung/optionen-programmstudenten','LIMITED',
 'FU''s accommodation service places exchange students, first come, first served, in partner housing near the Dahlem campus: the Goerzallee and Halbauer Weg halls, Studentendorf Schlachtensee and private residences such as Neon Wood and THE FIZZ. Rooms cost about €555–€580 a month all inclusive, and you pay the first month before moving in.',
 true,'2026-11-29','initial import',NOW()),
('seed_ber_tu','berlin','Technische Universität Berlin','TU Berlin',NULL,ARRAY['ENGINEERING','COMPUTER_SCIENCE','NATURAL_SCIENCES','ARCHITECTURE','ECONOMICS']::"StudyField"[],
 'https://www.tu.berlin/en/','https://www.auslandsamt.tu-berlin.de/international_office/information_for_exchange_students/housing/parameter/en/?type=1','LIMITED',
 'TU Berlin''s International Office has only a very limited number of dorm rooms for exchange students. Everyone else applies to the Studierendenwerk Berlin or searches the private market, where affordable long-term rooms are hard to find; short stays are easier.',
 true,'2026-11-29','initial import',NOW()),
('seed_ber_hwr','berlin','Berlin School of Economics and Law','HWR Berlin',NULL,ARRAY['BUSINESS','ECONOMICS','LAW']::"StudyField"[],
 'https://www.hwr-berlin.de/en/','https://hwr-berlin.de/fileadmin/portal/Dokumente/Studium/Internationales/Accommodation_in_Berlin.pdf','NO',
 'HWR has no housing of its own. It points students to the Studierendenwerk Berlin halls and to shared-flat sites such as WG-Gesucht and HousingAnywhere. Private landlords usually ask for a deposit of two to three months'' rent.',
 true,'2026-11-29','initial import',NOW())
ON CONFLICT ("citySlug","name") DO NOTHING;

INSERT INTO "Campus" ("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
SELECT v.* FROM (VALUES
  ('seed_lyo_iae_c1','seed_lyo_iae','Manufacture des Tabacs campus','6 cours Albert Thomas, 69008 Lyon',45.7505,4.8700,true,0,NOW()),
  ('seed_lyo_lyon2_c1','seed_lyo_lyon2','Berges du Rhône campus','18 quai Claude Bernard, 69007 Lyon',45.7505,4.8375,true,0,NOW()),
  ('seed_lyo_lyon2_c2','seed_lyo_lyon2','Porte des Alpes campus','5 avenue Pierre Mendès-France, 69500 Bron',45.7220,4.9190,false,1,NOW()),
  ('seed_lyo_scpo_c1','seed_lyo_scpo','Campus','14 avenue Berthelot, 69007 Lyon',45.7477,4.8390,true,0,NOW()),
  ('seed_lyo_insa_c1','seed_lyo_insa','LyonTech–La Doua campus','20 avenue Albert Einstein, 69100 Villeurbanne',45.7830,4.8780,true,0,NOW()),
  ('seed_ber_hu_c1','seed_ber_hu','Spandauer Straße','Spandauer Straße 1, 10178 Berlin',52.5205,13.4025,true,0,NOW()),
  ('seed_ber_fu_c1','seed_ber_fu','Dahlem campus','Garystraße 21, 14195 Berlin',52.4520,13.2900,true,0,NOW()),
  ('seed_ber_tu_c1','seed_ber_tu','Charlottenburg campus','Straße des 17. Juni 135, 10623 Berlin',52.5125,13.3269,true,0,NOW()),
  ('seed_ber_hwr_c1','seed_ber_hwr','Schöneberg campus','Badensche Straße 52, 10825 Berlin',52.4850,13.3370,true,0,NOW())
) AS v("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "UniversityHousing" ("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl","published","lastCheckedAt","lastEditedBy","updatedAt")
SELECT v."id",v."universityId",v."campusId",v."name",v."provider",v."description",v."audiences"::"StudyLevel"[],v."roomTypes",v."priceMin",v."priceMax",v."currency",v."applicationUrl",v."sourceUrl",true,DATE '2026-11-29','initial import',NOW() FROM (VALUES
  ('seed_lyo_iae_h1','seed_lyo_iae',NULL,'CROUS and private residences','Lyon III International Association',
   'Help for exchange students finding a room in a CROUS residence, a private student residence or with a host family.',
   '{EXCHANGE}','Rooms in residences; host families',NULL,NULL,'€',
   NULL,'https://www.univ-lyon3.fr/accommodation'),
  ('seed_lyo_lyon2_h1','seed_lyo_lyon2',NULL,'CROUS residences for exchange students','CROUS Lyon, through Lyon 2''s International Relations Department',
   'Small furnished rooms (typically 9 m²) with a shared kitchen and bathroom, about €170 a month all inclusive. A guarantor is required; Visale is free for 18- to 30-year-olds.',
   '{EXCHANGE}','Furnished rooms, shared facilities',NULL,NULL,'€',
   NULL,'https://welcome.univ-lyon2.fr/study/courses/exchange-programs/crous-housing-faq'),
  ('seed_lyo_scpo_h1','seed_lyo_scpo',NULL,'CROUS places and housing platform','Sciences Po Lyon with CROUS Lyon',
   'A very limited number of CROUS residence places, plus an online housing platform for enrolled students.',
   '{ALL}','Rooms in CROUS residences; private listings',NULL,NULL,'€',
   NULL,'https://en.sciencespo-lyon.fr/?p=92'),
  ('seed_lyo_insa_h1','seed_lyo_insa','seed_lyo_insa_c1','INSA Lyon residences','INSA Lyon',
   'On-campus residences for INSA students, with priority for engineering students and some Master''s and PhD students. Stays are limited to 10 months; exchange students use INSA''s housing application.',
   '{ALL}','Rooms and studios',NULL,NULL,'€',
   NULL,'https://www.insa-lyon.fr/sites/www.insa-lyon.fr/files/housing_application_for_exchange_students_2025-2026.pdf'),
  ('seed_ber_hu_h1','seed_ber_hu',NULL,'Rooms in Studierendenwerk halls','Studierendenwerk Berlin, through HU',
   'Furnished rooms reserved for HU exchange and programme students at Allee der Kosmonauten and Studentendorf Adlershof, for example a single room in a flat shared with up to three people.',
   '{EXCHANGE}','Single rooms in shared flats',NULL,NULL,'€',
   NULL,'https://www.international.hu-berlin.de/en/studierende/welcomecentre/accommodation-1'),
  ('seed_ber_fu_h1','seed_ber_fu',NULL,'FU accommodation service for exchange students','Freie Universität Berlin with partner housing',
   'Furnished rooms and studios near Dahlem, all inclusive (Wi-Fi, utilities, furniture). Example: Studentendorf Schlachtensee Category A at €555.13 a month with a €1,175 deposit; rent rises 2.5% every March.',
   '{EXCHANGE}','Single rooms, studios and apartments',555,577,'€',
   NULL,'https://www.fu-berlin.de/en/sites/unterbringung/optionen-programmstudenten'),
  ('seed_ber_tu_h1','seed_ber_tu',NULL,'Dorm rooms for exchange students','TU Berlin International Office',
   'A very limited number of dorm rooms for incoming exchange students.',
   '{EXCHANGE}','Dorm rooms',NULL,NULL,'€',
   NULL,'https://www.auslandsamt.tu-berlin.de/international_office/information_for_exchange_students/housing/parameter/en/?type=1'),
  ('seed_ber_hwr_h1','seed_ber_hwr',NULL,'Studierendenwerk halls and private rooms','Studierendenwerk Berlin and private landlords',
   'HWR points to the Studierendenwerk Berlin halls and to shared-flat platforms. Expect a deposit of two to three months'' rent on the private market.',
   '{ALL}','Rooms in halls and shared flats',NULL,NULL,'€',
   'https://www.stw.berlin/en/','https://hwr-berlin.de/fileadmin/portal/Dokumente/Studium/Internationales/Accommodation_in_Berlin.pdf')
) AS v("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;
