import type { Listing } from "./listings";

// 69 neighbourhoods of Tel Aviv-Yafo, from Ramat Aviv and the north-east down to Jaffa.
// Boundaries: OpenStreetMap (ODbL), whose Tel Aviv neighbourhood shapes come from the municipality's
// own neighbourhood layer; credited in TelAvivExplorer. Tel Aviv University (home of the Coller School
// of Management) is on the Ramat Aviv campus, north of the Yarkon. Commute times refer to that campus;
// rents are estimated monthly ranges for a room in a shared flat (₪); scores are editorial judgments.

export type TelAvivNeighborhood = {
  slug: string;
  name: string;
  badge: string;
  lat: number;
  lng: number;
  description: string;
  rent: string;
  safety: number;
  transport: number;
  nightlife: number;
  studentFit: number;
  commute: string;
  bestFor: string;
  caution: string;
  landmarks: string[];
};

type Area = "Ramat Aviv & north-west" | "North-east" | "Old & New North" | "City centre" | "East" | "South" | "Jaffa";
type Entry = {
  slug: string; name: string; area: Area; at: [number, number]; description: string; commute: string;
  rent?: string; safety?: number; transport?: number; nightlife?: number; studentFit?: number;
  bestFor?: string; caution?: string; landmarks?: string[];
};
const defaults: Record<Area, Omit<TelAvivNeighborhood, "slug" | "name" | "badge" | "lat" | "lng" | "description" | "commute" | "landmarks">> = {
  "Ramat Aviv & north-west": { rent: "₪3,200–4,300/mo", safety: 8.6, transport: 6.6, nightlife: 4.0, studentFit: 7.6, bestFor: "Living close to Tel Aviv University", caution: "Quieter and more family-oriented than the centre" },
  "North-east": { rent: "₪2,900–3,900/mo", safety: 8.4, transport: 6.0, nightlife: 3.0, studentFit: 6.2, bestFor: "Quiet streets a short bus ride from campus", caution: "Few bars and cafés; mostly residential" },
  "Old & New North": { rent: "₪3,800–5,000/mo", safety: 8.4, transport: 8.2, nightlife: 7.4, studentFit: 7.8, bestFor: "City life with a manageable trip to campus", caution: "High rents and strong competition for rooms" },
  "City centre": { rent: "₪3,900–5,300/mo", safety: 8.0, transport: 8.8, nightlife: 9.0, studentFit: 7.6, bestFor: "Bars, cafés and the beach on your doorstep", caution: "The most expensive rooms in the city, often in old buildings" },
  East: { rent: "₪2,700–3,600/mo", safety: 7.4, transport: 6.8, nightlife: 4.4, studentFit: 5.6, bestFor: "Lower rents within the city", caution: "A long trip to Ramat Aviv" },
  South: { rent: "₪2,800–3,900/mo", safety: 6.8, transport: 7.6, nightlife: 6.6, studentFit: 6.0, bestFor: "Cheaper rooms close to the centre", caution: "A long trip to Ramat Aviv; check the street at night" },
  Jaffa: { rent: "₪2,800–4,000/mo", safety: 7.2, transport: 6.6, nightlife: 6.4, studentFit: 6.0, bestFor: "Character and sea views at lower prices", caution: "The furthest part of the city from Tel Aviv University" },
};
const s = ({ area, at, landmarks = [], ...e }: Entry): TelAvivNeighborhood => ({
  ...defaults[area],
  ...e,
  landmarks,
  badge: area,
  lat: at[0],
  lng: at[1],
});

export const telAvivNeighborhoods: TelAvivNeighborhood[] = [
  // ── Ramat Aviv & north-west ──
  s({ slug: "tel-aviv-university", name: "Tel Aviv University", area: "Ramat Aviv & north-west", at: [32.1091, 34.8051],
    description: "The Tel Aviv University campus itself, with the Coller School of Management, the Einstein dorms next to campus and museums such as ANU. Few private flats; students live in the surrounding Ramat Aviv neighbourhoods.",
    rent: "₪3,300–4,400/mo", safety: 9.0, transport: 7.4, nightlife: 3.4, studentFit: 9.2,
    commute: "On campus", bestFor: "University dorms", caution: "Almost no private rentals inside the campus",
    landmarks: ["Coller School of Management", "Einstein dormitories", "ANU – Museum of the Jewish People", "Tel Aviv University railway station"] }),
  s({ slug: "ramat-aviv", name: "Ramat Aviv", area: "Ramat Aviv & north-west", at: [32.1082, 34.7966],
    description: "Green residential neighbourhood right next to the campus, with low-rise blocks, Ramat Aviv Mall and many students in shared flats.",
    rent: "₪3,300–4,400/mo", studentFit: 9.0, transport: 7.0, nightlife: 4.4,
    commute: "5–15 min on foot", bestFor: "Walking to class",
    landmarks: ["Ramat Aviv Mall", "Einstein Street"] }),
  s({ slug: "ramat-aviv-gimel", name: "Ramat Aviv Gimel", area: "Ramat Aviv & north-west", at: [32.1263, 34.8026],
    description: "Leafy neighbourhood of apartment blocks north of the campus, popular with families and students.",
    studentFit: 8.0, commute: "10–20 min on foot or by bus", landmarks: ["Mishmar HaYarden Park"] }),
  s({ slug: "afeka", name: "Afeka", area: "Ramat Aviv & north-west", at: [32.1209, 34.8063],
    description: "Quiet neighbourhood of houses and small blocks just north of the campus; the Broshim dorms are close by.",
    studentFit: 8.2, commute: "10–15 min on foot", landmarks: ["Broshim dormitories"] }),
  s({ slug: "neve-avivim", name: "Neve Avivim", area: "Ramat Aviv & north-west", at: [32.1176, 34.7975],
    description: "Residential neighbourhood west of the campus, between Ramat Aviv and the newer towers by the sea.",
    studentFit: 8.0, commute: "10–20 min on foot", landmarks: [] }),
  s({ slug: "nofei-yam", name: "Nofei Yam & Ramat Aviv HaHadasha", area: "Ramat Aviv & north-west", at: [32.1177, 34.7895],
    description: "Newer high-rise neighbourhood near the coast, west of Ramat Aviv.",
    rent: "₪3,600–4,800/mo", studentFit: 6.8, commute: "15–25 min on foot or by bus",
    caution: "Mostly larger, pricier flats" }),
  s({ slug: "lamed", name: "Lamed (Ramat Aviv)", area: "Ramat Aviv & north-west", at: [32.1072, 34.7875],
    description: "Residential neighbourhood south-west of the campus, near the Yarkon estuary and the beach.",
    studentFit: 7.6, commute: "15–20 min on foot or by bus", landmarks: ["Reading power station", "Tel Aviv Port (nearby)"] }),
  s({ slug: "kochav-hatsafon", name: "Kochav HaTsafon", area: "Ramat Aviv & north-west", at: [32.1008, 34.7877],
    description: "Small upscale neighbourhood of towers on the north bank of the Yarkon.",
    rent: "₪3,800–5,000/mo", studentFit: 6.2, commute: "15–25 min by bus or bike", caution: "Expensive towers; few student shares" }),
  s({ slug: "sde-dov", name: "Sde Dov area", area: "Ramat Aviv & north-west", at: [32.1127, 34.7819],
    description: "Site of the former Sde Dov airport by the sea, being redeveloped into a new neighbourhood.",
    rent: "₪3,800–5,000/mo", studentFit: 4.0, commute: "15–25 min by bus",
    caution: "Largely a construction zone; very few homes yet" }),
  s({ slug: "tzukei-aviv", name: "Tzukei Aviv", area: "Ramat Aviv & north-west", at: [32.131, 34.7912],
    description: "Newer neighbourhood of towers and parkland on the cliffs in the far north-west of the city.",
    rent: "₪3,800–5,000/mo", studentFit: 5.6, transport: 5.2, commute: "15–25 min by bus",
    caution: "Car-oriented and pricey" }),
  s({ slug: "glilot", name: "Glilot", area: "Ramat Aviv & north-west", at: [32.1401, 34.7952],
    description: "Northern edge of the city by the Glilot interchange, with offices, a cinema complex and few homes.",
    rent: "₪3,500–4,500/mo", studentFit: 3.4, transport: 5.0, commute: "15–25 min by bus",
    caution: "Mostly offices and roads" }),
  s({ slug: "tel-baruch", name: "Tel Baruch", area: "Ramat Aviv & north-west", at: [32.1184, 34.8144],
    description: "Residential neighbourhood of villas and newer blocks north-east of the campus.",
    rent: "₪3,300–4,500/mo", studentFit: 7.0, commute: "10–20 min on foot or by bus" }),
  s({ slug: "tel-baruch-north", name: "Tel Baruch North", area: "Ramat Aviv & north-west", at: [32.123, 34.8177],
    description: "Newer northern extension of Tel Baruch, with modern apartment buildings.",
    rent: "₪3,500–4,600/mo", studentFit: 6.4, commute: "15–20 min by bus" }),
  s({ slug: "maoz-aviv", name: "Ma'oz Aviv", area: "Ramat Aviv & north-west", at: [32.1102, 34.8139],
    description: "Small neighbourhood of blocks just east of the campus.",
    studentFit: 8.0, commute: "10–15 min on foot" }),

  // ── North-east ──
  s({ slug: "neot-afeka-a", name: "Neot Afeka A", area: "North-east", at: [32.1152, 34.8213],
    description: "Residential neighbourhood east of the campus, across Namir Road.",
    studentFit: 7.0, commute: "15–20 min on foot or by bus" }),
  s({ slug: "neot-afeka-b", name: "Neot Afeka B", area: "North-east", at: [32.1194, 34.8222],
    description: "Quiet residential area north of Neot Afeka A.", studentFit: 6.8, commute: "15–20 min by bus" }),
  s({ slug: "hadar-yosef", name: "Hadar Yosef", area: "North-east", at: [32.1097, 34.8212],
    description: "Residential neighbourhood next to the National Sports Center, a short bus ride from campus.",
    studentFit: 6.8, commute: "15–20 min by bus" }),
  s({ slug: "merkaz-hayeridim", name: "Expo Tel Aviv area", area: "North-east", at: [32.1074, 34.8105],
    description: "Area around the Expo Tel Aviv fairgrounds and Rokach Boulevard, south of the campus.",
    studentFit: 3.6, commute: "10–15 min on foot", caution: "Hardly any homes; mainly the fairgrounds",
    landmarks: ["Expo Tel Aviv", "Yarkon Park"] }),
  s({ slug: "neve-dan", name: "Neve Dan", area: "North-east", at: [32.1108, 34.8287],
    description: "Small residential neighbourhood east of Hadar Yosef.", commute: "15–25 min by bus" }),
  s({ slug: "revivim", name: "Revivim", area: "North-east", at: [32.1171, 34.8297],
    description: "Small residential neighbourhood in the north-east.", commute: "20–25 min by bus" }),
  s({ slug: "kiryat-shaul", name: "Kiryat Shaul", area: "North-east", at: [32.1273, 34.8243],
    description: "Low-rise residential neighbourhood in the north-east, next to the Kiryat Shaul cemetery.",
    commute: "15–25 min by bus" }),
  s({ slug: "hamashtela", name: "HaMashtela", area: "North-east", at: [32.1266, 34.8318],
    description: "Quiet residential neighbourhood of houses and small blocks in the north-east.", commute: "20–25 min by bus" }),
  s({ slug: "ganei-tzahala", name: "Ganei Tzahala & Ramot Tzahala", area: "North-east", at: [32.1223, 34.8282],
    description: "Leafy, well-off residential area next to Tzahala.", rent: "₪3,200–4,300/mo", commute: "20–25 min by bus",
    caution: "Mostly houses; few rooms for rent" }),
  s({ slug: "tzahala", name: "Tzahala", area: "North-east", at: [32.1222, 34.8363],
    description: "Affluent neighbourhood of villas in the north-east.", rent: "₪3,400–4,600/mo", studentFit: 5.0,
    commute: "20–30 min by bus", caution: "Mostly villas; few rooms for rent" }),
  s({ slug: "neve-sharett", name: "Neve Sharett", area: "North-east", at: [32.1191, 34.8407],
    description: "Residential neighbourhood of older housing blocks on the north-eastern edge of the city.",
    rent: "₪2,700–3,600/mo", studentFit: 6.0, commute: "20–30 min by bus", bestFor: "Lower rents in the north" }),
  s({ slug: "ramat-hahayal", name: "Ramat HaHayal", area: "North-east", at: [32.1128, 34.836],
    description: "High-tech business park and residential area in the north-east, with offices, restaurants and some housing.",
    studentFit: 5.4, nightlife: 4.6, commute: "20–30 min by bus", caution: "Busy with office traffic on weekdays" }),

  // ── Old & New North ──
  s({ slug: "tel-aviv-port", name: "Tel Aviv Port (Namal)", area: "Old & New North", at: [32.0987, 34.7755],
    description: "The old port, now a seafront promenade with restaurants, bars and markets.",
    rent: "₪4,200–5,500/mo", studentFit: 5.6, nightlife: 8.6, commute: "15–25 min by bus or bike",
    caution: "Few homes; mostly leisure and commercial", landmarks: ["Tel Aviv Port", "Namal promenade"] }),
  s({ slug: "old-north-north", name: "Old North (northern part)", area: "Old & New North", at: [32.0895, 34.7761],
    description: "Leafy Bauhaus-era streets near the beach and Yarkon Park, around Dizengoff and Ben Yehuda's northern end.",
    commute: "20–30 min by bus or bike", landmarks: ["Hilton Beach", "Yarkon Park", "Kikar Hamedina (nearby)"] }),
  s({ slug: "old-north-south", name: "Old North (southern part)", area: "Old & New North", at: [32.0783, 34.7744],
    description: "Lively area around Dizengoff Square and Gordon Beach, full of cafés, shops and older apartment buildings.",
    nightlife: 8.2, commute: "25–35 min by bus or bike", landmarks: ["Dizengoff Square", "Gordon Beach"] }),
  s({ slug: "new-north-north", name: "New North (northern part)", area: "Old & New North", at: [32.0944, 34.789],
    description: "Residential streets north of Kikar Hamedina, close to Yarkon Park and the bridges to Ramat Aviv.",
    studentFit: 8.0, commute: "15–25 min by bus or bike", landmarks: ["Yarkon Park"] }),
  s({ slug: "kikar-hamedina", name: "Kikar Hamedina", area: "Old & New North", at: [32.0869, 34.7888],
    description: "Upscale area around Kikar Hamedina square and its luxury shops.",
    rent: "₪4,200–5,500/mo", studentFit: 6.8, commute: "20–30 min by bus or bike", landmarks: ["Kikar Hamedina"] }),
  s({ slug: "new-north-south", name: "New North (southern part)", area: "Old & New North", at: [32.0804, 34.7877],
    description: "Residential streets around Ibn Gabirol and Rabin Square, with good bus links north to campus.",
    commute: "20–30 min by bus or bike", landmarks: ["Rabin Square", "Tel Aviv City Hall"] }),
  s({ slug: "bavli", name: "Bavli", area: "Old & New North", at: [32.0951, 34.7987],
    description: "Quiet neighbourhood of blocks and towers by Yarkon Park and the Ayalon, a short ride from campus.",
    studentFit: 7.8, transport: 7.6, nightlife: 4.6, commute: "15–20 min by bus or bike", landmarks: ["Yarkon Park"] }),
  s({ slug: "tzamarot-ayalon", name: "Tzamarot Ayalon", area: "Old & New North", at: [32.0852, 34.7973],
    description: "Small neighbourhood of residential towers by the Ayalon highway.",
    rent: "₪4,000–5,200/mo", studentFit: 6.4, nightlife: 4.4, commute: "15–25 min by bus or train",
    caution: "Towers with high rents" }),

  // ── City centre ──
  s({ slug: "lev-tel-aviv", name: "Lev Tel Aviv (city centre)", area: "City centre", at: [32.0701, 34.7758],
    description: "The heart of the White City, with Rothschild Boulevard, Sheinkin Street and Bauhaus buildings; the light rail's Red Line runs along its edge.",
    commute: "30–40 min by bus or train", landmarks: ["Rothschild Boulevard", "Sheinkin Street", "Habima Square", "Carmel Market"] }),
  s({ slug: "kerem-hateimanim", name: "Kerem HaTeimanim", area: "City centre", at: [32.0703, 34.7666],
    description: "Historic Yemenite Quarter of narrow lanes next to the Carmel Market and the beach.",
    commute: "30–40 min by bus", caution: "Small, old flats; noisy around the market", landmarks: ["Carmel Market"] }),
  s({ slug: "neve-tzedek", name: "Neve Tzedek", area: "City centre", at: [32.0633, 34.7641],
    description: "Tel Aviv's oldest neighbourhood outside Jaffa, with restored houses, boutiques and the Suzanne Dellal Centre.",
    rent: "₪4,300–5,800/mo", studentFit: 6.4, commute: "35–45 min by bus", caution: "Very expensive and few shares",
    landmarks: ["Suzanne Dellal Centre", "HaTachana"] }),
  s({ slug: "montefiore", name: "Montefiore", area: "City centre", at: [32.07, 34.7908],
    description: "Busy area east of the centre with the Azrieli towers, offices and the HaShalom railway station.",
    transport: 9.2, nightlife: 6.8, commute: "20–30 min by train or bus", bestFor: "Fast train link to the university station",
    landmarks: ["Azrieli Center", "HaShalom railway station"] }),
  s({ slug: "sarona", name: "Sarona", area: "City centre", at: [32.0721, 34.7859],
    description: "Restored Templer colony with a park and food market, surrounded by office towers.",
    rent: "₪4,200–5,500/mo", studentFit: 5.6, commute: "25–35 min by train or bus", caution: "Few homes; mostly offices",
    landmarks: ["Sarona Market", "Sarona Park"] }),

  // ── East ──
  s({ slug: "nahalat-yitzhak", name: "Nahalat Yitzhak", area: "East", at: [32.0749, 34.7977],
    description: "Residential neighbourhood east of the Ayalon, close to the Azrieli towers and HaShalom station.",
    rent: "₪3,000–4,000/mo", studentFit: 6.6, transport: 7.8, commute: "20–30 min by train or bus" }),
  s({ slug: "bitzaron", name: "Bitzaron & Ramat Israel", area: "East", at: [32.0683, 34.7977],
    description: "Neighbourhoods east of the Ayalon with many new towers going up.",
    rent: "₪3,000–4,000/mo", studentFit: 6.2, commute: "25–35 min by train or bus" }),
  s({ slug: "tel-haim", name: "Tel Haim", area: "East", at: [32.0626, 34.8027],
    description: "Residential neighbourhood in the east of the city.", commute: "30–40 min by bus" }),
  s({ slug: "yad-eliyahu", name: "Yad Eliyahu", area: "East", at: [32.0586, 34.7933],
    description: "Large residential neighbourhood around Menora Mivtachim Arena, with older housing blocks.",
    rent: "₪2,800–3,700/mo", studentFit: 6.0, commute: "30–40 min by bus or train", landmarks: ["Menora Mivtachim Arena"] }),
  s({ slug: "ramat-hatayasim", name: "Ramat HaTayasim", area: "East", at: [32.0584, 34.808],
    description: "Residential neighbourhood on the eastern edge of the city.", commute: "35–45 min by bus" }),
  s({ slug: "orot", name: "Orot", area: "East", at: [32.0562, 34.8032],
    description: "Small residential neighbourhood in the east.", commute: "35–45 min by bus" }),
  s({ slug: "neve-hen", name: "Neve Hen", area: "East", at: [32.0529, 34.8103],
    description: "Small residential neighbourhood on the eastern edge of the city.", commute: "35–45 min by bus" }),
  s({ slug: "neve-barbur", name: "Neve Barbur & Kfar Shalem West", area: "East", at: [32.0519, 34.8025],
    description: "Residential neighbourhoods in the south-east.", commute: "35–45 min by bus" }),
  s({ slug: "neve-eliezer", name: "Neve Eliezer & Kfar Shalem East", area: "East", at: [32.0501, 34.8075],
    description: "Residential neighbourhoods of older housing blocks in the south-east.", commute: "35–45 min by bus" }),
  s({ slug: "neve-kfir", name: "Neve Kfir", area: "East", at: [32.0479, 34.8032],
    description: "Small residential neighbourhood in the south-east.", commute: "35–45 min by bus" }),
  s({ slug: "nir-aviv", name: "Nir Aviv", area: "East", at: [32.0473, 34.812],
    description: "Small residential neighbourhood on the south-eastern edge of the city.", commute: "35–45 min by bus" }),
  s({ slug: "hatikva", name: "HaTikva", area: "East", at: [32.0504, 34.7925],
    description: "Working-class neighbourhood known for the HaTikva market.", rent: "₪2,600–3,400/mo",
    commute: "35–45 min by bus", landmarks: ["HaTikva Market"] }),
  s({ slug: "ezra-argazim", name: "Ezra & HaArgazim", area: "East", at: [32.0446, 34.7945],
    description: "Small, low-income neighbourhoods in the south-east, by the Ayalon.", rent: "₪2,500–3,300/mo",
    studentFit: 4.4, commute: "40–50 min by bus" }),
  s({ slug: "livna-yedidya", name: "Livna & Yedidya", area: "East", at: [32.0439, 34.8072],
    description: "Small residential neighbourhoods in the south-east.", studentFit: 4.6, commute: "40–50 min by bus" }),
  s({ slug: "south-park", name: "Park Darom (South Park)", area: "East", at: [32.0395, 34.803],
    description: "Parkland and open space in the far south-east of the city.", studentFit: 2.0,
    commute: "40–50 min by bus", caution: "Mostly park; almost no homes" }),

  // ── South ──
  s({ slug: "florentin", name: "Florentin", area: "South", at: [32.0578, 34.7686],
    description: "Young, artsy neighbourhood of workshops, street art, bars and small flats — popular with students and young people.",
    rent: "₪3,200–4,300/mo", studentFit: 8.0, nightlife: 8.8, transport: 7.8, safety: 7.4,
    commute: "35–45 min by bus or train", bestFor: "Students who want nightlife and lower rents than the centre",
    caution: "Noisy streets and small, older flats", landmarks: ["Florentin Street", "Levinsky Market"] }),
  s({ slug: "neve-shaanan", name: "Neve Sha'anan", area: "South", at: [32.0583, 34.7798],
    description: "Busy area around the Central Bus Station and HaHagana station.",
    rent: "₪2,600–3,400/mo", studentFit: 4.6, safety: 6.0, commute: "30–40 min by train",
    caution: "Run-down in places; check the street at night", landmarks: ["Central Bus Station", "HaHagana railway station"] }),
  s({ slug: "shapira", name: "Shapira", area: "South", at: [32.051, 34.7796],
    description: "Diverse, changing neighbourhood south of the Central Bus Station.",
    rent: "₪2,600–3,500/mo", studentFit: 5.2, safety: 6.2, commute: "35–45 min by bus or train" }),
  s({ slug: "givat-herzl", name: "Givat Herzl", area: "South", at: [32.0501, 34.767],
    description: "Small neighbourhood between Florentin and Jaffa, around the old industrial zone.", commute: "40–50 min by bus" }),
  s({ slug: "kiryat-shalom", name: "Kiryat Shalom", area: "South", at: [32.0433, 34.7774],
    description: "Quiet residential neighbourhood in the south of the city.", safety: 7.2, commute: "40–50 min by bus" }),
  s({ slug: "neve-ofer", name: "Neve Ofer (Tel Kabir)", area: "South", at: [32.0417, 34.7661],
    description: "Residential neighbourhood in the south, near Jaffa.", commute: "40–50 min by bus" }),
  s({ slug: "horshot-park", name: "HaHorshot Park", area: "South", at: [32.047, 34.7707],
    description: "Park area in the south of the city.", studentFit: 2.0, commute: "40–50 min by bus",
    caution: "Mostly park; almost no homes" }),
  s({ slug: "holon-junction", name: "Holon Junction", area: "South", at: [32.0374, 34.7732],
    description: "Business and industrial zone at the southern edge of the city.", studentFit: 2.4,
    commute: "40–50 min by bus", caution: "Mostly offices and industry" }),

  // ── Jaffa ──
  s({ slug: "old-jaffa", name: "Old Jaffa & Jaffa Port", area: "Jaffa", at: [32.0521, 34.7518],
    description: "The ancient port town on a hill above the sea, with galleries, the flea market nearby and the working fishing port.",
    rent: "₪3,200–4,500/mo", studentFit: 6.0, nightlife: 7.0, commute: "45–60 min by bus",
    landmarks: ["Old Jaffa", "Jaffa Port", "Clock Tower"] }),
  s({ slug: "northern-jaffa", name: "Northern Jaffa", area: "Jaffa", at: [32.0533, 34.7597],
    description: "Lively area around the Jaffa flea market and Jerusalem Boulevard, between Jaffa and Florentin.",
    rent: "₪3,000–4,200/mo", studentFit: 7.0, nightlife: 7.6, commute: "40–55 min by bus or light rail and train",
    landmarks: ["Jaffa flea market (Shuk HaPishpeshim)", "Jerusalem Boulevard"] }),
  s({ slug: "ajami", name: "Ajami & Givat Aliyah", area: "Jaffa", at: [32.0425, 34.7484],
    description: "Seaside neighbourhoods south of Old Jaffa, with a mixed Arab and Jewish population, old houses and newer projects.",
    commute: "45–60 min by bus", landmarks: ["Peres Peace House", "Jaffa slope park"] }),
  s({ slug: "jaffa-a", name: "Jaffa Aleph", area: "Jaffa", at: [32.0436, 34.76],
    description: "Residential area of central Jaffa, east of Ajami.", commute: "45–60 min by bus" }),
  s({ slug: "tzahalon", name: "Tzahalon & Shikunei Hisachon", area: "Jaffa", at: [32.0439, 34.7548],
    description: "Residential neighbourhoods in southern Jaffa.", rent: "₪2,600–3,500/mo", commute: "45–60 min by bus" }),
  s({ slug: "jaffa-d", name: "Jaffa Dalet (Givat HaTmarim)", area: "Jaffa", at: [32.0343, 34.7557],
    description: "Residential neighbourhood of housing blocks in southern Jaffa.", rent: "₪2,500–3,400/mo",
    studentFit: 5.0, commute: "50–60 min by bus" }),
  s({ slug: "jaffa-c", name: "Jaffa Gimel & Neve Golan", area: "Jaffa", at: [32.0336, 34.7483],
    description: "Residential neighbourhoods in the far south of Jaffa, near the beach.", rent: "₪2,500–3,400/mo",
    studentFit: 5.0, commute: "50–65 min by bus" }),
];

export type TelAvivListing = Listing & { neighborhoodSlug: string };

// Sample listings to demonstrate the map — not real offers.
export const SAMPLE_SOURCE = "Sample listing";

export const telAvivListings: TelAvivListing[] = [
  { id: "tlv-sample-ramat-aviv-room", neighborhoodSlug: "ramat-aviv", title: "Room near Tel Aviv University", rent: 3800, currency: "₪", type: "Room", source: SAMPLE_SOURCE, homeUniversityFriendly: true, lat: 32.1075, lng: 34.7985, description: "Room in a shared three-room flat on Einstein Street, a short walk from campus. Building has a shelter.", rooms: 1, sizeSqm: 12, availableFrom: "1 Mar 2027", amenities: ["Furnished", "Air conditioning", "Shelter in building"] },
  { id: "tlv-sample-afeka-room", neighborhoodSlug: "afeka", title: "Room in Afeka", rent: 3600, currency: "₪", type: "Room", source: SAMPLE_SOURCE, lat: 32.1205, lng: 34.8070, description: "Room in a shared flat with a safe room (mamad), 10 minutes' walk from campus.", rooms: 1, sizeSqm: 11, availableFrom: "15 Feb 2027", amenities: ["Furnished", "Air conditioning", "Safe room (mamad)"] },
  { id: "tlv-sample-old-north-room", neighborhoodSlug: "old-north-south", title: "Room off Dizengoff", rent: 4500, currency: "₪", type: "Room", source: SAMPLE_SOURCE, lat: 32.0790, lng: 34.7745, description: "Room in a shared flat in a Bauhaus building near Dizengoff Square and the beach.", rooms: 1, sizeSqm: 13, availableFrom: "1 Mar 2027", amenities: ["Furnished", "Air conditioning", "Balcony"] },
  { id: "tlv-sample-florentin-room", neighborhoodSlug: "florentin", title: "Room in Florentin", rent: 3500, currency: "₪", type: "Room", source: SAMPLE_SOURCE, lat: 32.0575, lng: 34.7690, description: "Room in a lively shared flat close to bars and Levinsky Market.", rooms: 1, sizeSqm: 11, availableFrom: "1 Mar 2027", amenities: ["Furnished", "Air conditioning"] },
  { id: "tlv-sample-bavli-studio", neighborhoodSlug: "bavli", title: "Studio by Yarkon Park", rent: 5600, currency: "₪", type: "Studio", source: SAMPLE_SOURCE, lat: 32.0950, lng: 34.7990, description: "Small studio near Yarkon Park, one bus ride from campus.", rooms: 1, sizeSqm: 28, availableFrom: "1 Apr 2027", amenities: ["Furnished", "Air conditioning", "Elevator"] },
];

export function getTelAvivNeighborhoodBySlug(slug: string): TelAvivNeighborhood | undefined {
  return telAvivNeighborhoods.find((x) => x.slug === slug);
}

export function getTelAvivListingsForNeighborhood(slug: string | null): TelAvivListing[] {
  if (!slug) return [];
  return telAvivListings.filter((l) => l.neighborhoodSlug === slug);
}
