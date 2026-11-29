-- Data: more universities in Brussels (VUB, UCLouvain Saint-Louis Bruxelles, ICHEC)
-- and Zurich (Zurich University of the Arts, ZHAW).
-- Sources checked 2026-11-29 on the schools' own sites and guides; every housing row carries its source link.
-- Campus coordinates are approximate (from the address) and can be corrected in the admin panel.
-- Skips anything that already exists (same pattern as the Lisbon migration).

INSERT INTO "University" ("id","citySlug","name","shortName","parentUniversity","fields","website","housingPageUrl","offersHousing","housingSummary","published","lastCheckedAt","lastEditedBy","updatedAt") VALUES
('seed_bru_vub','brussels','Vrije Universiteit Brussel','VUB',NULL,ARRAY['ECONOMICS','BUSINESS','LAW','SOCIAL_SCIENCES','HUMANITIES','ENGINEERING','NATURAL_SCIENCES','MEDICINE','COMPUTER_SCIENCE']::"StudyField"[],
 'https://www.vub.be/en','https://www.vub.be/en/studying-vub/practical-info-for-students/student-housing/practical-housing-information','YES',
 'VUB has about 1,540 student rooms on and around its Etterbeek and Jette campuses, for full-time degree students. For 2026–27 a standard room costs €449.30 a month with internet, energy and insurance included, plus a €500 deposit, on a full-year contract. Demand is far higher than supply, so apply early: applications for 2027–28 are open until 1 May 2027. Partner residences such as U-Residence and Brik cost more.',
 true,'2026-11-29','initial import',NOW()),
('seed_bru_uclouvain','brussels','UCLouvain Saint-Louis Bruxelles','UCLouvain SLB','UCLouvain',ARRAY['ECONOMICS','BUSINESS','LAW','SOCIAL_SCIENCES','HUMANITIES']::"StudyField"[],
 'https://uclouvain.be/fr/sites/saint-louis-bruxelles','https://uclouvain.be/fr/sites/saint-louis-bruxelles/le-logement-sur-le-campus','YES',
 'UCLouvain''s Saint-Louis campus has its own residence, Résidence Ommegang, next to the lecture halls and run with Xior. Rooms cost €575–€831 a month for 2026–27, with €150 of charges (energy, internet, cleaning) included, and exchange students can rent for 5 or 10 months. Applications open in March and places go first come, first served.',
 true,'2026-11-29','initial import',NOW()),
('seed_bru_ichec','brussels','ICHEC Brussels Management School','ICHEC',NULL,ARRAY['BUSINESS','ECONOMICS']::"StudyField"[],
 'https://www.ichec.be/en','https://www.ichec.be/sites/default/files/uploads/Practical%20guide%202025-2026.pdf','NO',
 'ICHEC has no student residence. Most students rent a furnished room in a shared student house ("kot") or flat. ICHEC''s guide puts rent at about €400–€500 a month in Etterbeek, Ixelles and central Brussels, and €500–€600 in the quieter residential areas near the school. Exchange students get an invitation to a housing Facebook group around mid-May.',
 true,'2026-11-29','initial import',NOW()),
('seed_zrh_zhdk','zurich','Zurich University of the Arts','ZHdK',NULL,ARRAY['ARTS_DESIGN','HUMANITIES']::"StudyField"[],
 'https://www.zhdk.ch/en','https://www.zhdk.ch/file/live/f2/f2689dd8129aaaa4fd33f4e24099a2372a95bf20/zhdk_factsheet_incoming_student_mobility_fs27.pdf','NO',
 'ZHdK doesn''t provide housing, so students find their own; its mobility office sends exchange students current room offers by email. ZHdK students can rent rooms from WOKO, Zurich''s student housing cooperative. ZHdK estimates CHF 500–1,000 a month for a room in a shared flat and CHF 2,000–3,000 a month in total living costs.',
 true,'2026-11-29','initial import',NOW()),
('seed_zrh_zhaw','zurich','ZHAW Zurich University of Applied Sciences','ZHAW',NULL,ARRAY['BUSINESS','ENGINEERING','SOCIAL_SCIENCES','HUMANITIES','ARCHITECTURE','NATURAL_SCIENCES','LAW']::"StudyField"[],
 'https://www.zhaw.ch/en','https://www.zhaw.ch/en/study/before-your-studies/student-accommodation','LIMITED',
 'ZHAW''s Registrar''s Office has a small number of furnished rooms for incoming students in Winterthur and Wädenswil, rented for six or twelve months, and can arrange WOKO rooms, first come, first served. Most of ZHAW is in Winterthur; its social work and applied psychology schools are at the Toni-Areal in Zurich.',
 true,'2026-11-29','initial import',NOW())
ON CONFLICT ("citySlug","name") DO NOTHING;

INSERT INTO "Campus" ("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
SELECT v.* FROM (VALUES
  ('seed_bru_vub_c1','seed_bru_vub','Etterbeek campus','Pleinlaan 2, 1050 Elsene',50.8225,4.3955,true,0,NOW()),
  ('seed_bru_uclouvain_c1','seed_bru_uclouvain','Saint-Louis campus','Boulevard du Jardin Botanique 43, 1000 Bruxelles',50.8545,4.3605,true,0,NOW()),
  ('seed_bru_ichec_c1','seed_bru_ichec','Montgomery campus','Boulevard Brand Whitlock 2, 1150 Woluwe-Saint-Pierre',50.8390,4.4030,true,0,NOW()),
  ('seed_zrh_zhdk_c1','seed_zrh_zhdk','Toni-Areal','Pfingstweidstrasse 96, 8005 Zürich',47.3904,8.5115,true,0,NOW()),
  ('seed_zrh_zhaw_c1','seed_zrh_zhaw','Zurich campus (Toni-Areal)','Pfingstweidstrasse 96, 8005 Zürich',47.3898,8.5128,true,0,NOW())
) AS v("id","universityId","name","address","lat","lng","isMain","sortOrder","updatedAt")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "UniversityHousing" ("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl","published","lastCheckedAt","lastEditedBy","updatedAt")
SELECT v."id",v."universityId",v."campusId",v."name",v."provider",v."description",v."audiences"::"StudyLevel"[],v."roomTypes",v."priceMin",v."priceMax",v."currency",v."applicationUrl",v."sourceUrl",true,DATE '2026-11-29','initial import',NOW() FROM (VALUES
  ('seed_bru_vub_h1','seed_bru_vub',NULL,'VUB student housing','Vrije Universiteit Brussel',
   '2026–27 rates: €449.30 a month for a standard room, €561.60 for a single studio (medical need only) and €674 for a two-person flat, with internet, energy, fire insurance and repairs included. €500 deposit; contract for the full academic year (14 Sep 2026 – 6 Sep 2027).',
   '{BACHELOR,MASTER}','Standard rooms, studios, two-person flats',449,674,'€',
   NULL,'https://www.vub.be/en/studying-vub/practical-info-for-students/student-housing/practical-housing-information'),
  ('seed_bru_uclouvain_h1','seed_bru_uclouvain','seed_bru_uclouvain_c1','Résidence Ommegang','UCLouvain with Xior Student Housing',
   'On-campus residence at rue de l''Ommegang 2: standard rooms, premium rooms with private bathroom, and studios. €575–€831 a month for 2026–27, including €150 of charges. Deposit of one month''s rent plus 2–4%; mattresses not supplied (rental €50). 12-month leases, or 5 or 10 months for exchange students.',
   '{ALL}','Standard and premium rooms, studios',575,831,'€',
   NULL,'https://uclouvain.be/fr/sites/saint-louis-bruxelles/le-logement-sur-le-campus'),
  ('seed_zrh_zhaw_h1','seed_zrh_zhaw',NULL,'Rooms for incoming students','ZHAW Registrar''s Office',
   'Furnished rooms at Gärtnerstrasse 4 (Winterthur) and Meierhofstrasse 1/3 (Wädenswil) for six or twelve months, plus WOKO rooms arranged through the Registrar''s Office. Limited places, first come, first served; registration is binding.',
   '{EXCHANGE}','Furnished rooms',NULL,NULL,'CHF ',
   NULL,'https://www.zhaw.ch/en/study/before-your-studies/student-accommodation')
) AS v("id","universityId","campusId","name","provider","description","audiences","roomTypes","priceMin","priceMax","currency","applicationUrl","sourceUrl")
WHERE EXISTS (SELECT 1 FROM "University" u WHERE u."id" = v."universityId")
ON CONFLICT ("id") DO NOTHING;
