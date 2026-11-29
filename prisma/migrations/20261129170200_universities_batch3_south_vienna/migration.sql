-- Data: universities in Madrid, Barcelona, Milan, Rome and Vienna.
-- Sources checked 2026-11-29 on the schools' own sites; every housing row carries its source link.
-- Campus coordinates are approximate (from the address) and can be corrected in the admin panel.
-- Skips anything that already exists (same pattern as the Lisbon migration).

INSERT INTO "University" ("id","citySlug","name","shortName","parentUniversity","fields","website","housingPageUrl","offersHousing","housingSummary","published","lastCheckedAt","lastEditedBy","updatedAt") VALUES
('seed_mad_ie','madrid','IE Business School','IE','IE University',ARRAY['BUSINESS','ECONOMICS','LAW']::"StudyField"[],
 'https://www.ie.edu/','https://ie.edu/student-services/living-in-madrid','PARTNER',
 'IE doesn''t run housing in Madrid itself. Its Student Services point you to student residences, which are scarce and fill up fast, and to housing agencies that give IE students a discount. Book early; residences take care of bills and internet for you.',
 true,'2026-11-29','initial import',NOW()),
('seed_mad_icade','madrid','Comillas ICADE','ICADE','Universidad Pontificia Comillas',ARRAY['BUSINESS','ECONOMICS','LAW']::"StudyField"[],
 'https://www.comillas.edu/en/icade/','https://www.comillas.edu/en/student-accommodation/','PARTNER',
 'Comillas points students to colegios mayores (residential colleges that also run cultural and sports programmes) and student residences, many in and around the Ciudad Universitaria. ICADE''s main campus is in Chamberí; Moncloa, Argüelles and Chamberí are the most popular areas for its students.',
 true,'2026-11-29','initial import',NOW()),
('seed_bcn_esade','barcelona','Esade Business School','Esade','Universitat Ramon Llull',ARRAY['BUSINESS','ECONOMICS','LAW']::"StudyField"[],
 'https://www.esade.edu/en','https://www.esade.edu/bachelor/en/degrees/the-esade-experience/accomodation-barcelona','PARTNER',
 'Esade has a list of partner residences in Sant Cugat (including Roberto de Nobili, on the campus itself, with its own bus to the city) and in Barcelona, plus operators such as Xior, Livensa Living and Blau that give Esade students discounts. Many students live in Barcelona and commute to Sant Cugat by train.',
 true,'2026-11-29','initial import',NOW()),
('seed_mil_bocconi','milan','Bocconi University','Bocconi',NULL,ARRAY['BUSINESS','ECONOMICS','LAW']::"StudyField"[],
 'https://www.unibocconi.it/en','https://unibocconi.it/en/current-students/housing/housing-application','YES',
 'Bocconi has many residences of its own, allocated in several application sessions each year, with full and reduced rates. For 2026–27, a bed in a double room with a shared bathroom costs €615 a month at the reduced rate, including utilities, internet, weekly cleaning and a 24-hour concierge. You pay a deposit of two months'' rent when you apply. Rates for 2027–28 are due by the end of January 2027.',
 true,'2026-11-29','initial import',NOW()),
('seed_rom_luiss','rome','Luiss Guido Carli','Luiss',NULL,ARRAY['BUSINESS','ECONOMICS','LAW','SOCIAL_SCIENCES']::"StudyField"[],
 'https://www.luiss.it/en','https://www.luiss.it/en/university/luiss-life/services-and-opportunities/residences-and-accommodations/luiss-residences','YES',
 'Luiss runs six residences near its campuses, booked online in order of request, plus affiliated residences such as Camplus colleges with reduced rates for Luiss students. Its partner estate agency lists private rooms and flats, free for Luiss students, about 20 minutes from campus on average.',
 true,'2026-11-29','initial import',NOW()),
('seed_vie_wu','vienna','WU Vienna University of Economics and Business','WU',NULL,ARRAY['BUSINESS','ECONOMICS','LAW','SOCIAL_SCIENCES']::"StudyField"[],
 'https://www.wu.ac.at/en/','https://www.wu.ac.at/en/programs/incoming-students/exchange-semester/your-semester-at-wu-from-start-to-finish/accommodation/','PARTNER',
 'WU has no residences of its own. Most exchange students book a room through OeAD student housing, from about €330 a month for a room in a shared flat up to around €700 for a studio; the minimum stay is a full semester and the deposit is two months'' rent. WU estimates housing at €450–€900 a month.',
 true,'2026-11-29','initial import',NOW())
ON CONFLICT ("citySlug","name") DO NOTHING;

INSERT INTO "Campus" ("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
SELECT v.* FROM (VALUES
  ('seed_mad_ie_c1','seed_mad_ie','IE Tower','Paseo de la Castellana 259E, 28046 Madrid',40.4800,-3.6866,true,0,NOW()),
  ('seed_mad_ie_c2','seed_mad_ie','María de Molina campus','Calle de María de Molina 31, 28006 Madrid',40.4385,-3.6855,false,1,NOW()),
  ('seed_mad_icade_c1','seed_mad_icade','Alberto Aguilera campus','Calle de Alberto Aguilera 23, 28015 Madrid',40.4300,-3.7140,true,0,NOW()),
  ('seed_bcn_esade_c1','seed_bcn_esade','Sant Cugat campus','Av. de la Torre Blanca 59, 08172 Sant Cugat del Vallès',41.4785,2.0810,true,0,NOW()),
  ('seed_bcn_esade_c2','seed_bcn_esade','Pedralbes campus','Av. de Pedralbes 60–62, 08034 Barcelona',41.3905,2.1135,false,1,NOW()),
  ('seed_mil_bocconi_c1','seed_mil_bocconi','Main campus','Via Roberto Sarfatti 25, 20136 Milano',45.4504,9.1890,true,0,NOW()),
  ('seed_rom_luiss_c1','seed_rom_luiss','Viale Romania campus','Viale Romania 32, 00197 Roma',41.9236,12.4950,true,0,NOW()),
  ('seed_vie_wu_c1','seed_vie_wu','WU campus','Welthandelsplatz 1, 1020 Wien',48.2134,16.4085,true,0,NOW())
) AS v("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "UniversityHousing" ("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl","published","lastCheckedAt","lastEditedBy","updatedAt")
SELECT v."id",v."universityId",v."campusId",v."name",v."provider",v."description",v."audiences"::"StudyLevel"[],v."roomTypes",v."priceMin",v."priceMax",v."currency",v."applicationUrl",v."sourceUrl",true,DATE '2026-11-29','initial import',NOW() FROM (VALUES
  ('seed_mad_ie_h1','seed_mad_ie',NULL,'Student residences and partner agencies','IE Student Services',
   'Student residences in Madrid that IE recommends, plus housing agencies with discounts for IE students. Residences are limited and fill quickly.',
   '{ALL}','Rooms in student residences; private flats',NULL,NULL,'€',
   NULL,'https://ie.edu/student-services/living-in-madrid'),
  ('seed_mad_icade_h1','seed_mad_icade',NULL,'Colegios mayores and residences','Comillas student services',
   'Residential colleges and student residences, many in the Ciudad Universitaria and the north of Madrid. Comillas offers scholarships towards colegio mayor fees.',
   '{ALL}','Rooms in colegios mayores and residences',NULL,NULL,'€',
   NULL,'https://www.comillas.edu/en/student-accommodation/'),
  ('seed_bcn_esade_h1','seed_bcn_esade','seed_bcn_esade_c1','Residencia Universitaria Roberto de Nobili','RESA (Esade partner)',
   'Student residence on the Sant Cugat campus, with its own bus service to and from the campus and good links to central Barcelona.',
   '{ALL}','Rooms in a student residence',NULL,NULL,'€',
   NULL,'https://www.esade.edu/bachelor/en/degrees/the-esade-experience/accomodation-barcelona'),
  ('seed_bcn_esade_h2','seed_bcn_esade',NULL,'Partner residences in Sant Cugat and Barcelona','Unihabit, Xior, Livensa Living, Blau and others',
   'Residences on Esade''s partner list, in Sant Cugat, Cerdanyola and Barcelona; some give Esade students a discount on the booking fee or the monthly rent.',
   '{ALL}','Rooms and studios in student residences',NULL,NULL,'€',
   NULL,'https://www.esade.edu/itemsweb/fu/Grados/Info_residencias_Esade_EN.pdf'),
  ('seed_mil_bocconi_h1','seed_mil_bocconi',NULL,'Bocconi residences – reduced rate for international students','Bocconi University',
   'Bed in a double room with a shared bathroom in a Bocconi residence, 2026–27 reduced rate. Includes utilities, internet, weekly cleaning and linen change, study rooms and a 24-hour concierge. Rent is paid in three instalments.',
   '{BACHELOR,MASTER}','Bed in a double room',615,615,'€',
   'https://unibocconi.it/en/current-students/housing/housing-application','https://www.unibocconi.it/en/current-students/housing/tariffa-media-ridotta-international-students'),
  ('seed_rom_luiss_h1','seed_rom_luiss',NULL,'Luiss Residences','Luiss Guido Carli',
   'Six university residences near the campuses, some with accessible rooms. Rooms are booked online and allocated in order of request.',
   '{ALL}','Single and double rooms',NULL,NULL,'€',
   NULL,'https://www.luiss.it/en/university/luiss-life/services-and-opportunities/residences-and-accommodations/luiss-residences'),
  ('seed_rom_luiss_h2','seed_rom_luiss',NULL,'Camplus College (affiliated)','Camplus',
   'Affiliated residence in the Pietralata area. 2026–27 rates for Luiss students: from €670 a month for a double room and from €900 for a single room in an apartment.',
   '{ALL}','Single and double rooms in apartments',670,900,'€',
   NULL,'https://www.luiss.it/en/university/luiss-life/services-and-opportunities/residences-and-accommodations/affiliated-residences/camplus-college'),
  ('seed_vie_wu_h1','seed_vie_wu',NULL,'OeAD student housing','OeAD housing',
   'Rooms in shared flats and studios in OeAD residences across Vienna, booked on the OeAD housing website. Minimum stay is a full semester; deposit of two months'' rent plus a small monthly booking fee.',
   '{EXCHANGE}','Rooms in shared flats; studios',330,705,'€',
   NULL,'https://www.wu.ac.at/en/programs/incoming-students/exchange-semester/your-semester-at-wu-from-start-to-finish/accommodation/')
) AS v("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;
