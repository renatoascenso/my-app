-- Data: more universities in Istanbul (Boğaziçi, Istanbul Technical University, Sabancı, Özyeğin).
-- Sources checked 2026-11-29 on the schools' own sites; every housing row carries its source link.
-- Prices are left empty: Sabancı quotes fees per semester and Özyeğin per academic year without
-- stating how many months they cover, and İTÜ's fee list doesn't name the period. The published
-- figures are quoted in the descriptions instead.
-- Campus coordinates are approximate (from the address) and can be corrected in the admin panel.
-- Skips anything that already exists (same pattern as the Lisbon migration).

INSERT INTO "University" ("id","citySlug","name","shortName","parentUniversity","fields","website","housingPageUrl","offersHousing","housingSummary","published","lastCheckedAt","lastEditedBy","updatedAt") VALUES
('seed_ist_bogazici','istanbul','Boğaziçi University','Boğaziçi',NULL,ARRAY['ENGINEERING','ECONOMICS','BUSINESS','SOCIAL_SCIENCES','HUMANITIES','NATURAL_SCIENCES','COMPUTER_SCIENCE']::"StudyField"[],
 'https://bogazici.edu.tr/en','https://bogazici.edu.tr/en/pages/dormitories/248','LIMITED',
 'Boğaziçi has seven residence halls on its South, North, Kandilli, Anadolu Hisarı and Kilyos Sarıtepe campuses. Exchange students can apply for the apartment-style Kilyos dormitory, which is far from the main campuses (shuttles run between them), but places depend on availability and the university hasn''t confirmed on-campus housing for incoming students. Most rent privately near the Bebek campus.',
 true,'2026-11-29','initial import',NOW()),
('seed_ist_itu','istanbul','Istanbul Technical University','İTÜ',NULL,ARRAY['ENGINEERING','ARCHITECTURE','COMPUTER_SCIENCE','NATURAL_SCIENCES','BUSINESS','ARTS_DESIGN']::"StudyField"[],
 'https://www.itu.edu.tr/en','https://yurtburs.itu.edu.tr/en/dormitory','LIMITED',
 'İTÜ has dormitories with about 5,300 beds on its Ayazağa (Maslak) and Gümüşsuyu campuses, for its own degree students; fees are set each year by the university. Its Erasmus office doesn''t arrange housing for exchange students, who usually find private dorms or shared flats through the ESN İTÜ group.',
 true,'2026-11-29','initial import',NOW()),
('seed_ist_sabanci','istanbul','Sabancı University','Sabancı',NULL,ARRAY['ENGINEERING','COMPUTER_SCIENCE','BUSINESS','ECONOMICS','SOCIAL_SCIENCES','HUMANITIES','NATURAL_SCIENCES','ARTS_DESIGN']::"StudyField"[],
 'https://www.sabanciuniv.edu/en','https://iro.sabanciuniv.edu/en/iro.sabanciuniv.edu/en/incoming-exchange-students-accommodation','YES',
 'Sabancı''s campus in Tuzla, on the Asian side, has its own dormitories, and on-campus housing is guaranteed for incoming exchange students who apply by the deadline (room type not guaranteed; no singles or studios). For 2026–27 a bed costs ₺114,825–190,475 a semester for undergraduates; international students pay in US dollars ($2,442–4,050.80 a semester). Exchange students don''t pay the deposit.',
 true,'2026-11-29','initial import',NOW()),
('seed_ist_ozyegin','istanbul','Özyeğin University','Özyeğin',NULL,ARRAY['ENGINEERING','BUSINESS','ECONOMICS','LAW','ARCHITECTURE','SOCIAL_SCIENCES','COMPUTER_SCIENCE']::"StudyField"[],
 'https://www.ozyegin.edu.tr/en','https://www.ozyegin.edu.tr/en/dormitories/housing-fees','YES',
 'Özyeğin runs six dormitories on its Çekmeköy campus, on the Asian side. Housing is guaranteed for 2026–27 (room type isn''t), and international students come second in priority. The 2026–27 fee for the autumn and spring semesters together is ₺137,900 (bunk-bed quad) to ₺480,000 (single studio), plus a ₺15,000 security deposit. Apply through SIS in late August.',
 true,'2026-11-29','initial import',NOW())
ON CONFLICT ("citySlug","name") DO NOTHING;

INSERT INTO "Campus" ("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
SELECT v.* FROM (VALUES
  ('seed_ist_bogazici_c1','seed_ist_bogazici','South Campus','Bebek, 34342 Beşiktaş, İstanbul',41.0840,29.0510,true,0,NOW()),
  ('seed_ist_itu_c1','seed_ist_itu','Ayazağa campus','Ayazağa Kampüsü, 34469 Maslak, Sarıyer, İstanbul',41.1055,29.0230,true,0,NOW()),
  ('seed_ist_sabanci_c1','seed_ist_sabanci','Tuzla campus','Üniversite Caddesi 27, 34956 Tuzla, İstanbul',40.8910,29.3790,true,0,NOW()),
  ('seed_ist_ozyegin_c1','seed_ist_ozyegin','Çekmeköy campus','Nişantepe Mah. Orman Sok., 34794 Çekmeköy, İstanbul',41.0300,29.2590,true,0,NOW())
) AS v("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "UniversityHousing" ("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl","published","lastCheckedAt","lastEditedBy","updatedAt")
SELECT v."id",v."universityId",v."campusId",v."name",v."provider",v."description",v."audiences"::"StudyLevel"[],v."roomTypes",v."priceMin"::int,v."priceMax"::int,v."currency",v."applicationUrl",v."sourceUrl",true,DATE '2026-11-29','initial import',NOW() FROM (VALUES
  ('seed_ist_bogazici_h1','seed_ist_bogazici',NULL,'Kilyos Sarıtepe dormitory','Boğaziçi University Dormitories',
   'Apartment-style units with private bathrooms and kitchens on the Kilyos Sarıtepe campus, open to exchange students when places are free; incoming-student advisers email the application details. Not guaranteed.',
   '{EXCHANGE}','Apartment-style rooms',NULL,NULL,'TL ',
   'https://yurtlar.bogazici.edu.tr/','https://bogazici.edu.tr/en/pages/dormitories/248'),
  ('seed_ist_itu_h1','seed_ist_itu',NULL,'İTÜ dormitories','İTÜ Scholarships and Dormitories Coordinatorship',
   'Dormitories on the Ayazağa and Gümüşsuyu campuses (about 5,300 beds), from shared rooms to suites at Gölet. The 2026–27 fee list (valid from 1 November 2026) runs from ₺2,300 to ₺17,800 per person, plus a deposit; it doesn''t say per month or per term.',
   '{BACHELOR,MASTER,PHD}','Single, double, triple and four-bed rooms; suites',NULL,NULL,'TL ',
   NULL,'https://yurtburs.itu.edu.tr/en/dormitory/dormitory-prices'),
  ('seed_ist_sabanci_h1','seed_ist_sabanci','seed_ist_sabanci_c1','Sabancı dormitories','Sabancı University Accommodation Services',
   '2026–27 per-semester fee per person: ₺114,825 (four-bed study room) to ₺190,475 (double) for undergraduates; international students pay $2,442–4,050.80 in US dollars. Exchange students get double, triple or four-bed rooms and are exempt from the deposit. Apply separately on the dormitory application site.',
   '{ALL}','Double, triple and four-bed rooms; singles and studios for graduates',NULL,NULL,'TL ',
   'https://dormapp.sabanciuniv.edu/','https://dorm.sabanciuniv.edu/en/dormitory-fees'),
  ('seed_ist_ozyegin_h1','seed_ist_ozyegin','seed_ist_ozyegin_c1','Özyeğin dormitories','Özyeğin University',
   'Six dormitories on campus, from four-bed rooms to single studios with kitchenettes. 2026–27 fee for autumn and spring together: ₺137,900–480,000, plus a ₺15,000 deposit. Housing guaranteed for 2026–27, room type not.',
   '{ALL}','Four-bed, triple and double rooms; suites and studios',NULL,NULL,'TL ',
   NULL,'https://www.ozyegin.edu.tr/en/dormitories/housing-fees')
) AS v("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;
