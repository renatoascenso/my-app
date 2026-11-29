-- Data: more universities in Milan (Politecnico di Milano, Università Cattolica, University of Milan)
-- and Rome (Sapienza, Tor Vergata, Roma Tre).
-- Sources checked 2026-11-29 on the schools' and residences' own sites (Polimi prices: its 2026–27 rate sheet,
-- annual rate ÷ 11 months); every housing row carries its source link.
-- Campus coordinates are approximate (from the address) and can be corrected in the admin panel.
-- Skips anything that already exists (same pattern as the Lisbon migration).

INSERT INTO "University" ("id","citySlug","name","shortName","parentUniversity","fields","website","housingPageUrl","offersHousing","housingSummary","published","lastCheckedAt","lastEditedBy","updatedAt") VALUES
('seed_mil_polimi','milan','Politecnico di Milano','Polimi',NULL,ARRAY['ENGINEERING','ARCHITECTURE','ARTS_DESIGN','BUSINESS','COMPUTER_SCIENCE']::"StudyField"[],
 'https://www.polimi.it/en','https://www.residenze.polimi.it/en/full-rate-accomodation/','YES',
 'Polimi runs its own residence halls, open to degree students and to exchange students on its mobility programmes. Full-rate places in the Milan halls cost about €378–€712 a month for 2026–27 (11-month booking, utilities included), plus a €500 deposit. Booking opens online each summer and a place is confirmed by paying the first instalment within 24 hours. Cheaper means-tested places go through a separate yearly call.',
 true,'2026-11-29','initial import',NOW()),
('seed_mil_unicatt','milan','Università Cattolica del Sacro Cuore','Cattolica',NULL,ARRAY['ECONOMICS','BUSINESS','LAW','HUMANITIES','SOCIAL_SCIENCES','MEDICINE']::"StudyField"[],
 'https://www.unicatt.it/','https://international.unicatt.it/ucscinternational-milan-accomodation','LIMITED',
 'Cattolica has limited housing. Degree students can apply for its on-campus colleges and city residences, run by EDUCatt, through a yearly selection. Exchange and study-abroad students are housed in furnished flats through its partner MIL Service, with utilities, wifi and monthly cleaning included; the price depends on the programme.',
 true,'2026-11-29','initial import',NOW()),
('seed_mil_unimi','milan','University of Milan','UniMi',NULL,ARRAY['LAW','ECONOMICS','HUMANITIES','MEDICINE','NATURAL_SCIENCES','SOCIAL_SCIENCES','COMPUTER_SCIENCE']::"StudyField"[],
 'https://www.unimi.it/en','https://www.unimi.it/en/node/12728','LIMITED',
 'The University of Milan (La Statale) keeps some places in its residence halls for exchange students, in shared double rooms, given out first come, first served. Book by 30 June for the first semester or 30 November for the second. It also lists partner residences with student rates, such as Camplus and CX.',
 true,'2026-11-29','initial import',NOW()),
('seed_rom_sapienza','rome','Sapienza University of Rome','Sapienza',NULL,ARRAY['ENGINEERING','ARCHITECTURE','ECONOMICS','LAW','HUMANITIES','MEDICINE','NATURAL_SCIENCES','SOCIAL_SCIENCES','COMPUTER_SCIENCE']::"StudyField"[],
 'https://www.uniroma1.it/en','https://www.uniroma1.it/en/pagina/student-housing','PARTNER',
 'Sapienza has no halls for general use. It runs a housing intermediation service and a register of private residences affiliated with the university, open to its students and to exchange students. Means-tested places in public residences go through DiSCo, the Lazio region''s student agency. Meet the landlord before sending any money.',
 true,'2026-11-29','initial import',NOW()),
('seed_rom_torvergata','rome','University of Rome Tor Vergata','Tor Vergata',NULL,ARRAY['ECONOMICS','BUSINESS','ENGINEERING','LAW','MEDICINE','NATURAL_SCIENCES','HUMANITIES']::"StudyField"[],
 'https://web.uniroma2.it/en','https://web.uniroma2.it/en/contenuto/accomodation','PARTNER',
 'Tor Vergata has no residences of its own. Its Welcome Office helps students find rooms and works with CX Rome, a large private residence near the campus in south-east Rome, and with platforms such as Spotahome and Uniplaces, which give Tor Vergata students discount codes.',
 true,'2026-11-29','initial import',NOW()),
('seed_rom_roma3','rome','Roma Tre University','Roma Tre',NULL,ARRAY['ECONOMICS','BUSINESS','ENGINEERING','LAW','HUMANITIES','ARCHITECTURE','SOCIAL_SCIENCES']::"StudyField"[],
 'https://www.uniroma3.it/en/','https://www.uniroma3.it/en/?p=31381','PARTNER',
 'Roma Tre has no dorms, but its free accommodation service helps international students find single, double or study rooms in Rome. It has student discounts with Sturent, Spotahome and Uniplaces, and points to the RUI Foundation residences near its campuses (applications from mid-April). Housing in Rome is hard to find, so start early.',
 true,'2026-11-29','initial import',NOW())
ON CONFLICT ("citySlug","name") DO NOTHING;

INSERT INTO "Campus" ("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
SELECT v.* FROM (VALUES
  ('seed_mil_polimi_c1','seed_mil_polimi','Leonardo campus','Piazza Leonardo da Vinci 32, 20133 Milano',45.4781,9.2275,true,0,NOW()),
  ('seed_mil_polimi_c2','seed_mil_polimi','Bovisa campus (School of Management)','Via Raffaele Lambruschini 4, 20156 Milano',45.5025,9.1560,false,1,NOW()),
  ('seed_mil_unicatt_c1','seed_mil_unicatt','Milan campus','Largo Agostino Gemelli 1, 20123 Milano',45.4625,9.1765,true,0,NOW()),
  ('seed_mil_unimi_c1','seed_mil_unimi','Central campus (Festa del Perdono)','Via Festa del Perdono 7, 20122 Milano',45.4605,9.1945,true,0,NOW()),
  ('seed_rom_sapienza_c1','seed_rom_sapienza','Città Universitaria','Piazzale Aldo Moro 5, 00185 Roma',41.9030,12.5140,true,0,NOW()),
  ('seed_rom_torvergata_c1','seed_rom_torvergata','Faculty of Economics','Via Columbia 2, 00133 Roma',41.8535,12.6045,true,0,NOW()),
  ('seed_rom_roma3_c1','seed_rom_roma3','Department of Business Studies','Via Silvio D''Amico 77, 00145 Roma',41.8555,12.4790,true,0,NOW())
) AS v("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "UniversityHousing" ("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl","published","lastCheckedAt","lastEditedBy","updatedAt")
SELECT v."id",v."universityId",v."campusId",v."name",v."provider",v."description",v."audiences"::"StudyLevel"[],v."roomTypes",v."priceMin",v."priceMax",v."currency",v."applicationUrl",v."sourceUrl",true,DATE '2026-11-29','initial import',NOW() FROM (VALUES
  ('seed_mil_polimi_h1','seed_mil_polimi',NULL,'Polimi residence halls (full rate)','Politecnico di Milano',
   'Milan halls Leonardo da Vinci, Marie Curie, Albert Einstein, Vilfredo Pareto and Isaac Newton. 2026–27 annual rates (11 months, utilities and shared kitchens included) run from €4,156 for a shared double room to €7,830 for the top single, about €378–€712 a month. €500 deposit; pay in one go or in instalments.',
   '{ALL}','Single and double rooms, mini-apartments',378,712,'€',
   'https://www.residenze.polimi.it/en/','https://www.residenze.polimi.it/en/full-rate-accomodation/'),
  ('seed_mil_unicatt_h1','seed_mil_unicatt',NULL,'MIL Service apartments for exchange students','MIL Service (Cattolica partner)',
   'Furnished flats for exchange and study-abroad students, with utilities, wifi, bed linen and monthly cleaning included. The price depends on the programme or the agreement with your home university.',
   '{EXCHANGE}','Rooms in furnished flats',NULL,NULL,'€',
   NULL,'https://international.unicatt.it/ucscinternational-milan-accomodation'),
  ('seed_mil_unimi_h1','seed_mil_unimi',NULL,'Halls of residence – places for exchange students','University of Milan',
   'Places in shared double rooms in the university''s halls, reserved each year for exchange students and given out first come, first served. Deadlines: 30 June (first semester) and 30 November (second semester).',
   '{EXCHANGE}','Shared double rooms',NULL,NULL,'€',
   NULL,'https://www.unimi.it/en/node/12728'),
  ('seed_rom_sapienza_h1','seed_rom_sapienza',NULL,'Housing service and affiliated residences','Sapienza University of Rome',
   'Housing intermediation service and a register of private residences affiliated with Sapienza, for enrolled and exchange students. Contact: residenzeuniversitarie@uniroma1.it.',
   '{ALL}','Rooms in private flats and residences',NULL,NULL,'€',
   NULL,'https://www.uniroma1.it/en/pagina/student-housing'),
  ('seed_rom_torvergata_h1','seed_rom_torvergata',NULL,'CX Rome','CX (Tor Vergata partner)',
   'Large private student residence (about 1,540 beds) near the Tor Vergata campus, listed by the university''s Welcome Office. Contact: housing@uniroma2.it.',
   '{ALL}','Single rooms and studios',NULL,NULL,'€',
   NULL,'https://web.uniroma2.it/en/contenuto/accomodation'),
  ('seed_rom_roma3_h1','seed_rom_roma3',NULL,'RUI Foundation residences','RUI Foundation',
   'Residences in the EUR district and central Rome (RUI for men; Porta Nevia and Celimontano for women), with rates for foreign students. Apply through the My College platform from mid-April.',
   '{ALL}','Rooms in residential colleges',NULL,NULL,'€',
   NULL,'https://www.uniroma3.it/en/?p=31381')
) AS v("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;
