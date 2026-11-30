export type City = {
  slug: string;
  name: string;
  country: string;
  aliases?: string[]; // other spellings people search for, e.g. "Zürich", "Genève"

  rent: string;
  risk: string;
  bestFor: string;
  dashboard?: CityDashboard;
};

export type PlatformGroup = {
  name: string;
  url: string;
  description: string;
};

export type PlatformCard = {
  name: string;
  trustScore: number; // out of 5
  audience: string;
  pros: string[];
  cons: string[];
  featured?: boolean;
  groups?: PlatformGroup[];
};

export type InfoCard = {
  title: string;
  text: string;
};

export type StudentQuote = {
  quote: string;
  author: string;
};

export type CityDashboard = {
  description: string;
  costOfLiving: string;
  heroImage?: string;
  heroCredit?: { text: string; url: string }; // required by the photo's license (e.g. CC BY-SA)
  quickFacts: {
    population: string;
    averageRent: string;
    languages: string;
    transportScore: string;
    safetyScore: string;
  };
  marketOverview: {
    peakDemand: InfoCard;
    mainChallenges: InfoCard;
  };
  platforms: PlatformCard[];
  risks: InfoCard[];
  studentQuotes: StudentQuote[];
};

export const cities: City[] = [
  {
    slug: "lisbon",
    name: "Lisbon",
    country: "Portugal",
    rent: "€650–€950",
    risk: "High deposit scams",
    bestFor: "International students, nightlife, coastal lifestyle",
    dashboard: {
      description:
        "Portugal's sunny capital blends historic, tiled neighborhoods with a fast-growing student and international community. Expect a mild climate year-round, steep cobblestone streets, and a rental market that moves quickly during peak season.",
      costOfLiving: "€900–€1,300/month (rent, food, transport, essentials)",
      heroImage: "/cities/lisbon-hero.jpg",
      quickFacts: {
        population: "545,000 (metro: 2.9M)",
        averageRent: "€650–€950/mo",
        languages: "Portuguese, widely spoken English",
        transportScore: "8.2/10",
        safetyScore: "7.9/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "July through September, ahead of the academic year. Well-priced listings near universities are often gone within days of being posted.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Landlords commonly ask for 2–3 months of deposit upfront, and reliable English-language listings are limited outside student-focused platforms.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "Uniplaces",
          trustScore: 4.2,
          audience: "International & exchange students",
          pros: [
            "Verified listings",
            "Book remotely before arrival",
            "English-language support",
          ],
          cons: ["Higher service fees", "Limited inventory outside the center"],
        },
        {
          name: "HousingAnywhere",
          trustScore: 4.0,
          audience: "International students & young professionals",
          pros: [
            "Wide European inventory",
            "Secure payment protection",
            "Flexible lease lengths",
          ],
          cons: ["Service fees on top of rent", "Photos can be outdated"],
        },
        {
          name: "Idealista",
          trustScore: 3.5,
          audience: "Long-term renters & locals",
          pros: [
            "Largest listing volume in Portugal",
            "Direct landlord contact",
            "Detailed search filters",
          ],
          cons: [
            "Mostly Portuguese-language",
            "No renter protection",
            "Occasional scam listings",
          ],
        },
        {
          name: "Erasmus Play",
          trustScore: 3.8,
          audience: "Erasmus & exchange students",
          pros: [
            "Student-only community",
            "Roommate matching",
            "Move-in ready rooms",
          ],
          cons: ["Smaller inventory", "Mostly shared housing"],
        },
        {
          name: "Flatio",
          trustScore: 4.2,
          audience: "Students & digital nomads wanting furnished, no-deposit stays",
          pros: [
            "No-deposit options",
            "Verified, fully furnished listings",
            "StayProtection move-in guarantee",
          ],
          cons: ["Pricier than direct landlord listings", "Best suited to stays of 1+ month"],
        },
        {
          name: "BeRoomie",
          trustScore: 3.8,
          audience: "Students who want to match with a compatible roommate first",
          pros: [
            "Swipe-based roommate matching",
            "Free to use",
            "Filters by lifestyle, habits & schedule",
          ],
          cons: [
            "Matching-focused, not a full listings database",
            "Smaller user base in Lisbon than in larger cities",
          ],
        },
        {
          name: "Facebook Groups",
          trustScore: 2.5,
          audience: "Budget-conscious students & locals",
          pros: [
            "Free to use",
            "Direct landlord/tenant contact",
            "Fast-moving deals",
          ],
          cons: [
            "No listing verification",
            "Higher scam risk",
            "No dispute resolution",
          ],
          groups: [
            {
              name: "Lisbon Expat Rooms, Flats & Roommates",
              url: "https://www.facebook.com/groups/LisbonRoomies/",
              description:
                "Broker-free group for posting and finding shared apartments and room rentals — expat guides flag occasional scammers, so verify before paying anything.",
            },
            {
              name: "Erasmus & Expats in Lisbon | Accommodation (rooms & apartments)",
              url: "https://www.facebook.com/groups/accommodationinlisbon/",
              description:
                "Purpose-built for Erasmus students and expats searching for rooms and apartments in Lisbon.",
            },
          ],
        },
      ],
      risks: [
        {
          title: "Deposit scams",
          text: "Some landlords request a deposit before offering a viewing, then disappear. Never wire money for a property you haven't seen in person or over video.",
        },
        {
          title: "Utility contracts",
          text: "Electricity, water, and internet are sometimes billed separately from rent and require a Portuguese tax number (NIF) to set up.",
        },
        {
          title: "Bureaucracy",
          text: "Registering your address, and applying for a residence permit if you're a non-EU citizen, can take weeks. Start the paperwork as soon as you sign a lease.",
        },
        {
          title: "Furnished vs. unfurnished",
          text: "Most student rentals are listed as furnished, but that can mean anything from a bare bed frame to a fully equipped kitchen. Confirm exactly what's included before signing.",
        },
      ],
      studentQuotes: [
        {
          quote:
            "I found my room through Uniplaces before I even landed — it made the first week so much less stressful.",
          author: "Sofia, Erasmus student from Italy",
        },
        {
          quote:
            "Be careful with Facebook groups. I almost sent a deposit to someone who refused to do a video call.",
          author: "Tom, exchange student from Germany",
        },
        {
          quote:
            "Setting up utilities took longer than expected because I needed a NIF number first. Start that process early.",
          author: "Ana, master's student from Brazil",
        },
      ],
    },
  },
  {
    slug: "st-gallen",
    name: "St. Gallen",
    country: "Switzerland",
    rent: "CHF 650–950",
    risk: "Limited availability",
    bestFor: "HSG students, short distances, safe environment",
    dashboard: {
      description:
        "A compact, hillside Swiss city built around its UNESCO-listed old town, with the University of St. Gallen (HSG) driving a steady stream of student demand. Expect a small, walkable center, excellent public transport, and a rental market where good rooms disappear fast.",
      costOfLiving: "CHF 1,400–1,900/month (rent, food, transport, essentials)",
      heroImage: "/cities/st-gallen-hero.jpg",
      quickFacts: {
        population: "~80,000 (canton: 530,000)",
        averageRent: "CHF 650–950/mo",
        languages: "German (Swiss German dialect), English widely used at HSG",
        transportScore: "9.0/10",
        safetyScore: "9.2/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "August through September, and again in January, ahead of HSG's autumn and spring semesters. Rooms close to campus or the old town are often gone within a day of being listed.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Vacancy rates in the city are very low, and most landlords require a blocked Swiss deposit account (Mietkautionskonto) equal to up to 3 months' rent, which typically needs a Swiss bank account to set up.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "WOKO",
          trustScore: 4.5,
          audience: "Students seeking cooperative housing",
          pros: [
            "Student-run housing cooperative",
            "Below-market rents",
            "Long-term community focus",
          ],
          cons: ["Long waiting lists", "Limited spots for exchange students"],
        },
        {
          name: "WG-Zimmer.ch",
          trustScore: 4.0,
          audience: "Students looking for shared flats (WGs)",
          pros: [
            "Largest shared-flat listing site in German-speaking Switzerland",
            "Direct contact with flatmates",
            "Wide price range",
          ],
          cons: ["High competition for good listings", "Mostly German-language"],
        },
        {
          name: "Flatfox",
          trustScore: 4.1,
          audience: "Students & young professionals",
          pros: [
            "Clean, modern search interface",
            "Verified agency listings",
            "Direct online applications",
          ],
          cons: ["Fewer shared-room listings", "Popular listings fill within hours"],
        },
        {
          name: "Homegate",
          trustScore: 3.8,
          audience: "Long-term renters & locals",
          pros: [
            "Largest overall listing volume in Switzerland",
            "Detailed search filters",
            "Direct landlord/agency contact",
          ],
          cons: [
            "Mostly unfurnished, long-term flats",
            "Requires a full Swiss application dossier",
          ],
        },
        {
          name: "Facebook groups",
          trustScore: 3.2,
          audience: "Incoming & current HSG students",
          pros: [
            "Free to use",
            "Sublet and short-term options from other students",
            "Fast-moving deals",
          ],
          cons: [
            "No listing verification",
            "Higher scam risk",
            "No dispute resolution",
          ],
          groups: [
            {
              name: "Sharing Is Caring – University of St. Gallen (HSG)",
              url: "https://www.facebook.com/groups/sharingiscaringunisg/",
              description:
                "HSG's long-running student marketplace group — mostly books, furniture, and tutoring, but rooms and shared flats are also regularly posted.",
            },
            {
              name: "GeilWohnen.ch – St. Gallen",
              url: "https://www.facebook.com/groups/GeilWohnen.St.Gallen/",
              description:
                "A general, city-wide Swiss housing group (not HSG-specific) where rooms, WGs, and flats in St. Gallen get posted.",
            },
          ],
        },
      ],
      risks: [
        {
          title: "Blocked deposit accounts",
          text: "Most landlords require a Mietkautionskonto — a blocked deposit account holding up to 3 months' rent — which usually requires a Swiss bank account. Start this process as early as possible, ideally before arrival.",
        },
        {
          title: "Mandatory registration (Anmeldung)",
          text: "You must register your address with the local Einwohnamt within 14 days of moving in, and you'll need a signed rental contract to do so — don't delay signing your lease.",
        },
        {
          title: "Fixed lease terms & notice periods",
          text: "Many contracts run for a fixed minimum term with 3-month notice periods, and subletting without the landlord's written permission is a common source of disputes.",
        },
        {
          title: "Furnished vs. unfurnished",
          text: "Private long-term flats are frequently listed unfurnished, sometimes without kitchen appliances or light fixtures, while student rooms and WGs are usually furnished. Confirm exactly what's included before signing.",
        },
      ],
      studentQuotes: [
        {
          quote:
            "I got on the WOKO waiting list the day I got my HSG admission letter — it paid off, but I wouldn't have found a spot otherwise.",
          author: "Lena, Master's student from Austria",
        },
        {
          quote:
            "Opening a Swiss bank account just to pay the deposit took longer than I expected. Start that process the moment you have a signed contract.",
          author: "Marco, exchange student from Italy",
        },
        {
          quote:
            "WG-Zimmer moves fast — I messaged ten listings the same day they went up and only heard back from two.",
          author: "Priya, exchange student from the UK",
        },
      ],
    },
  },
  {
    slug: "zurich",
    name: "Zurich",
    country: "Switzerland",
    aliases: ["Zürich", "Zuerich", "Zurigo", "Zurique"],
    rent: "CHF 900–1,400",
    risk: "Extremely low vacancy",
    bestFor: "ETH & UZH students, career networking, lake and nature",
    dashboard: {
      description:
        "Switzerland's largest city and financial center, home to ETH Zurich and the University of Zurich — together more than 55,000 students. Expect excellent public transport, the lake and forest within minutes, and one of the tightest rental markets in Europe: only about 1 in 1,000 flats in the city stands empty.",
      costOfLiving: "CHF 2,000–2,700/month (rent, food, transport, insurance)",
      heroImage: "/cities/zurich-hero.jpg",
      heroCredit: {
        text: "Thomas Wolf, www.foto-tw.de · CC BY-SA 3.0 DE",
        url: "https://commons.wikimedia.org/wiki/File:Altstadt_Z%C3%BCrich_2015.jpg",
      },
      quickFacts: {
        population: "452,000 (end of 2025; metro area ~1.5M)",
        averageRent: "CHF 900–1,400/mo for a room in a shared flat",
        languages: "German (Swiss German dialect), English widely used at ETH and in business",
        transportScore: "9.5/10",
        safetyScore: "8.7/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "July through mid-September and again in January, ahead of ETH and UZH semester starts. Affordable rooms near the main campuses or in Kreis 4, 5 and 6 typically receive dozens of messages within hours of being posted.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "The city's vacancy rate was just 0.10% in June 2025. Landlords pick from many applicants and expect a complete dossier — ID or permit, proof of income or a guarantor, and often a Swiss debt-collection extract (Betreibungsauszug) — which is hard to provide when you're just arriving.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "WOKO",
          trustScore: 4.6,
          audience: "Students of ETH, UZH and other Zurich universities",
          pros: [
            "Non-profit student housing foundation",
            "Rooms well below market rent",
            "Furnished options and short-term sublets",
          ],
          cons: ["Very high demand — apply the day you're admitted", "Limited availability at semester start"],
        },
        {
          name: "UZH & ETH Housing Office",
          trustScore: 4.4,
          audience: "Students and researchers of UZH and ETH",
          pros: [
            "Run by the universities themselves",
            "Private rooms offered specifically to students",
            "Advice on contracts and scams",
          ],
          cons: ["You need to register with your admission or contract", "Rooms are limited and not guaranteed"],
        },
        {
          name: "WG-Zimmer.ch",
          trustScore: 4.0,
          audience: "Students looking for shared flats (WGs)",
          pros: [
            "Largest shared-flat listing site in German-speaking Switzerland",
            "Direct contact with flatmates",
            "Many short-term and sublet offers",
          ],
          cons: ["Fierce competition in Zurich", "Mostly German-language"],
        },
        {
          name: "Flatfox",
          trustScore: 4.1,
          audience: "Students & young professionals",
          pros: [
            "Clean, modern search interface",
            "Many listings from Zurich property managers",
            "Direct online applications",
          ],
          cons: ["Few furnished rooms", "Popular listings fill within hours"],
        },
        {
          name: "Homegate",
          trustScore: 3.8,
          audience: "Long-term renters & locals",
          pros: [
            "Largest overall listing volume in Switzerland",
            "Detailed search filters",
            "Direct landlord/agency contact",
          ],
          cons: [
            "Mostly unfurnished, long-term flats",
            "Requires a full Swiss application dossier",
          ],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "Incoming students and expats",
          pros: [
            "Free to use",
            "Sublets and short-term rooms from other students",
            "Some English-language offers",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Rental scams",
          text: "ETH warns about very cheap listings in great locations where the 'landlord' is abroad and can't show the flat, but asks for a deposit or first rent to send the keys. Never transfer money before you've seen the room (in person or via a live video call) and verified who you're dealing with.",
        },
        {
          title: "Application dossier",
          text: "For regular flats, landlords expect a Betreibungsauszug (debt-collection extract), copies of ID or permit, and proof of income or a guarantor. As a new arrival you often can't provide all of this — student housing, WGs and sublets are much more realistic for your first months.",
        },
        {
          title: "Deposits and blocked accounts",
          text: "Swiss law caps the rental deposit at 3 months' rent, held in a blocked account in the tenant's name (Mietkautionskonto). Paying a deposit in cash or to a private account is a red flag; deposit insurance providers are an alternative if you can't open a Swiss bank account yet.",
        },
        {
          title: "Registration and sublet rules",
          text: "Coming from abroad, you must register at the city's Personenmeldeamt within 14 days of arriving — by appointment only, and with your rental contract, ID and health insurance proof. Many rooms are sublets (Untermiete) — ask for written proof that the main tenant is allowed to sublet, or you risk losing the room at short notice.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "lausanne",
    name: "Lausanne",
    country: "Switzerland",
    aliases: ["Losanna"],
    rent: "CHF 750–1,200",
    risk: "Agencies require a Swiss guarantor",
    bestFor: "UNIL, EPFL & EHL students, lake life, French-speaking Switzerland",
    dashboard: {
      description:
        "A hilly, lively city on Lake Geneva and the capital of canton Vaud. UNIL and EPFL — together more than 30,000 students — sit side by side just west of the city, reached in minutes by the M1 metro, while the EHL hospitality school is in the forest above town. Expect steep streets, a strong student scene and a rental market where student residences fill up months in advance.",
      costOfLiving: "CHF 1,800–2,400/month (rent, food, transport, insurance)",
      heroImage: "/cities/lausanne-hero.jpg",
      heroCredit: {
        text: "Krzysztof Golik · CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File:View_of_Lausanne_from_Place_du_Chateau.jpg",
      },
      quickFacts: {
        population: "151,000 (end of 2025)",
        averageRent: "CHF 750–1,200/mo for a room in a shared flat",
        languages: "French, English widely used at EPFL and in student life",
        transportScore: "8.8/10",
        safetyScore: "8.2/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "June to mid-September and again in January, ahead of the UNIL and EPFL semesters. The student housing foundation FMEL reported more than 2,000 applications for about 650 beds freeing up in summer 2025, so most applicants have to look on the private market.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "The Lausanne district had a vacancy rate of only 0.63% in June 2025, and Statistique Vaud reported it stable on 1 June 2026. Real estate agencies usually ask for a guarantor living in Switzerland, Swiss financial documents and a valid residence permit — which is why the universities recommend rooms in shared flats, sublets and student residences to international students.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "UNIL-EPFL housing portal",
          trustScore: 4.5,
          audience: "Students of UNIL and EPFL",
          pros: [
            "Run jointly by the two universities",
            "Private ads are screened to filter out scams",
            "Rooms from private landlords and partner agencies",
          ],
          cons: ["Requires a UNIL or EPFL account", "Popular rooms go within days"],
        },
        {
          name: "FMEL",
          trustScore: 4.4,
          audience: "Students in higher education in Lausanne",
          pros: [
            "Non-profit student housing foundation with about 4,000 beds",
            "Rooms from around CHF 500/month",
            "No Swiss guarantor needed",
          ],
          cons: ["Long waiting times — apply 6–9 months ahead", "Many applicants are refused each year"],
        },
        {
          name: "Flatfox",
          trustScore: 4.1,
          audience: "Students & young professionals",
          pros: [
            "Clean, modern search interface",
            "Shared flats and sublets as well as apartments",
            "Direct online applications",
          ],
          cons: ["Few furnished rooms", "Popular listings fill within hours"],
        },
        {
          name: "Homegate",
          trustScore: 3.8,
          audience: "Long-term renters & locals",
          pros: [
            "Largest overall listing volume in Switzerland",
            "Detailed search filters",
            "Direct landlord/agency contact",
          ],
          cons: [
            "Mostly unfurnished, long-term flats",
            "Agencies expect a Swiss guarantor and full dossier",
          ],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "Incoming students and expats",
          pros: [
            "Free to use",
            "Many sublets from students on exchange",
            "Some English-language offers",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Too-good-to-be-true listings",
          text: "EPFL warns against overly attractive ads and advises never to pay money without a serious guarantee. Be wary of landlords who are 'abroad', can't show the room, or ask for a deposit before you've seen it — use the screened UNIL-EPFL portal when you can.",
        },
        {
          title: "Swiss guarantor requirements",
          text: "Most agencies ask for a guarantor domiciled in Switzerland, Swiss financial documents and a residence permit before you can apply. As a new arrival, focus on student residences, shared flats and sublets managed by private people or other students.",
        },
        {
          title: "Deposits and blocked accounts",
          text: "Swiss law caps the rental deposit at 3 months' rent, held in a blocked account in the tenant's name. Deposit insurance providers are an alternative if you can't open a Swiss bank account yet. Paying a deposit in cash or to a private account is a red flag.",
        },
        {
          title: "Registration within 8 days",
          text: "Students moving to Lausanne must register with the Contrôle des habitants within 8 days of arrival — it can be done online, up to 30 days before moving. You'll need your passport or ID and your lease or accommodation certificate.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "geneva",
    name: "Geneva",
    country: "Switzerland",
    aliases: ["Genève", "Geneve", "Genf", "Ginevra", "Genebra"],
    rent: "CHF 900–1,400",
    risk: "Vacancy rate of just 0.34%",
    bestFor: "UNIGE & Graduate Institute students, international atmosphere, the lake",
    dashboard: {
      description:
        "A compact, international city at the tip of Lake Geneva, home to the University of Geneva (over 18,000 students), the Graduate Institute and dozens of international organizations. Expect trams everywhere, French as the everyday language, and one of the tightest rental markets in Switzerland.",
      costOfLiving: "CHF 2,000–2,700/month (rent, food, transport, insurance)",
      heroImage: "/cities/geneva-hero.jpg",
      heroCredit: {
        text: "Thibaut120094 · CC BY 4.0",
        url: "https://commons.wikimedia.org/wiki/File:Rade_de_Gen%C3%A8ve_2010-10-02.JPG",
      },
      quickFacts: {
        population: "About 200,000 in the city; 536,000 in the canton (2025)",
        averageRent: "CHF 900–1,400/mo for a room in a shared flat",
        languages: "French, English widely used at the universities and international organizations",
        transportScore: "9.0/10",
        safetyScore: "7.8/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "June to mid-September and again in January, ahead of the UNIGE semesters. The Ciguë student housing cooperative reports around fifteen applicants for every room it can offer.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Only 858 of the canton's 252,906 apartments stood empty on 1 June 2025 — a vacancy rate of 0.34%. Regular flats go to applicants with a full Swiss dossier, so student residences, the university's housing office and shared flats are the realistic options for newcomers.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "UNIGE Housing Office (BLOG)",
          trustScore: 4.5,
          audience: "Students enrolled at the University of Geneva",
          pros: [
            "Rooms and studios managed by the university",
            "Shared flats and some couple housing",
            "No Swiss guarantor needed",
          ],
          cons: ["Only for eligible UNIGE students", "Limited places at semester start"],
        },
        {
          name: "Cité Universitaire (FULE)",
          trustScore: 4.4,
          audience: "University students aged 18 to 35",
          pros: [
            "About 850 rooms on one campus",
            "Rooms from around CHF 480/month",
            "International community",
          ],
          cons: ["Waiting lists", "Age limit of 35"],
        },
        {
          name: "Ciguë",
          trustScore: 4.3,
          audience: "Students and people in training",
          pros: [
            "Non-profit housing cooperative with about 700 beds",
            "Affordable shared flats",
            "Community-run",
          ],
          cons: ["Around 15 applicants per room", "Few short stays"],
        },
        {
          name: "Flatfox",
          trustScore: 4.1,
          audience: "Students & young professionals",
          pros: [
            "Clean, modern search interface",
            "Shared flats and sublets as well as apartments",
            "Direct online applications",
          ],
          cons: ["Few furnished rooms", "Popular listings fill within hours"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "Incoming students, interns and expats",
          pros: [
            "Free to use",
            "Many sublets from interns and students",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Rental scams",
          text: "Geneva's international, short-stay crowd makes it a target for fake listings: cheap furnished flats, a landlord who is 'abroad', and a request for a deposit before any viewing. Never pay before you've seen the room and checked who you're renting from.",
        },
        {
          title: "Dossier requirements",
          text: "For regular flats, agencies expect a debt-collection extract, residence permit and proof of income or a Swiss guarantor. As a new arrival, aim for university housing, cooperatives, shared flats and sublets first.",
        },
        {
          title: "Deposits and blocked accounts",
          text: "Swiss law caps the rental deposit at 3 months' rent, held in a blocked account in the tenant's name. Deposit insurance providers are an alternative if you can't open a Swiss bank account yet. Paying a deposit in cash or to a private account is a red flag.",
        },
        {
          title: "Registration within 14 days",
          text: "Coming from abroad, you must announce your arrival within 14 days and apply for your study permit with the cantonal population office (OCPM). Living across the border in France changes your permit, insurance and transport situation — check before you sign anything there.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "bern",
    name: "Bern",
    country: "Switzerland",
    aliases: ["Berne", "Berna"],
    rent: "CHF 650–1,000",
    risk: "Few vacancies, fast-moving WG market",
    bestFor: "Uni Bern, PH Bern & BFH students, Aare swims, calm city life",
    dashboard: {
      description:
        "Switzerland's federal city: a UNESCO-listed old town wrapped by the Aare river, with the University of Bern (about 18,000 students) right next to the main station. Bern feels relaxed and compact — you can walk or cycle almost everywhere — but rooms near the university still go fast.",
      costOfLiving: "CHF 1,700–2,300/month (rent, food, transport, insurance)",
      heroImage: "/cities/bern-hero.jpg",
      heroCredit: {
        text: "Daniel Kraft · CC BY-SA 3.0",
        url: "https://commons.wikimedia.org/wiki/File:Bern_Altstadt_von_Rosengarten_20211007.jpg",
      },
      quickFacts: {
        population: "146,867 (end of 2025)",
        averageRent: "CHF 650–1,000/mo for a room in a shared flat",
        languages: "German (Bernese Swiss German), English widely used at the university",
        transportScore: "9.0/10",
        safetyScore: "8.8/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "July through mid-September and again in January, ahead of the university semesters. WG rooms in Länggasse, Breitenrain and Lorraine are the first to go.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Only 351 flats stood empty in the city on 1 June 2025 — a vacancy rate of 0.44%. Regular flats require a full Swiss application dossier, so student houses, WGs and sublets are the realistic options for newcomers.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "VBSL (Berner Studentenlogierhaus)",
          trustScore: 4.4,
          audience: "Students and young people in training",
          pros: [
            "Non-profit association housing around 780 students",
            "Rooms from about CHF 560/month",
            "No Swiss guarantor needed",
          ],
          cons: ["Waiting lists at semester start", "Limited short stays"],
        },
        {
          name: "WG-Zimmer.ch",
          trustScore: 4.0,
          audience: "Students looking for shared flats (WGs)",
          pros: [
            "Largest shared-flat listing site in German-speaking Switzerland",
            "Direct contact with flatmates",
            "Many sublets during semester breaks",
          ],
          cons: ["Competitive near the university", "Mostly German-language"],
        },
        {
          name: "Flatfox",
          trustScore: 4.1,
          audience: "Students & young professionals",
          pros: [
            "Clean, modern search interface",
            "Many listings from Bern property managers",
            "Direct online applications",
          ],
          cons: ["Few furnished rooms", "Popular listings fill within hours"],
        },
        {
          name: "Homegate",
          trustScore: 3.8,
          audience: "Long-term renters & locals",
          pros: [
            "Largest overall listing volume in Switzerland",
            "Detailed search filters",
            "Direct landlord/agency contact",
          ],
          cons: [
            "Mostly unfurnished, long-term flats",
            "Requires a full Swiss application dossier",
          ],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "Incoming students and expats",
          pros: [
            "Free to use",
            "Sublets from students on exchange",
            "Some English-language offers",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Rental scams",
          text: "Watch out for cheap furnished flats offered by a 'landlord abroad' who asks for a deposit or first rent before any viewing. Never transfer money before you've seen the room (in person or by live video) and checked who you're dealing with.",
        },
        {
          title: "Application dossier",
          text: "For regular flats, landlords expect a debt-collection extract (Betreibungsauszug), ID or permit and proof of income or a guarantor. Student houses, WGs and sublets are much more realistic in your first months.",
        },
        {
          title: "Deposits and blocked accounts",
          text: "Swiss law caps the rental deposit at 3 months' rent, held in a blocked account in the tenant's name. Deposit insurance providers are an alternative if you can't open a Swiss bank account yet. Paying a deposit in cash or to a private account is a red flag.",
        },
        {
          title: "Registration within 14 days",
          text: "Coming from abroad, you must register with the city's Einwohnerdienste within 14 days and apply for your study permit — bring your rental contract if you have one.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "porto",
    name: "Porto",
    country: "Portugal",
    aliases: ["Oporto"],
    rent: "€400–€600",
    risk: "Informal contracts and deposit scams",
    bestFor: "U.Porto & Católica students, river life, lower costs than Lisbon",
    dashboard: {
      description:
        "Portugal's second city, stacked on the hills above the Douro river, with a historic center that is a UNESCO World Heritage Site. The University of Porto — the country's largest — has more than 4,600 international students, spread over campuses in the center, at Campo Alegre and at Asprela. Expect steep streets, a lively student scene and rents that are lower than Lisbon's but rising.",
      costOfLiving: "€900–€1,300/month (rent, food, transport, essentials)",
      heroImage: "/cities/porto-hero.jpg",
      heroCredit: {
        text: "Jakub Hałun · CC BY 4.0",
        url: "https://commons.wikimedia.org/wiki/File:View_of_Porto_old_town_from_Cais_de_Gaia_with_Porto_Cathedral,_20250605_1614_9873.jpg",
      },
      quickFacts: {
        population: "About 250,000 in the municipality (metro area: 1.7M)",
        averageRent: "€400–€600/mo for a room (median about €440)",
        languages: "Portuguese, English widely spoken by younger people",
        transportScore: "7.8/10",
        safetyScore: "8.0/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "July to September and again in January–February, ahead of the U.Porto semesters. Rooms near the Asprela and Campo Alegre campuses and in the center are the first to go.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Short-term tourist rentals compete with students for flats in the center. The median room rent was about €440/month in mid-2025 (Idealista). Many offers are informal — no registered contract and no receipts — which leaves tenants with little protection.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "U.Porto residences (SASUP)",
          trustScore: 4.4,
          audience: "Students of the University of Porto",
          pros: [
            "Run by the university's social services",
            "Lowest prices in the city",
            "No guarantor needed",
          ],
          cons: ["Priority for scholarship students", "Very limited places"],
        },
        {
          name: "Idealista",
          trustScore: 4.0,
          audience: "Students & young professionals",
          pros: [
            "Portugal's largest property portal",
            "Rooms as well as flats",
            "Price data by area",
          ],
          cons: ["Many listings in Portuguese only", "Fake listings appear regularly"],
        },
        {
          name: "Uniplaces",
          trustScore: 3.9,
          audience: "International students booking from abroad",
          pros: [
            "Book online before arriving",
            "Student-focused, English-language",
            "Booking protection on payments",
          ],
          cons: ["Service fees", "Photos may differ from reality — check reviews"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "Erasmus and international students",
          pros: [
            "Free to use",
            "Many rooms from leaving Erasmus students",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Deposit scams",
          text: "A common trick: a cheap, well-photographed room, a landlord who is 'abroad', and a request to pay the deposit by bank transfer before any viewing. Never pay before seeing the room (in person or by live video) and checking the landlord's identity.",
        },
        {
          title: "Legal deposit limits",
          text: "Portuguese law caps the security deposit (caução) at two months' rent, and advance rent at two months as well. Anything above that is not allowed — even if the contract says otherwise.",
        },
        {
          title: "Informal contracts",
          text: "Ask for a written contract registered with the tax office (Finanças) and electronic rent receipts. Without them you have little protection, can't prove your address, and may lose your deposit.",
        },
        {
          title: "Get your NIF early",
          text: "You'll need a Portuguese tax number (NIF) to sign a lease, open a bank account and get a phone contract. Get it as soon as you arrive — or before, through a representative.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "paris",
    name: "Paris",
    country: "France",
    aliases: ["Parigi", "París", "HEC Paris", "Jouy-en-Josas", "Versailles"],
    rent: "€800–€1,000",
    risk: "Very high rents and illegal overpricing",
    bestFor: "Sorbonne, Sciences Po, PSL & Paris Cité students, culture, career",
    dashboard: {
      description:
        "France's capital and its biggest student city, with about 390,000 students spread over universities and grandes écoles across the 20 arrondissements — and HEC Paris, where the CEMS MIM is taught, on its own campus in Jouy-en-Josas, about 20 km south-west near Versailles. Expect world-class culture, an excellent metro, tiny flats and some of the highest rents in Europe — but also strong student support, from CROUS residences to free rent guarantees and housing aid.",
      costOfLiving: "€1,300–€1,800/month (rent, food, transport, essentials)",
      heroImage: "/cities/paris-hero.jpg",
      heroCredit: {
        text: "Jebulon · CC0",
        url: "https://commons.wikimedia.org/wiki/File:Pont_Alexandre_III_depuis_pont_de_la_Concorde_Paris.jpg",
      },
      quickFacts: {
        population: "2.11 million in the city (Île-de-France region: 12M+)",
        averageRent: "€795/mo for a room in a shared flat; €974/mo for a studio",
        languages: "French; English common in universities and business, less so with landlords",
        transportScore: "9.6/10",
        safetyScore: "7.2/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "June to September, ahead of the academic year — CROUS applications open in spring through the national student portal. January brings a second, smaller wave for the spring semester.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Average student rents reached €974/month for a studio and €795 for a room in a shared flat in 2025 (Studapart). Landlords usually require a guarantor with French income — the free state guarantee Visale solves this for most students under 30.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "CROUS residences",
          trustScore: 4.5,
          audience: "Students enrolled in French higher education",
          pros: [
            "Public student housing at the lowest prices",
            "Eligible for housing aid (APL)",
            "No guarantor hassle with Visale",
          ],
          cons: ["Priority for scholarship students", "Demand far exceeds supply in Paris"],
        },
        {
          name: "Cité internationale universitaire",
          trustScore: 4.4,
          audience: "International students and researchers (mostly master's and above)",
          pros: [
            "Campus of residence houses in the 14th arrondissement",
            "Very international community",
            "Rooms through partner universities or national houses",
          ],
          cons: ["Admission criteria and limited places", "Often reserved for longer stays"],
        },
        {
          name: "Studapart",
          trustScore: 4.0,
          audience: "Students of partner schools and universities",
          pros: [
            "Student-focused housing platform",
            "Partnered with many French schools",
            "Online booking with guarantee options",
          ],
          cons: ["Service fees", "Prices at market level"],
        },
        {
          name: "Leboncoin & PAP",
          trustScore: 3.5,
          audience: "Students comfortable searching in French",
          pros: [
            "Largest number of private listings",
            "Direct contact with owners (PAP: no agency fees)",
            "Rooms, studios and sublets",
          ],
          cons: ["Fake listings and scams", "Competition is intense"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "Erasmus and international students",
          pros: [
            "Free to use",
            "Sublets from students on exchange",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Rent above the legal cap",
          text: "Paris limits rents per square meter by area (encadrement des loyers), but in 2024–25 about 31% of listings exceeded the cap. Check any offer with the city's rent simulator — and note the current scheme was set to run until 24 November 2026 unless extended.",
        },
        {
          title: "Guarantor requirements",
          text: "Most landlords ask for a guarantor earning three times the rent in France. Visale, the free state guarantee from Action Logement, covers students under 30 — including international students once their visa is valid.",
        },
        {
          title: "Deposits and scams",
          text: "By law the deposit is at most one month's rent (unfurnished) or two months' (furnished). Never pay a deposit or 'reservation fee' before visiting and signing a lease — fake listings on classified sites are common.",
        },
        {
          title: "Paperwork after arrival",
          text: "Non-EU students must validate their long-stay student visa (VLS-TS) online within 3 months of arrival. With a valid lease you can apply for CAF housing aid (APL), which can cover a significant part of the rent.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "lyon",
    name: "Lyon",
    country: "France",
    aliases: ["Lione", "Lyons"],
    rent: "€500–€650",
    risk: "Tight market and rents above the legal cap",
    bestFor: "Lyon 1, 2 & 3, ENS, INSA and emlyon students, food and culture",
    dashboard: {
      description:
        "France's second student hub, with about 190,000 students across the metropolitan area. Lyon combines a UNESCO-listed old town, two rivers and a famous food scene with a manageable size. Universities sit along the Rhône in the 7th and 8th, while the big La Doua campus (Lyon 1, INSA) is just across the border in Villeurbanne.",
      costOfLiving: "€1,000–€1,400/month (rent, food, transport, essentials)",
      heroImage: "/cities/lyon-hero.jpg",
      heroCredit: {
        text: "Tournasol7 · CC BY 4.0",
        url: "https://commons.wikimedia.org/wiki/File:View_of_Lyon_(4).jpg",
      },
      quickFacts: {
        population: "521,000 in the city (metropolitan area: 1.4M)",
        averageRent: "€505/mo for a room in a shared flat; €650/mo for a studio",
        languages: "French; English common at universities, less so with landlords",
        transportScore: "8.8/10",
        safetyScore: "7.6/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "June to September, ahead of the academic year — around nine applicants compete for each student listing. CROUS applications open in spring through the national student portal.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Average student rents reached €650/month for a studio and €505 for a room in a shared flat in 2025 (Studapart). Rent control applies in Lyon and Villeurbanne, but 24% of listings still exceeded the cap in 2025.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "CROUS residences",
          trustScore: 4.5,
          audience: "Students enrolled in French higher education",
          pros: [
            "Public student housing at the lowest prices",
            "Eligible for housing aid (APL)",
            "Residences near the main campuses",
          ],
          cons: ["Priority for scholarship students", "Demand exceeds supply"],
        },
        {
          name: "Studapart",
          trustScore: 4.0,
          audience: "Students of partner schools and universities",
          pros: [
            "Student-focused housing platform",
            "Partnered with many Lyon schools",
            "Online booking with guarantee options",
          ],
          cons: ["Service fees", "Prices at market level"],
        },
        {
          name: "Leboncoin & PAP",
          trustScore: 3.5,
          audience: "Students comfortable searching in French",
          pros: [
            "Largest number of private listings",
            "Direct contact with owners (PAP: no agency fees)",
            "Rooms, studios and sublets",
          ],
          cons: ["Fake listings and scams", "Fast-moving market"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "Erasmus and international students",
          pros: [
            "Free to use",
            "Sublets from students on exchange",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Rent above the legal cap",
          text: "Rent control (encadrement des loyers) applies in Lyon and Villeurbanne to unfurnished and furnished main residences. Check any offer with the Métropole de Lyon's online simulator — about a quarter of listings exceed the cap.",
        },
        {
          title: "Guarantor requirements",
          text: "Most landlords ask for a guarantor with French income. Visale, the free state guarantee from Action Logement, covers students under 30 — including international students once their visa is valid.",
        },
        {
          title: "Deposits and scams",
          text: "By law the deposit is at most one month's rent (unfurnished) or two months' (furnished). Never pay a deposit or 'reservation fee' before visiting and signing a lease.",
        },
        {
          title: "Paperwork after arrival",
          text: "Non-EU students must validate their long-stay student visa (VLS-TS) online within 3 months of arrival. With a valid lease you can apply for CAF housing aid (APL).",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "berlin",
    name: "Berlin",
    country: "Germany",
    aliases: ["Berlino", "Berlim"],
    rent: "€550–€750",
    risk: "Scams and sublets without registration",
    bestFor: "HU, FU, TU, UdK & Charité students, nightlife, creative scene",
    dashboard: {
      description:
        "Germany's capital and largest university city, with more than 200,000 students across four universities, the Charité and dozens of other colleges. Berlin is big, international and still cheaper than Munich — but finding a room has become a competitive sport, and student dorms cover only about one student in twenty.",
      costOfLiving: "€1,100–€1,500/month (rent, food, transport, insurance)",
      heroImage: "/cities/berlin-hero.jpg",
      heroCredit: {
        text: "Hans-Jürgen Neubert · CC BY 4.0",
        url: "https://commons.wikimedia.org/wiki/File:Berlin_East_Side_Oberbaumbr%C3%BCcke.jpg",
      },
      quickFacts: {
        population: "3.91 million (end of 2025)",
        averageRent: "€550–€750/mo for a WG room; dorms average about €340",
        languages: "German; English widely spoken among students and in the start-up scene",
        transportScore: "9.2/10",
        safetyScore: "7.4/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "August to October and again in March–April, ahead of the winter and summer semesters. WG castings with dozens of applicants per room are normal in Friedrichshain, Kreuzberg, Neukölln and Prenzlauer Berg.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Berlin had 206,458 students in winter 2025/26, but the Studierendenwerk's roughly 9,100 dorm places house only about 5% of them, with an average wait of two semesters. Most students end up in WGs, where rooms in Germany's biggest cities averaged around €690 before the 2025 winter semester (WG-Gesucht/MMI).",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "Studierendenwerk Berlin",
          trustScore: 4.5,
          audience: "Students enrolled at Berlin universities",
          pros: [
            "Cheapest rooms in the city (about €340 warm on average)",
            "Registration (Anmeldung) always possible",
            "Dorms all over the city",
          ],
          cons: ["Waiting time of about two semesters", "Only ~9,100 places"],
        },
        {
          name: "WG-Gesucht",
          trustScore: 4.1,
          audience: "Students looking for shared flats (WGs)",
          pros: [
            "Germany's largest WG platform",
            "Thousands of Berlin rooms and sublets",
            "Direct contact with flatmates",
          ],
          cons: ["Fierce competition and WG castings", "Scam listings slip through"],
        },
        {
          name: "ImmoScout24",
          trustScore: 3.8,
          audience: "Long-term renters",
          pros: [
            "Largest flat listing portal in Germany",
            "Many unfurnished apartments",
            "Detailed filters",
          ],
          cons: ["Requires SCHUFA, income proof and German documents", "Hundreds of applicants per flat"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "Incoming and international students",
          pros: [
            "Free to use",
            "Many short-term sublets",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Classic Berlin scams: a beautiful flat at a low price, an owner 'abroad', and a request to pay a deposit through a fake booking service before you get keys. Never pay before a viewing and a signed contract — and never send ID scans to strangers.",
        },
        {
          title: "Registration (Anmeldung)",
          text: "You must register your address at a Bürgeramt within 14 days of moving in, using a confirmation from the landlord (Wohnungsgeberbestätigung). Many short sublets don't allow this — without it you can't get a tax ID, a bank account or a residence permit easily. Ask before you sign.",
        },
        {
          title: "Deposits and rent caps",
          text: "The deposit (Kaution) may be at most three months' net cold rent, and can be paid in three installments. Berlin's rent brake (Mietpreisbremse) limits rents for new contracts, but overpriced furnished and temporary lets are common — ask what's included.",
        },
        {
          title: "Paperwork for regular flats",
          text: "Landlords usually ask for a SCHUFA credit report, proof of income or a guarantor, and ID. As a new arrival, WG rooms, dorms and sublets with registration are far more realistic in your first months.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "munich",
    name: "Munich",
    country: "Germany",
    aliases: ["München", "Muenchen", "Monaco di Baviera", "Munique"],
    rent: "€750–€950",
    risk: "Germany's highest rents and long dorm waiting lists",
    bestFor: "LMU, TUM & Hochschule München students, Alps and lakes, career",
    dashboard: {
      description:
        "Bavaria's capital and one of Europe's top university cities: LMU and TUM alone have more than 100,000 students, plus Hochschule München and many smaller schools. Munich is safe, green and close to the Alps — and the most expensive student city in Germany, with WG rooms around €850.",
      costOfLiving: "€1,300–€1,700/month (rent, food, transport, insurance)",
      heroImage: "/cities/munich-hero.jpg",
      heroCredit: {
        text: "Martin Falbisoner · CC BY-SA 3.0",
        url: "https://commons.wikimedia.org/wiki/File:Frauenkirche_and_Neues_Rathaus_Munich_March_2013.JPG",
      },
      quickFacts: {
        population: "1.61 million (end of 2025)",
        averageRent: "€850/mo median for a WG room (winter 2025/26)",
        languages: "German (Bavarian accent); English widely used at TUM and LMU",
        transportScore: "9.2/10",
        safetyScore: "9.0/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "August to October and again in March–April, ahead of the winter and summer semesters. At the start of winter semester 2025/26, about 8,700 students were on the Studierendenwerk's waiting list.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "WG rooms in Munich had a median asking rent of €850 in winter 2025/26 — the highest in Germany (WG-Gesucht/MMI). Regular flats are scarce and landlords pick applicants with German income, SCHUFA and guarantors.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "Studierendenwerk München Oberbayern",
          trustScore: 4.5,
          audience: "Students enrolled at Munich universities",
          pros: [
            "About 9,200 places incl. the Studentenstadt and Olympic Village",
            "Far below market rents",
            "Registration (Anmeldung) always possible",
          ],
          cons: ["Thousands on the waiting list", "Apply as soon as you're admitted"],
        },
        {
          name: "WG-Gesucht",
          trustScore: 4.1,
          audience: "Students looking for shared flats (WGs)",
          pros: [
            "Germany's largest WG platform",
            "Many sublets during semester breaks",
            "Direct contact with flatmates",
          ],
          cons: ["Very competitive in Munich", "Scam listings slip through"],
        },
        {
          name: "ImmoScout24",
          trustScore: 3.8,
          audience: "Long-term renters",
          pros: [
            "Largest flat listing portal in Germany",
            "Many unfurnished apartments",
            "Detailed filters",
          ],
          cons: ["Requires SCHUFA, income proof and German documents", "Expensive and heavily contested"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "Incoming and international students",
          pros: [
            "Free to use",
            "Short-term sublets from exchange students",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "High prices make Munich a target for fake listings: a surprisingly cheap flat, an owner 'abroad', and a request to pay through a fake booking or key-delivery service. Never pay before a viewing and a signed contract.",
        },
        {
          title: "Registration (Anmeldung)",
          text: "You must register your address within 14 days of moving in, with a confirmation from the landlord (Wohnungsgeberbestätigung). Make sure sublets allow registration — you'll need it for a tax ID, bank account and residence permit.",
        },
        {
          title: "Deposits and rent caps",
          text: "The deposit (Kaution) may be at most three months' net cold rent and can be paid in three installments. The rent brake (Mietpreisbremse) applies in Munich, but furnished and temporary lets are often far above it.",
        },
        {
          title: "Apply for dorms early",
          text: "Apply to the Studierendenwerk as soon as you have your admission — waiting lists are long at semester start. Until then, temporary sublets and WG rooms in outer districts are the realistic options.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "madrid",
    name: "Madrid",
    country: "Spain",
    aliases: ["Madri", "Madryt"],
    rent: "€500–€700",
    risk: "Rising room prices and fake listings on popular portals",
    bestFor: "Complutense, UPM, UAM, UC3M & IE students, nightlife, sunshine",
    dashboard: {
      description:
        "Spain's capital and its biggest university city: Complutense, the Politécnica (UPM), the Autónoma (UAM), Carlos III (UC3M), Rey Juan Carlos (URJC) and private schools like IE and Comillas. Madrid is lively, sunny and well connected — but a room in a shared flat now averages about €575 a month, and good rooms near the campuses go fast before September.",
      costOfLiving: "€1,000–€1,300/month (rent, food, transport, phone)",
      heroImage: "/cities/madrid-hero.jpg",
      heroCredit: {
        text: "FouPic · CC BY 2.0",
        url: "https://commons.wikimedia.org/wiki/File:Inicio_de_la_Gran_Via_-_edificio_Metr%C3%B3polis.jpg",
      },
      quickFacts: {
        population: "3.53 million (1 January 2025)",
        averageRent: "€575/mo average for a room in a shared flat (idealista, 2025)",
        languages: "Spanish; English common at IE and in international programs",
        transportScore: "9.4/10",
        safetyScore: "8.2/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "June to September, before the academic year starts in September, with a second wave in January when spring-semester exchange students arrive.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Room prices in Madrid rose again in 2025 to an average of €575 a month (idealista). Rooms in Chamberí, Moncloa and Centro go within days, and many landlords prefer tenants who can show income, a guarantor or a Spanish bank account.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "idealista",
          trustScore: 4.1,
          audience: "Students looking for rooms or whole flats",
          pros: [
            "Spain's largest property portal",
            "Separate section for rooms in shared flats",
            "Price history and area statistics",
          ],
          cons: ["Very competitive in central districts", "Fake listings slip through"],
        },
        {
          name: "Badi",
          trustScore: 3.9,
          audience: "Students looking for flatmates",
          pros: [
            "App built for room rentals",
            "Profiles of the flatmates you'd live with",
            "In-app chat before viewing",
          ],
          cons: ["Listing quality varies", "Popular rooms get many requests"],
        },
        {
          name: "Spotahome",
          trustScore: 3.8,
          audience: "Students booking from abroad",
          pros: [
            "Video tours of properties",
            "Book online before you arrive",
            "Mid-term stays of a semester or a year",
          ],
          cons: ["Booking fee on top of rent", "No in-person viewing before you pay"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "Erasmus and international students",
          pros: [
            "Free to use",
            "Short-term sublets from exchange students",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Watch for the classic pattern: a central flat far below market price, an owner 'abroad' and a request to pay a deposit by transfer or through a fake booking service before you can see it. Never pay before a viewing (in person or by live video) and a written contract.",
        },
        {
          title: "Deposit (fianza) and agency fees",
          text: "For a flat rented as a home, the legal deposit is one month's rent; landlords may ask for at most two more months as an extra guarantee. Since the 2023 housing law, agency and contract-handling fees must be paid by the landlord, not the tenant.",
        },
        {
          title: "Room contracts",
          text: "Renting a single room in a shared flat often falls outside the housing protections of Spain's tenancy law (LAU). Get a written contract that states the rent, what bills are included, the deposit and the notice period.",
        },
        {
          title: "Empadronamiento and NIE",
          text: "Register your address on the city's Padrón (empadronamiento) — you'll need it for public services and many paperwork steps — and get your NIE or EU registration certificate if you stay longer than three months. Check that the landlord allows registration before you sign.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "barcelona",
    name: "Barcelona",
    country: "Spain",
    aliases: ["Barna", "Barcelone", "Barcellona", "Sant Cugat del Vallès", "Esade"],
    rent: "€550–€750",
    risk: "Spain's most expensive rooms and fake listings aimed at newcomers",
    bestFor: "UB, UPC, UPF & ESADE students, beach life, Erasmus",
    dashboard: {
      description:
        "Catalonia's capital and one of Europe's favorite student cities: the Universitat de Barcelona (UB), UPC, UPF and business schools like ESADE — whose Sant Cugat campus, where the CEMS MIM is taught, is about 25 minutes from Plaça de Catalunya by FGC train — with the beach and the mountains both in reach. It is also Spain's most expensive city for a room — about €600 a month on average — and Catalonia now caps rents in tight markets like Barcelona, including rooms.",
      costOfLiving: "€1,050–€1,400/month (rent, food, transport, phone)",
      heroImage: "/cities/barcelona-hero.jpg",
      heroCredit: {
        text: "zenilorac · CC BY 2.0",
        url: "https://commons.wikimedia.org/wiki/File:Vista_de_Barcelona.jpg",
      },
      quickFacts: {
        population: "1.73 million (1 January 2025)",
        averageRent: "€600/mo average for a room in a shared flat (idealista, 2025)",
        languages: "Catalan and Spanish; English common in international programs",
        transportScore: "9.4/10",
        safetyScore: "7.6/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "June to September, before the academic year starts in September, and again in January for spring-semester exchange students.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "At about €600 a month, Barcelona has Spain's highest average room price (idealista, 2025). Supply is tight in Gràcia, Eixample and near the campuses, and some landlords have moved flats to coliving or sales since Catalonia's 2025 rules extended rent caps to rooms and seasonal lets.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "idealista",
          trustScore: 4.1,
          audience: "Students looking for rooms or whole flats",
          pros: [
            "Spain's largest property portal",
            "Separate section for rooms in shared flats",
            "Price history and area statistics",
          ],
          cons: ["Very competitive in central districts", "Fake listings slip through"],
        },
        {
          name: "Badi",
          trustScore: 3.9,
          audience: "Students looking for flatmates",
          pros: [
            "Room-rental app founded in Barcelona",
            "Profiles of the flatmates you'd live with",
            "In-app chat before viewing",
          ],
          cons: ["Listing quality varies", "Popular rooms get many requests"],
        },
        {
          name: "Spotahome",
          trustScore: 3.8,
          audience: "Students booking from abroad",
          pros: [
            "Video tours of properties",
            "Book online before you arrive",
            "Mid-term stays of a semester or a year",
          ],
          cons: ["Booking fee on top of rent", "No in-person viewing before you pay"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "Erasmus and international students",
          pros: [
            "Free to use",
            "Short-term sublets from exchange students",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Barcelona's tight market is a magnet for fake listings: a central flat at a bargain price, an owner who is 'abroad' and a deposit requested by transfer before any viewing. Never pay before a viewing (in person or by live video) and a written contract.",
        },
        {
          title: "Rent caps",
          text: "Barcelona is a stressed housing market, so rents are capped by the official reference index. Under rules Catalonia adopted in 2025, the cap also covers seasonal lets and rooms — the rents of all rooms in a flat together may not exceed the cap for the whole flat. Ask for the index value if a price looks high.",
        },
        {
          title: "Deposit (fianza) and agency fees",
          text: "For a flat rented as a home, the legal deposit is one month's rent, and the landlord must lodge it with the Catalan housing agency (INCASÒL). Since the 2023 housing law, agency and contract-handling fees must be paid by the landlord, not the tenant.",
        },
        {
          title: "Empadronament and NIE",
          text: "Register your address on the city's Padró — you'll need it for public services and much of your paperwork — and get your NIE or EU registration certificate if you stay longer than three months. Appointments can take weeks, so book early and check that the landlord allows registration.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "milan",
    name: "Milan",
    country: "Italy",
    aliases: ["Milano", "Mailand", "Milão", "Milán"],
    rent: "€650–€800",
    risk: "Italy's priciest rooms and unregistered 'in nero' contracts",
    bestFor: "Politecnico, Bocconi, Statale, Cattolica & Bicocca students, design and fashion, career",
    dashboard: {
      description:
        "Italy's economic capital and its biggest student city: the Politecnico, Bocconi, the Università Statale, the Cattolica, Milano-Bicocca, IULM and many design and fashion schools. Milan is international, well connected and full of opportunities — and the most expensive city in Italy for a single room, at around €700 a month.",
      costOfLiving: "€1,100–€1,500/month (rent, food, transport, phone)",
      heroImage: "/cities/milan-hero.jpg",
      heroCredit: {
        text: "kuhnmi · CC BY 2.0",
        url: "https://commons.wikimedia.org/wiki/File:Piazza_del_Duomo_-_kuhnmi.jpg",
      },
      quickFacts: {
        population: "1.37 million (end of 2024)",
        averageRent: "€704/mo average for a single room (Immobiliare.it, August 2026)",
        languages: "Italian; English widely used at Bocconi and the Politecnico",
        transportScore: "9.2/10",
        safetyScore: "7.8/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "July to September, before the academic year starts, and again in January–February for the second semester and incoming exchange students.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "A single room averaged €704 a month in August 2026 — still Italy's highest, though 4% lower than a year before (Immobiliare.it). The center and Porta Nuova pass €800. Many listings are taken within days, and some landlords push for unregistered cash contracts.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "Immobiliare.it",
          trustScore: 4.1,
          audience: "Students looking for rooms or whole flats",
          pros: [
            "Italy's largest property portal",
            "Room listings with neighborhood price data",
            "Many agency-managed listings",
          ],
          cons: ["Agency fees on many flats", "Fake listings slip through"],
        },
        {
          name: "idealista",
          trustScore: 4.0,
          audience: "Students looking for rooms in shared flats",
          pros: [
            "Large section for rooms (stanze)",
            "Alerts for new listings",
            "Price statistics by area",
          ],
          cons: ["Very competitive in student areas", "Scam listings slip through"],
        },
        {
          name: "University residences",
          trustScore: 4.4,
          audience: "Students enrolled at Milan's universities",
          pros: [
            "Run by or with the universities",
            "Below-market prices for scholarship holders",
            "Always a registered address",
          ],
          cons: ["Few places for the number of students", "Apply as soon as you're admitted"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "Erasmus and international students",
          pros: [
            "Free to use",
            "Short-term sublets from exchange students",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "The classic pattern: a central room well below market price, an owner who is 'abroad' and a request to pay a deposit by transfer or through a fake booking site before any viewing. Never pay before a viewing (in person or by live video) and a written contract.",
        },
        {
          title: "Registered contracts only",
          text: "Every lease must be registered with the Agenzia delle Entrate. Avoid 'in nero' cash deals: without a registered contract you have no legal protection and can't register your residence. Students studying away from home can use a special transitional contract (contratto per studenti universitari) of 6 to 36 months.",
        },
        {
          title: "Deposit",
          text: "By law the deposit (deposito cauzionale) can be at most three months' rent. Agree in writing on the condition of the room when you move in, and expect agency fees if you rent through an agency.",
        },
        {
          title: "Codice fiscale and residence",
          text: "You need an Italian tax code (codice fiscale) to sign a contract, and should register your residence at the Comune if you stay longer than three months. Non-EU students also need their permit of stay (permesso di soggiorno), which asks for a valid address.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "rome",
    name: "Rome",
    country: "Italy",
    aliases: ["Roma", "Rom", "Roma Capitale"],
    rent: "€550–€700",
    risk: "Rising room prices and unregistered 'in nero' contracts",
    bestFor: "Sapienza, Roma Tre, Tor Vergata & LUISS students, history and culture",
    dashboard: {
      description:
        "Italy's capital is home to Sapienza — one of Europe's largest universities — plus Roma Tre, Tor Vergata, LUISS, the Cattolica's medical school and international colleges like John Cabot. Rome is big and spread out, so where you live decides your commute. A single room costs about €615 a month on average, and prices rose 7% in a year.",
      costOfLiving: "€950–€1,250/month (rent, food, transport, phone)",
      heroImage: "/cities/rome-hero.jpg",
      heroCredit: {
        text: "Wilfredor · CC0",
        url: "https://commons.wikimedia.org/wiki/File:Colosseum_of_Rome_and_Roman_forum.jpg",
      },
      quickFacts: {
        population: "2.75 million (end of 2024)",
        averageRent: "€615/mo average for a single room (Immobiliare.it, August 2026)",
        languages: "Italian; English common at LUISS, John Cabot and in international programs",
        transportScore: "7.6/10",
        safetyScore: "7.6/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "July to September, before the academic year starts, and again in January–February for the second semester and incoming exchange students.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "A single room averaged €615 a month in August 2026, up 7% in a year; the historic center tops €730 (Immobiliare.it). Short-term tourist lets compete for flats in the center, and metro coverage is thin, so rooms near Sapienza and the metro lines go first.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "Immobiliare.it",
          trustScore: 4.1,
          audience: "Students looking for rooms or whole flats",
          pros: [
            "Italy's largest property portal",
            "Room listings with neighborhood price data",
            "Many agency-managed listings",
          ],
          cons: ["Agency fees on many flats", "Fake listings slip through"],
        },
        {
          name: "idealista",
          trustScore: 4.0,
          audience: "Students looking for rooms in shared flats",
          pros: [
            "Large section for rooms (stanze)",
            "Alerts for new listings",
            "Price statistics by area",
          ],
          cons: ["Very competitive near Sapienza", "Scam listings slip through"],
        },
        {
          name: "DiSCo Lazio residences",
          trustScore: 4.3,
          audience: "Students eligible for Lazio's right-to-study support",
          pros: [
            "Very low cost for eligible students",
            "Residences near the main universities",
            "Always a registered address",
          ],
          cons: ["Income-based eligibility", "Few places; strict deadlines"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "Erasmus and international students",
          pros: [
            "Free to use",
            "Short-term sublets from exchange students",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "The classic pattern: a room near the center well below market price, an owner who is 'abroad' and a request to pay a deposit by transfer or through a fake booking site before any viewing. Never pay before a viewing (in person or by live video) and a written contract.",
        },
        {
          title: "Registered contracts only",
          text: "Every lease must be registered with the Agenzia delle Entrate. Avoid 'in nero' cash deals: without a registered contract you have no legal protection and can't register your residence. Students studying away from home can use a special transitional contract (contratto per studenti universitari) of 6 to 36 months.",
        },
        {
          title: "Deposit",
          text: "By law the deposit (deposito cauzionale) can be at most three months' rent. Agree in writing on the condition of the room when you move in, and expect agency fees if you rent through an agency.",
        },
        {
          title: "Codice fiscale and residence",
          text: "You need an Italian tax code (codice fiscale) to sign a contract, and should register your residence at your municipio's registry office if you stay longer than three months. Non-EU students also need their permit of stay (permesso di soggiorno), which asks for a valid address.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "amsterdam",
    name: "Amsterdam",
    country: "Netherlands",
    aliases: ["Amsterdão", "Ámsterdam", "Amsterdam-Weesp"],
    rent: "€850–€1,100",
    risk: "Extreme shortage, overpriced rooms and rental scams",
    bestFor: "UvA, VU & HvA students, cycling city, international atmosphere",
    dashboard: {
      description:
        "The Netherlands' capital is home to the University of Amsterdam (UvA), the Vrije Universiteit (VU) and the Amsterdam University of Applied Sciences (HvA), with thousands of English-taught programs. Amsterdam is compact, international and best explored by bike — but it has the country's tightest housing market, with rooms averaging about €950 a month.",
      costOfLiving: "€1,400–€1,800/month (rent, food, insurance, phone)",
      heroImage: "/cities/amsterdam-hero.jpg",
      heroCredit: {
        text: "Massimo Catarinella · CC BY-SA 3.0",
        url: "https://commons.wikimedia.org/wiki/File:KeizersgrachtReguliersgrachtAmsterdam.jpg",
      },
      quickFacts: {
        population: "935,000 (1 January 2025)",
        averageRent: "€950/mo average for a room (Kamernet, Q2 2026)",
        languages: "Dutch; English spoken almost everywhere",
        transportScore: "9.4/10",
        safetyScore: "8.0/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "June to September, before the academic year starts, and again in January for the second semester. Many students start looking months ahead and still arrive without a room.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Rooms averaged €950 a month in Q2 2026 (Kamernet) — and many are priced above the legal maximum under the points system. Student housing has long waiting lists, and dozens of people may respond to a single room.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "ROOM.nl",
          trustScore: 4.4,
          audience: "Students in the Amsterdam region",
          pros: [
            "Rooms from housing corporations like DUWO and De Key",
            "Regulated, fair rents",
            "Registration (BRP) always possible",
          ],
          cons: ["Long waiting times", "Register as early as possible"],
        },
        {
          name: "Kamernet",
          trustScore: 3.9,
          audience: "Students looking for rooms in shared houses",
          pros: [
            "The Netherlands' biggest room platform",
            "Many private rooms and sublets",
            "Alerts for new listings",
          ],
          cons: ["Paid subscription to contact landlords", "Many rooms priced above the legal maximum"],
        },
        {
          name: "Pararius",
          trustScore: 3.8,
          audience: "Students renting a whole flat, often with friends",
          pros: [
            "Large offer of flats from agents",
            "English-language site",
            "Detailed listings",
          ],
          cons: ["Expensive", "Landlords often ask for income of 3–4× the rent"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "International and exchange students",
          pros: [
            "Free to use",
            "Short-term sublets from other students",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Amsterdam's shortage makes it the Netherlands' scam capital: a landlord who is 'abroad', keys sent by post or a fake booking platform, and a deposit requested before any viewing. Never pay before you've seen the room (in person or by live video) and signed a contract.",
        },
        {
          title: "Registration (BRP)",
          text: "If you stay longer than four months, you must register your address with the municipality (BRP) to get a citizen service number (BSN) — needed for work, a bank account and health insurance. Avoid rooms where the landlord won't allow registration.",
        },
        {
          title: "Check the legal maximum rent",
          text: "Room rents are capped by the official points system (WWS). Kamernet found that six in ten rooms on its platform are priced too high. Use the Huurcommissie's rent check, and know that the rent tribunal can lower your rent even after you've signed.",
        },
        {
          title: "Deposits, fees and contracts",
          text: "The deposit can be at most two months' basic rent. Agencies working for the landlord may not charge you a fee. Since July 2024 most new leases must be permanent; temporary contracts are only allowed in specific cases, such as student housing.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "rotterdam",
    name: "Rotterdam",
    country: "Netherlands",
    aliases: ["Roterdão", "Róterdam", "R'dam"],
    rent: "€650–€800",
    risk: "Overpriced rooms and scams, though the city enforces rent rules",
    bestFor: "Erasmus University & Hogeschool Rotterdam students, architecture, nightlife",
    dashboard: {
      description:
        "The Netherlands' second city and Europe's biggest port, home to Erasmus University Rotterdam (EUR), Hogeschool Rotterdam, Erasmus MC and arts schools like the Willem de Kooning Academy — with TU Delft 15 minutes away by train. Rotterdam is modern, diverse and cheaper than Amsterdam: the median room cost €710 a month in early 2026.",
      costOfLiving: "€1,150–€1,500/month (rent, food, insurance, phone)",
      heroImage: "/cities/rotterdam-hero.jpg",
      heroCredit: {
        text: "Kristoffer Trolle · CC BY 2.0",
        url: "https://commons.wikimedia.org/wiki/File:Erasmus_bridge_and_Rotterdam_skyline_(21458216300).jpg",
      },
      quickFacts: {
        population: "673,000 (1 January 2025)",
        averageRent: "€710/mo median for a room (Kamernet, Q1 2026)",
        languages: "Dutch; English widely spoken, especially at Erasmus",
        transportScore: "9.0/10",
        safetyScore: "7.6/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "June to September, before the academic year starts, and again in January for the second semester and exchange students.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Rooms are cheaper than in Amsterdam but scarce near Woudestein and in Kralingen and Noord. Many are still priced above the legal maximum — but unlike most Dutch cities, Rotterdam actively enforces the rules and has acted against landlords hundreds of times.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "Student housing (Stadswonen, SSH)",
          trustScore: 4.4,
          audience: "Students enrolled in Rotterdam",
          pros: [
            "Rooms and studios at regulated rents",
            "Short-stay options for international students",
            "Registration (BRP) always possible",
          ],
          cons: ["Waiting times for regular rooms", "Apply as early as possible"],
        },
        {
          name: "Kamernet",
          trustScore: 3.9,
          audience: "Students looking for rooms in shared houses",
          pros: [
            "The Netherlands' biggest room platform",
            "Many private rooms and sublets",
            "Alerts for new listings",
          ],
          cons: ["Paid subscription to contact landlords", "Many rooms priced above the legal maximum"],
        },
        {
          name: "Pararius",
          trustScore: 3.8,
          audience: "Students renting a whole flat, often with friends",
          pros: [
            "Large offer of flats from agents",
            "English-language site",
            "Detailed listings",
          ],
          cons: ["Expensive", "Landlords often ask for income of 3–4× the rent"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "International and exchange students",
          pros: [
            "Free to use",
            "Short-term sublets from other students",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Watch for landlords who are 'abroad', keys sent by post or through a fake booking platform, and deposits requested before any viewing. Never pay before you've seen the room (in person or by live video) and signed a contract.",
        },
        {
          title: "Registration (BRP)",
          text: "If you stay longer than four months, you must register your address with the municipality (BRP) to get a citizen service number (BSN) — needed for work, a bank account and health insurance. Avoid rooms where the landlord won't allow registration.",
        },
        {
          title: "Check the legal maximum rent",
          text: "Room rents are capped by the official points system (WWS). Use the Huurcommissie's rent check: the rent tribunal can lower your rent even after you've signed, and the City of Rotterdam also acts against landlords who overcharge.",
        },
        {
          title: "Deposits, fees and contracts",
          text: "The deposit can be at most two months' basic rent. Agencies working for the landlord may not charge you a fee. Since July 2024 most new leases must be permanent; temporary contracts are only allowed in specific cases, such as student housing.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "london",
    name: "London",
    country: "United Kingdom",
    aliases: ["Londres", "Londra", "Londen", "Londyn"],
    rent: "£800–£1,100",
    risk: "Very high rents, guarantor demands and flatshare scams",
    bestFor: "UCL, Imperial, KCL, LSE & Queen Mary students, career, culture",
    dashboard: {
      description:
        "One of the world's great university cities: UCL, Imperial, King's College, LSE, Queen Mary, City St George's, Goldsmiths and dozens more. London is huge, diverse and full of opportunity — and expensive: a room in inner London now averages over £1,000 a month, so most students trade rent against commute time.",
      costOfLiving: "£1,400–£1,900/month (rent, food, transport, phone)",
      heroImage: "/cities/london-hero.jpg",
      heroCredit: {
        text: "Julian Herzog · CC BY 4.0",
        url: "https://commons.wikimedia.org/wiki/File:Palace_of_Westminster_London_2023_01.jpg",
      },
      quickFacts: {
        population: "9.12 million (mid-2025)",
        averageRent: "£1,002/mo for a room in inner London, £800 in outer London (SpareRoom, Q3 2026)",
        languages: "English",
        transportScore: "9.4/10",
        safetyScore: "7.4/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "July to September, when new students and graduates arrive at the same time; competition eases a little from November to January.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Rooms averaged £1,002 a month in inner London and £800 in outer London in Q3 2026; SW7 near Imperial was the priciest postcode at £1,682 (SpareRoom). Good rooms go within days, and many landlords ask for a UK-based guarantor that international students don't have.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "University halls & student residences",
          trustScore: 4.4,
          audience: "First-year and international students",
          pros: [
            "Bills usually included",
            "No guarantor hassle in many halls",
            "Easy way to meet people",
          ],
          cons: ["Expensive en-suite rooms in private halls", "Limited places; apply early"],
        },
        {
          name: "SpareRoom",
          trustScore: 4.1,
          audience: "Students looking for rooms in flatshares",
          pros: [
            "The UK's biggest flatshare site",
            "Flatmate profiles and video viewings",
            "Alerts for new rooms",
          ],
          cons: ["Paid boost to contact some listings early", "Scam listings slip through"],
        },
        {
          name: "Rightmove",
          trustScore: 3.9,
          audience: "Groups renting a whole flat together",
          pros: [
            "The UK's largest property portal",
            "Most letting agents list here",
            "Detailed search filters",
          ],
          cons: ["Agents often require references and a guarantor", "Very fast-moving market"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "International and exchange students",
          pros: [
            "Free to use",
            "Short-term sublets from other students",
            "Direct contact with flatmates",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Watch for 'landlords' who are abroad, refuse viewings and ask for a deposit by bank transfer to hold the room. Never pay before you've seen the room (in person or by live video) and checked that the landlord or agent is real.",
        },
        {
          title: "Deposits",
          text: "Your deposit can be at most five weeks' rent (where annual rent is under £50,000), and a holding deposit at most one week's rent. The landlord must protect your deposit in a government-approved scheme within 30 days and tell you which one.",
        },
        {
          title: "Renters' Rights Act",
          text: "Since 1 May 2026, most private tenancies in England run month to month with no fixed end date, no-fault evictions are abolished, and landlords may not accept bids above the advertised rent or more than one month's rent in advance. Student houses (HMOs) have a special possession ground for the end of the academic year.",
        },
        {
          title: "Right to Rent and council tax",
          text: "Landlords must check your right to rent before you move in — international students usually prove it with a share code. Full-time students are exempt from council tax: ask your university for a certificate and send it to your borough.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "stockholm",
    name: "Stockholm",
    country: "Sweden",
    aliases: ["Estocolmo", "Stoccolma", "Sztokholm"],
    rent: "SEK 5,000–9,000",
    risk: "Years-long housing queues, illegal sublets and rental scams",
    bestFor: "KTH, Stockholm University, KI & SSE students, nature, innovation",
    dashboard: {
      description:
        "Sweden's capital spreads across 14 islands and is home to KTH, Stockholm University, Karolinska Institutet, the Stockholm School of Economics and Konstfack. Life is green, safe and English-friendly — but first-hand contracts take years in the queue, so most students start in a student corridor or a sublet (andrahand), where a one-room flat averaged about 9,500 kr a month in 2025.",
      costOfLiving: "SEK 11,000–15,000/month (rent, food, transport, phone)",
      heroImage: "/cities/stockholm-hero.jpg",
      heroCredit: {
        text: "Julian Herzog · CC BY 4.0",
        url: "https://commons.wikimedia.org/wiki/File:Riddarholmen_Stockholm_2016_01.jpg",
      },
      quickFacts: {
        population: "999,200 (end of 2025)",
        averageRent: "SEK 9,540/mo average for a sublet one-room flat (Qasa, 2025)",
        languages: "Swedish; English spoken almost everywhere",
        transportScore: "9.2/10",
        safetyScore: "8.0/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "June to August, before the autumn semester starts in late August, and again in December–January for the spring semester.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "A sublet one-room flat averaged SEK 9,540 a month in Stockholm municipality and SEK 14,000 in the inner city in 2025 (Qasa), and the number of advertised sublets fell 18% in early 2026. First-hand rental contracts take many years in the city's housing queue, and even SSSB corridor rooms usually need about a year of queue time.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "SSSB",
          trustScore: 4.5,
          audience: "Students at Stockholm's universities",
          pros: [
            "Stockholm's largest student housing provider",
            "Corridor rooms from about SEK 3,800–5,200",
            "First-hand contracts at fair rents",
          ],
          cons: ["Queue time — join the queue as early as possible", "Membership in a student union needed to keep earning queue days"],
        },
        {
          name: "Qasa",
          trustScore: 4.0,
          audience: "Students looking for sublets (andrahand)",
          pros: [
            "Sweden's largest marketplace for rental homes",
            "Verified users and digital contracts",
            "Rent paid through the platform",
          ],
          cons: ["Service fee on top of rent", "Heavy competition for each listing"],
        },
        {
          name: "Bostadsförmedlingen",
          trustScore: 4.2,
          audience: "Anyone planning to stay in Stockholm long term",
          pros: [
            "The city's official housing queue",
            "First-hand contracts at regulated rents",
            "Includes some youth and student flats",
          ],
          cons: ["Queue times of many years for central flats", "Annual queue fee"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "International and exchange students",
          pros: [
            "Free to use",
            "Short-term sublets from other students",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Stockholm's shortage attracts fake sublets: a central flat at a low price, an owner who is 'abroad' and a deposit requested before any viewing. Never pay before you've seen the home (in person or by live video), met the person and signed a contract.",
        },
        {
          title: "Illegal sublets",
          text: "To sublet a rental flat (hyresrätt), the tenant needs the landlord's approval; to rent out a cooperative flat (bostadsrätt), the owner needs the housing association's approval. Ask for proof — without it, you can be forced to move out at short notice.",
        },
        {
          title: "Check the rent",
          text: "Sublet rents must be reasonable: for a rental flat, roughly the first-hand rent plus a surcharge if it's furnished. If you've paid too much, you can apply to the Rent Tribunal (Hyresnämnden) to get money back, even after moving out — within the legal time limit.",
        },
        {
          title: "Personnummer and registration",
          text: "If you'll stay a year or more, register with the Swedish Tax Agency (Skatteverket) to get a personnummer — needed for BankID, a bank account and many services. Shorter stays usually only get a coordination number, which makes daily life harder, so plan ahead.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "vienna",
    name: "Vienna",
    country: "Austria",
    aliases: ["Wien", "Viena", "Vienne", "Wiedeń", "Bécs"],
    rent: "€500–€700",
    risk: "Rising private rents, dorm waiting lists and rental scams",
    bestFor: "University of Vienna, TU Wien, WU, MedUni & BOKU students, culture, quality of life",
    dashboard: {
      description:
        "Austria's capital is Central Europe's biggest student city: the University of Vienna, TU Wien, WU, the Medical University, BOKU, the University of Applied Arts and several universities of applied sciences. Vienna regularly tops quality-of-life rankings and has a large regulated rental sector — but private rooms for students are getting pricier, at around €620 a month for a room in a shared flat.",
      costOfLiving: "€1,000–€1,350/month (rent, food, transport, phone)",
      heroImage: "/cities/vienna-hero.jpg",
      heroCredit: {
        text: "Guido Radig · CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File:Karlskirche_in_Wien_mit_Teich.JPG",
      },
      quickFacts: {
        population: "2.04 million (1 January 2026)",
        averageRent: "€620/mo for a private room in a shared flat (HousingAnywhere, 2026)",
        languages: "German (Viennese accent); English common at universities",
        transportScore: "9.6/10",
        safetyScore: "8.6/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "August to early October, before the winter semester starts on 1 October, and again in January–February for the summer semester starting in March.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Vienna's large municipal and cooperative housing stock keeps many rents low, but most of it is hard for newcomers to access. Students rely on dorms with waiting lists or the private WG market, where a room costs around €620 a month in 2026 (HousingAnywhere).",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "Student dorms (Studentenheime)",
          trustScore: 4.5,
          audience: "Students enrolled at Vienna's universities",
          pros: [
            "Many non-profit operators across the city",
            "Furnished rooms with bills included",
            "Registration (Meldezettel) always possible",
          ],
          cons: ["Waiting lists before the winter semester", "Apply months ahead"],
        },
        {
          name: "WG-Gesucht",
          trustScore: 4.1,
          audience: "Students looking for shared flats (WGs)",
          pros: [
            "The main platform for WG rooms in Vienna",
            "Direct contact with flatmates",
            "Many short-term sublets",
          ],
          cons: ["Competitive in popular districts", "Scam listings slip through"],
        },
        {
          name: "willhaben",
          trustScore: 3.9,
          audience: "Students renting a whole flat",
          pros: [
            "Austria's largest classifieds site",
            "Many flats from private landlords and agents",
            "Detailed filters by district",
          ],
          cons: ["Mostly unfurnished flats", "Fake listings slip through"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "International and exchange students",
          pros: [
            "Free to use",
            "Short-term sublets from other students",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Watch for a cheap central flat, an owner who is 'abroad' and a deposit requested by transfer or through a fake booking service before any viewing. Never pay before you've seen the room (in person or by live video) and signed a contract.",
        },
        {
          title: "Registration (Meldezettel)",
          text: "You must register your address within three days of moving in. EU citizens staying longer than three months also need a registration certificate (Anmeldebescheinigung) within four months. Make sure your landlord allows registration.",
        },
        {
          title: "Rent rules",
          text: "In many older buildings, rents are capped under the Tenancy Act (Mietrechtsgesetz), and fixed-term leases must be discounted. Fixed-term contracts must normally run at least three years, but tenants may give notice after one year. The city's arbitration board (Schlichtungsstelle) can check whether your rent is legal.",
        },
        {
          title: "Deposits and agency fees",
          text: "Deposits (Kaution) of up to three months' rent are common; get a written receipt. Since July 2023, whoever hires the estate agent pays them, so tenants usually no longer pay agency fees.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "prague",
    name: "Prague",
    country: "Czech Republic",
    aliases: ["Praha", "Prag", "Praga"],
    rent: "CZK 9,000–13,000",
    risk: "Fast-rising rents, extra service charges and rental scams",
    bestFor: "Charles University, CTU, VŠE & CZU students, history, nightlife",
    dashboard: {
      description:
        "The Czech capital is home to Charles University — founded in 1348 — the Czech Technical University (CTU), the Prague University of Economics and Business (VŠE), the Czech University of Life Sciences and several private international schools. Prague is beautiful, central and still cheaper than most Western capitals, but rents have climbed fast: a room in a shared flat now costs around CZK 10,000–11,000 a month.",
      costOfLiving: "CZK 18,000–24,000/month (rent, food, transport, phone)",
      heroImage: "/cities/prague-hero.jpg",
      heroCredit: {
        text: "Moyan Brenn · CC BY 2.0",
        url: "https://commons.wikimedia.org/wiki/File:Prague_(6365119737).jpg",
      },
      quickFacts: {
        population: "1.41 million (end of 2025)",
        averageRent: "CZK 10,000–11,000/mo for a room in a shared flat (2025)",
        languages: "Czech; English common among young people and at universities",
        transportScore: "9.4/10",
        safetyScore: "8.4/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "July to September, before the winter semester starts in late September or early October, and again in January–February for the summer semester.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Rooms in shared flats cost around CZK 10,000–11,000 a month in 2025, and fewer flats are on offer than in previous years. Dorm places are limited — Charles University and CTU dorms range from about CZK 2,800 to 8,400 a month — so apply as soon as you're admitted.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "University dorms (koleje)",
          trustScore: 4.5,
          audience: "Students at Prague's public universities",
          pros: [
            "Far below market rents",
            "Run by the universities",
            "Address registration handled for you",
          ],
          cons: ["Limited places; apply early", "Shared rooms are common"],
        },
        {
          name: "Sreality.cz",
          trustScore: 4.0,
          audience: "Students renting a flat or room",
          pros: [
            "The Czech Republic's largest property portal",
            "Huge choice of flats across Prague",
            "Detailed filters by district",
          ],
          cons: ["Many agency listings with commission", "Mostly in Czech"],
        },
        {
          name: "Bezrealitky",
          trustScore: 4.0,
          audience: "Students who want to rent directly from owners",
          pros: [
            "Listings directly from owners",
            "No agency commission",
            "Rooms and flatshares included",
          ],
          cons: ["Popular listings go fast", "Check contracts carefully"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "International and exchange students",
          pros: [
            "Free to use",
            "Short-term sublets from other students",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Watch for a cheap central flat, an owner who is 'abroad' and a deposit requested by transfer or through a fake booking service before any viewing. Never pay before you've seen the room (in person or by live video) and signed a contract.",
        },
        {
          title: "Rent plus service charges",
          text: "Prices are often listed as rent plus 'poplatky' — service charges and energy paid on top. Ask for the total monthly cost, and note that charges are settled once a year, which can mean an extra bill.",
        },
        {
          title: "Deposits and agency fees",
          text: "The deposit (jistota) can be at most three months' rent and must be returned when you move out, minus any justified claims. Agencies often charge a commission of about one month's rent — ask before you view.",
        },
        {
          title: "Registering with the foreign police",
          text: "Foreigners must report their address in the Czech Republic — EU citizens within 30 days if staying longer, non-EU citizens within three working days. Dorms and hotels often do this for you; in a private flat, check who will.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "frankfurt",
    name: "Frankfurt",
    country: "Germany",
    aliases: ["Frankfurt am Main", "Francfort", "Francoforte", "Fráncfort"],
    rent: "€600–€750",
    risk: "High WG prices, scarce dorm places and rental scams",
    bestFor: "Goethe University, Frankfurt UAS & Frankfurt School students, finance, career",
    dashboard: {
      description:
        "Germany's financial capital is home to Goethe University with its Westend, Bockenheim, Riedberg and Niederrad campuses, the Frankfurt University of Applied Sciences, the Frankfurt School of Finance & Management, the Städelschule and the HfMDK. Frankfurt is compact, international and well connected — and one of Germany's pricier student cities, with WG rooms at a median of €630 a month.",
      costOfLiving: "€1,150–€1,500/month (rent, food, transport, insurance)",
      heroImage: "/cities/frankfurt-hero.jpg",
      heroCredit: {
        text: "Norbert Nagel · CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File:Frankfurt_Skyline_with_river_Main_2014.jpg",
      },
      quickFacts: {
        population: "782,000 (end of 2024, city register)",
        averageRent: "€630/mo median for a WG room (winter 2026/27)",
        languages: "German; English widely used in business and at Goethe University",
        transportScore: "9.2/10",
        safetyScore: "7.8/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "August to October and again in March–April, ahead of the winter and summer semesters.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "WG rooms in Frankfurt had a median asking rent of €630 in winter 2026/27, well above the national average of about €510 (WG-Gesucht/MMI). Rooms near the Westend campus, in Bockenheim and the Nordend go fast, and landlords often prefer tenants with German income or guarantors.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "Studierendenwerk Frankfurt am Main",
          trustScore: 4.5,
          audience: "Students enrolled at Frankfurt's universities",
          pros: [
            "Dorms across the city, many near the campuses",
            "Far below market rents",
            "Registration (Anmeldung) always possible",
          ],
          cons: ["Waiting lists at semester start", "Apply as soon as you're admitted"],
        },
        {
          name: "WG-Gesucht",
          trustScore: 4.1,
          audience: "Students looking for shared flats (WGs)",
          pros: [
            "Germany's largest WG platform",
            "Many sublets during semester breaks",
            "Direct contact with flatmates",
          ],
          cons: ["Competitive in popular areas", "Scam listings slip through"],
        },
        {
          name: "ImmoScout24",
          trustScore: 3.8,
          audience: "Long-term renters",
          pros: [
            "Largest flat listing portal in Germany",
            "Many unfurnished apartments",
            "Detailed filters",
          ],
          cons: ["Requires SCHUFA, income proof and German documents", "Expensive and heavily contested"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "Incoming and international students",
          pros: [
            "Free to use",
            "Short-term sublets from exchange students",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Frankfurt's high prices attract fake listings: a cheap flat near the center, an owner 'abroad', and a request to pay through a fake booking or key-delivery service. Never pay before a viewing and a signed contract.",
        },
        {
          title: "Registration (Anmeldung)",
          text: "You must register your address within 14 days of moving in, with a confirmation from the landlord (Wohnungsgeberbestätigung). Make sure sublets allow registration — you'll need it for a tax ID, bank account and residence permit.",
        },
        {
          title: "Deposits and rent caps",
          text: "The deposit (Kaution) may be at most three months' net cold rent and can be paid in three installments. The rent brake (Mietpreisbremse) applies in Frankfurt, but furnished and temporary lets are often far above it.",
        },
        {
          title: "Apply for dorms early",
          text: "Apply to the Studierendenwerk as soon as you have your admission — places near the campuses fill up before the winter semester. Until then, temporary sublets and WG rooms in outer districts are the realistic options.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "brussels",
    name: "Brussels",
    country: "Belgium",
    aliases: ["Bruxelles", "Brussel", "Bruselas", "Bruxelas", "Bruksela"],
    rent: "€600–€800",
    risk: "Belgium's priciest student rooms and rental scams",
    bestFor: "ULB, VUB, UCLouvain Saint-Louis & KU Leuven Brussels students, EU careers",
    dashboard: {
      description:
        "Belgium's bilingual capital and the heart of the EU is home to the French-speaking ULB, the Dutch-speaking VUB, UCLouvain Saint-Louis, KU Leuven's Brussels campuses and many university colleges. Brussels is international, central and well connected — but it's by far Belgium's most expensive student city, with a student room ('kot') averaging €600–€695 a month.",
      costOfLiving: "€1,050–€1,400/month (rent, food, transport, phone)",
      heroImage: "/cities/brussels-hero.jpg",
      heroCredit: {
        text: "Edison McCullen · CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File:Grand-Place_de_Bruxelles_en_heure_bleue.jpg",
      },
      quickFacts: {
        population: "1.26 million in the Brussels-Capital Region (1 January 2026)",
        averageRent: "€600–€695/mo for a student room, utilities included (Kotkompas, 2025)",
        languages: "French and Dutch; English widely spoken",
        transportScore: "8.8/10",
        safetyScore: "7.4/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "May to September, before the academic year starts in mid-September, and again in January–February for the second semester and Erasmus students.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "A student room costs €600 a month with shared facilities and €695 with a private bathroom; studios average €795, utilities included (Kotkompas 2025). Supply is short, many international students and interns compete for the same rooms, and Brussels doubled its tax on furnished rentals.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "University housing services",
          trustScore: 4.5,
          audience: "ULB, VUB and other Brussels students",
          pros: [
            "University residences near the campuses",
            "Lists of vetted private rooms",
            "Help with student lease questions",
          ],
          cons: ["Limited places", "Apply early in spring"],
        },
        {
          name: "Immoweb",
          trustScore: 4.0,
          audience: "Students renting a room or a flat",
          pros: [
            "Belgium's largest property portal",
            "Rooms, studios and flatshares",
            "Filters by municipality",
          ],
          cons: ["Very competitive", "Fake listings slip through"],
        },
        {
          name: "Spotahome",
          trustScore: 3.8,
          audience: "International students booking from abroad",
          pros: [
            "Video tours of properties",
            "Book online before you arrive",
            "Mid-term stays of a semester or a year",
          ],
          cons: ["Booking fee on top of rent", "No in-person viewing before you pay"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "Erasmus and international students",
          pros: [
            "Free to use",
            "Short-term sublets from other students",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Watch for a cheap central room, an owner who is 'abroad' and a deposit requested by transfer or through a fake booking site before any viewing. Never pay before you've seen the room (in person or by live video) and signed a contract.",
        },
        {
          title: "Student leases",
          text: "Brussels has a dedicated student lease (bail étudiant / studentenhuurovereenkomst) with rules adapted to the academic year. Make sure your contract is written, states the rent and charges, and is registered by the landlord.",
        },
        {
          title: "Rental deposit",
          text: "The rental guarantee can be at most two months' rent when placed in a blocked bank account in your name — never pay it in cash to the landlord. Do a written check-in inventory (état des lieux) to get it back.",
        },
        {
          title: "Register at your municipality",
          text: "Register at your commune within eight working days of moving in; a local police officer usually visits to confirm your address. You'll need this for your residence card if you stay more than three months.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "dublin",
    name: "Dublin",
    country: "Ireland",
    aliases: ["Baile Átha Cliath", "Dublín", "Dublino"],
    rent: "€800–€1,100",
    risk: "Severe shortage, very high rents and frequent rental scams",
    bestFor: "Trinity, UCD, DCU & TU Dublin students, tech careers, English-speaking",
    dashboard: {
      description:
        "Ireland's capital is home to Trinity College Dublin, University College Dublin (UCD), Dublin City University (DCU), TU Dublin, the RCSI and several private colleges — and to Europe's headquarters of many tech companies. Dublin is friendly, English-speaking and lively, but it has one of Europe's tightest rental markets: a room in a shared house costs roughly €770 a month on average, and well over €1,000 in popular areas.",
      costOfLiving: "€1,300–€1,750/month (rent, food, transport, phone)",
      heroImage: "/cities/dublin-hero.jpg",
      heroCredit: {
        text: "Sean MacEntee · CC BY 2.0",
        url: "https://commons.wikimedia.org/wiki/File:Sunshine_on_the_Ha%27penny_Bridge,_Dublin_(14350608541).jpg",
      },
      quickFacts: {
        population: "1.46 million in County Dublin (Census 2022)",
        averageRent: "€769/mo estimated average for a room in a shared house (RTB-based, 2026)",
        languages: "English; Irish on signs and official documents",
        transportScore: "7.6/10",
        safetyScore: "7.6/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "June to September, before the academic year starts in September; January brings a smaller wave of exchange students.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Rooms in shared houses average around €770 a month (2026 estimate based on Residential Tenancies Board data), but rooms near Trinity, in Rathmines or close to UCD regularly exceed €1,000. Supply is very limited, viewings attract dozens of people, and many students turn to digs — renting a room in a family home.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "On-campus & student residences",
          trustScore: 4.4,
          audience: "First-year and international students",
          pros: [
            "Rooms run by the universities or purpose-built providers",
            "Close to campus, bills often included",
            "Safe, managed buildings",
          ],
          cons: ["Expensive — often €1,000+ a month", "Limited places; apply early"],
        },
        {
          name: "Daft.ie",
          trustScore: 4.0,
          audience: "Students looking for rooms or houses",
          pros: [
            "Ireland's largest property site",
            "Separate section for shared rooms",
            "Alerts for new listings",
          ],
          cons: ["Extremely competitive", "Scam listings slip through"],
        },
        {
          name: "Digs (Rent-a-Room)",
          trustScore: 4.0,
          audience: "Students happy to live with a host family",
          pros: [
            "Often cheaper than a shared house",
            "Bills and sometimes meals included",
            "Many colleges run digs schemes",
          ],
          cons: ["House rules and less independence", "Fewer legal protections than a tenancy"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "International and exchange students",
          pros: [
            "Free to use",
            "Short-term sublets from other students",
            "Direct contact with flatmates",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Dublin's shortage makes it a scam hotspot: a landlord who is 'abroad', keys sent by post, and a deposit requested by transfer before any viewing. Never pay before you've seen the room in person or by live video and checked who you're dealing with.",
        },
        {
          title: "Deposits and advance rent",
          text: "For a standard tenancy, the deposit can be at most one month's rent and rent in advance at most one month, so nobody can ask for more than two months' rent to secure a room. Student-specific accommodation can accept more rent in advance if you choose.",
        },
        {
          title: "Tenancy or licence?",
          text: "Renting a room in the owner's own home (digs / Rent-a-Room) is a licence, not a tenancy, so the Residential Tenancies Board can't resolve disputes. In a regular tenancy, ask your landlord to register it with the RTB and keep written records of all payments.",
        },
        {
          title: "Rent controls",
          text: "Rent controls now apply nationwide, and a new rent-control system covers tenancies created from 1 March 2026. If you think a rent increase or a new rent breaks the rules, you can check with the RTB.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "warsaw",
    name: "Warsaw",
    country: "Poland",
    aliases: ["Warszawa", "Varsovia", "Varsóvia", "Varsovie", "Warschau"],
    rent: "PLN 1,200–1,800",
    risk: "Extra fees on top of rent, strict lease types and rental scams",
    bestFor: "University of Warsaw, Warsaw University of Technology, SGH & Kozminski students, value, career",
    dashboard: {
      description:
        "Poland's capital is its biggest student city: the University of Warsaw, the Warsaw University of Technology, SGH Warsaw School of Economics, the Medical University, SGGW, Kozminski University, SWPS and many more. Warsaw is dynamic, safe and far cheaper than Western capitals — a room averages around PLN 1,300 a month — though prices in the center are much higher.",
      costOfLiving: "PLN 3,200–4,500/month (rent, food, transport, phone)",
      heroImage: "/cities/warsaw-hero.jpg",
      heroCredit: {
        text: "Quintin Soloviev · CC BY 4.0",
        url: "https://commons.wikimedia.org/wiki/File:Skyline_of_Warsaw,_Poland_(cropped).jpg",
      },
      quickFacts: {
        population: "1.87 million (end of 2025)",
        averageRent: "PLN 1,300/mo average for a room (Otodom, July 2026)",
        languages: "Polish; English common among students and young people",
        transportScore: "9.0/10",
        safetyScore: "8.6/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "August and September, before the academic year starts on 1 October, and again in February for the summer semester.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "A room averaged about PLN 1,300 a month in July 2026 (Otodom), but central rooms often cost PLN 1,800 or more. Many listings show the rent without the administrative fee (czynsz) and utilities, and some landlords only offer an 'occasional lease' that is hard for international students to sign.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "University dorms (akademiki)",
          trustScore: 4.4,
          audience: "Students at Warsaw's public universities",
          pros: [
            "Far below market rents",
            "Run by the universities",
            "Registration handled for you",
          ],
          cons: ["Often shared rooms", "Limited places for international students"],
        },
        {
          name: "Otodom",
          trustScore: 4.0,
          audience: "Students renting a room or flat",
          pros: [
            "Poland's largest property portal",
            "Rooms and flats across all districts",
            "Detailed filters",
          ],
          cons: ["Many agency listings with commission", "Mostly in Polish"],
        },
        {
          name: "OLX",
          trustScore: 3.6,
          audience: "Students looking for cheaper rooms",
          pros: [
            "Huge number of private room offers",
            "Direct contact with owners",
            "Fast-moving market",
          ],
          cons: ["Little verification", "Scam listings slip through"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "Erasmus and international students",
          pros: [
            "Free to use",
            "Short-term sublets from other students",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Watch for a cheap central flat, an owner who is 'abroad' and a deposit requested by transfer before any viewing. Never pay before you've seen the room (in person or by live video) and signed a written contract.",
        },
        {
          title: "The total monthly cost",
          text: "Listings often quote rent plus the building's administrative fee (czynsz administracyjny) and utilities (media) separately. Ask for the full monthly total in writing before you agree.",
        },
        {
          title: "Occasional leases and deposits",
          text: "Some landlords use an 'occasional lease' (najem okazjonalny), which requires a notarial statement and the address of somewhere you could move to if evicted — often impossible for newcomers. Deposits are legally capped (at 6 months' rent for occasional leases), but 1–2 months is usual; get a written receipt.",
        },
        {
          title: "Registering your stay",
          text: "Foreigners staying longer than 30 days must register their address (zameldowanie) at the city office, using the lease and the landlord's consent. EU citizens staying longer than three months must also register their residence with the Mazovian Voivodeship Office.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "budapest",
    name: "Budapest",
    country: "Hungary",
    aliases: ["Budapeszt", "Budapeste", "Budapeŝto"],
    rent: "HUF 110,000–180,000",
    risk: "Fast-rising rents, extra utility costs and rental scams",
    bestFor: "ELTE, BME, Corvinus, Semmelweis & CEU students, nightlife, value",
    dashboard: {
      description:
        "Hungary's capital straddles the Danube — hilly Buda on one side, lively Pest on the other — and hosts ELTE, BME (Budapest University of Technology and Economics), Corvinus, Semmelweis University with its large international medical programs, CEU and more. Budapest is beautiful and affordable by Western standards, but rents have climbed quickly: rooms in the inner districts now rarely cost less than HUF 100,000 a month.",
      costOfLiving: "HUF 280,000–400,000/month (rent, food, transport, phone)",
      heroImage: "/cities/budapest-hero.jpg",
      heroCredit: {
        text: "Pierre Blaché · CC0",
        url: "https://commons.wikimedia.org/wiki/File:Hungarian_Parliament_Building_2023-9.jpg",
      },
      quickFacts: {
        population: "1.69 million (1 January 2025)",
        averageRent: "HUF 100,000+/mo for a room in the inner districts (2025)",
        languages: "Hungarian; English common among students and young people",
        transportScore: "9.0/10",
        safetyScore: "8.2/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "Late July to September, after the Hungarian university admissions results and before the semester starts in September, and again in January–February.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Rooms in the inner districts rarely go for less than HUF 100,000 a month (Rentigo, 2025), and whole flats in the central districts often cost HUF 300,000 or more. Many international students arrive at the same time each September, and listings often leave out utilities (rezsi) and the building's common charge.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "University dorms (kollégium)",
          trustScore: 4.3,
          audience: "Students at Budapest's universities",
          pros: [
            "Far below market rents",
            "Run by or with the universities",
            "Address registration handled for you",
          ],
          cons: ["Limited places, often shared rooms", "Apply as soon as you're admitted"],
        },
        {
          name: "ingatlan.com",
          trustScore: 4.0,
          audience: "Students renting a flat or room",
          pros: [
            "Hungary's largest property portal",
            "Flats in every district",
            "Price and area filters",
          ],
          cons: ["Mostly whole flats", "Mostly in Hungarian"],
        },
        {
          name: "alberlet.hu",
          trustScore: 3.8,
          audience: "Students looking for rooms and flatshares",
          pros: [
            "Dedicated rental site",
            "Rooms in shared flats",
            "Direct contact with landlords",
          ],
          cons: ["Listing quality varies", "Popular rooms go fast"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "Erasmus and international students",
          pros: [
            "Free to use",
            "Short-term sublets from other students",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Watch for a cheap central flat, an owner who is 'abroad' and a deposit requested by transfer before any viewing. Never pay before you've seen the room (in person or by live video) and signed a written contract.",
        },
        {
          title: "Rent plus utilities",
          text: "Many listings quote rent without utilities (rezsi) and the building's common charge (közös költség). Ask for the full monthly total and how utilities are split before you sign.",
        },
        {
          title: "Deposit and handover",
          text: "Deposits (kaució) are usually one to two months' rent. Sign a written contract and a handover protocol listing the flat's condition and meter readings, so you can get the deposit back.",
        },
        {
          title: "Address registration",
          text: "Register your address at a government office (kormányablak) with your lease and the owner's consent. EU citizens staying longer than three months also need a registration certificate from the immigration authority — check that your landlord allows registration.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "kolkata",
    name: "Kolkata",
    country: "India",
    aliases: ["Calcutta", "IIM Calcutta", "IIMC", "Indian Institute of Management Calcutta", "Joka"],
    rent: "₹7,000–₹12,000",
    risk: "Broker fees, deposits and long trips from Joka to the city",
    bestFor: "IIM Calcutta (CEMS), Joka, Behala and south Kolkata",
    dashboard: {
      description:
        "Kolkata is home to IIM Calcutta — India's CEMS school — whose green, lakeside campus lies at Joka on the south-western edge of the city. IIM Calcutta houses its students, including exchange students, in campus hostels; the CEMS fact sheet lists accommodation at about €300 for the whole term. Students who live off campus look in Joka and Behala, close to the campus and the Purple Line metro, or in south Kolkata around Jadavpur, Ballygunge and Gariahat for city life with a longer trip.",
      costOfLiving: "₹20,000–35,000/month off campus (rent, food, transport, phone)",
      heroImage: "/cities/kolkata-hero.jpg",
      heroCredit: {
        text: "Vyacheslav Argenberg · CC BY 4.0",
        url: "https://commons.wikimedia.org/wiki/File:Victoria_Memorial_and_Gardens,_Kolkata,_India.jpg",
      },
      quickFacts: {
        population: "4,496,694 in the Kolkata Municipal Corporation (2011 census, the latest)",
        averageRent: "One-bedroom flats in mid-range areas often ₹8,000–15,000/mo (2026 relocation guides)",
        languages: "Bengali, Hindi and English; English is used at IIM Calcutta",
        transportScore: "6.4/10",
        safetyScore: "7.2/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "June to July, when Indian universities start their academic year, and around the start of each IIM Calcutta term. Furnished rooms and PG homes near metro stations go first.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Joka is far from central Kolkata, and roads into the city are congested, so most exchange students stay on campus and travel in for weekends. Off campus, landlords often ask for several months' deposit and a local reference, and many flats are let through brokers who charge a fee.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "IIM Calcutta campus hostels",
          trustScore: 4.7,
          audience: "IIM Calcutta students, including CEMS exchange students",
          pros: [
            "On campus, next to classes",
            "Single rooms for exchange students",
            "Low cost for the whole term",
          ],
          cons: ["Simple rooms", "Far from central Kolkata"],
        },
        {
          name: "NoBroker, MagicBricks and 99acres",
          trustScore: 3.9,
          audience: "Students renting a flat or PG room",
          pros: [
            "India's largest property portals",
            "Filters by area, price and furnishing",
            "NoBroker lists flats without a broker fee",
          ],
          cons: ["Long-term leases are the norm", "Listings aren't always current"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "International and exchange students",
          pros: [
            "Free to use",
            "Rooms in shared flats and sublets",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Never pay a token amount or deposit before seeing the flat and meeting the owner. Be wary of 'owners' who send a QR code to pay a booking fee, and check that the person renting it out is the owner or a known broker.",
        },
        {
          title: "Deposit and agreement",
          text: "Deposits of one to three months' rent are common. Insist on a written rent agreement that states the rent, the deposit, the notice period and what's included, and photograph the flat at move-in.",
        },
        {
          title: "Utilities",
          text: "Electricity is often billed separately by meter, and power cuts and monsoon waterlogging affect some areas. Ask about power backup, water supply and whether the street floods.",
        },
        {
          title: "Safety",
          text: "Kolkata is considered one of India's safer big cities, but pickpocketing happens in crowded areas. Use app-based cabs late at night and prefer buildings with a caretaker or security.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "tel-aviv",
    name: "Tel Aviv",
    country: "Israel",
    aliases: ["Tel Aviv-Yafo", "Tel Aviv-Jaffa", "Jaffa", "Yafo", "Ramat Aviv", "Tel Aviv University", "TAU", "Coller School of Management", "Coller"],
    rent: "₪3,000–₪5,000",
    risk: "High rents, deposits and guarantees, and checking for a shelter",
    bestFor: "Tel Aviv University and its Coller School of Management, Ramat Aviv, the Old North and Florentin",
    dashboard: {
      description:
        "Tel Aviv is home to Tel Aviv University, Israel's largest university, whose Coller School of Management sits on the Ramat Aviv campus north of the Yarkon River. TAU has dorms next to campus (Einstein) and a short walk away (Broshim), but Coller says it has very limited on-campus housing for exchange students, so most rent a room in a shared flat. Ramat Aviv and Afeka are within walking distance of class; the Old North, the city centre and Florentin are a bus, bike or train ride away.",
      costOfLiving: "₪6,500–9,500/month (rent, food, transport, phone)",
      heroImage: "/cities/tel-aviv-hero.jpg",
      heroCredit: {
        text: "Ynhockey · CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File:Tel_Aviv_Skyline_02.jpg",
      },
      quickFacts: {
        population: "About 495,000 in Tel Aviv-Yafo (Central Bureau of Statistics, end of 2024)",
        averageRent: "₪7,351/mo average for a rented home in Tel Aviv (Central Bureau of Statistics, Q1 2026)",
        languages: "Hebrew; English is widely spoken, and Arabic is spoken in Jaffa",
        transportScore: "7.2/10",
        safetyScore: "7.0/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "August to October before the academic year starts, and February before the spring semester. Furnished rooms near campus and in the Old North go first — Coller advises setting aside two to three weeks for flat-hunting.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Tel Aviv is Israel's most expensive rental market, and rents keep rising. Flats are often unfurnished, landlords may ask for a guarantor or a bank guarantee, and many tenants now look for a flat with a safe room (mamad) or a shelter in the building, which pushes those rents up.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "Tel Aviv University dorms",
          trustScore: 4.4,
          audience: "TAU International students; exchange students only if places are available",
          pros: [
            "Einstein dorms next to campus, Broshim a short walk away",
            "Contracts in English, payable from abroad for program-specific contracts",
            "No Israeli bank account needed for program-specific contracts",
          ],
          cons: ["Very limited places for exchange students", "Fixed contracts that can't be ended early"],
        },
        {
          name: "Yad2",
          trustScore: 3.9,
          audience: "Students renting a room or flat",
          pros: [
            "Israel's largest classifieds site",
            "Filters by neighbourhood, price and rooms",
            "Many listings directly from owners",
          ],
          cons: ["Mostly in Hebrew", "Listings go fast and aren't verified"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "International and exchange students",
          pros: [
            "Free to use",
            "Rooms in shared flats and sublets in English",
            "Recommended by Coller for exchange students",
          ],
          cons: [
            "No listing verification",
            "Scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Never pay a deposit or rent before seeing the flat (in person or on a live video call) and signing a contract. Check that the person renting it out is the owner or the main tenant, and be wary of offers far below the usual price.",
        },
        {
          title: "Deposit and guarantees",
          text: "Landlords commonly ask for a security deposit, a bank guarantee or a promissory note signed by a guarantor, plus post-dated cheques for the rent. Agree in writing on what's required, and note that municipal tax (arnona) and utilities are usually paid by the tenant.",
        },
        {
          title: "Shelters and safety",
          text: "Check where the nearest protected space is before you sign: a safe room (mamad) in the flat, a shelter in the building or a public shelter nearby. Install the Home Front Command app for alerts. Street crime is low by big-city standards, but keep an eye on bikes and phones.",
        },
        {
          title: "Shabbat and transport",
          text: "Most trains and buses stop from Friday afternoon to Saturday evening. Tel Aviv runs some free weekend buses, but if you live far from campus, plan how you'll get around at the weekend.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "cairo",
    name: "Cairo",
    country: "Egypt",
    aliases: ["Al-Qahira", "New Cairo", "American University in Cairo", "AUC"],
    rent: "EGP 8,000–EGP 15,000",
    risk: "Broker fees, long commutes and contracts in foreign currency",
    bestFor: "American University in Cairo School of Business (CEMS), New Cairo, Maadi and Zamalek",
    dashboard: {
      description:
        "Cairo is home to the American University in Cairo — Egypt's CEMS school — whose main campus lies in New Cairo, about 25 km east of Downtown. AUC has furnished residence halls on and near the campus, and AUC buses link the campus with Maadi, Heliopolis, Nasr City, Zamalek, Dokki, Rehab and other districts. Off campus, students rent in the Fifth Settlement and Rehab to stay close to class, or in Maadi, Heliopolis and Zamalek for city life with a longer bus ride.",
      costOfLiving: "EGP 20,000–35,000/month (rent, food, transport, phone)",
      heroImage: "/cities/cairo-hero.jpg",
      heroCredit: {
        text: "Vyacheslav Argenberg · CC BY 4.0",
        url: "https://commons.wikimedia.org/wiki/File:Cairo_skyline,_Panoramic_view,_Egypt.jpg",
      },
      quickFacts: {
        population: "About 10.5 million in Cairo Governorate (CAPMAS estimate, 2026)",
        averageRent: "Apartments in Maadi, New Cairo and Zamalek average roughly EGP 23,000–35,000/mo (2026 market estimates)",
        languages: "Arabic; English is used at AUC and widely in Zamalek, Maadi and New Cairo",
        transportScore: "4.8/10",
        safetyScore: "6.8/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "July to August before the fall semester and December to January before spring. Furnished flats near AUC and on the AUC bus routes go first.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "New Cairo is spread out and car-dependent, and traffic makes the trip from central Cairo slow — so where you live decides how long you spend on the road. Many flats are found through brokers (simsars) who charge a commission, and some landlords quote rent in US dollars.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "AUC residences",
          trustScore: 4.5,
          audience: "AUC students, including international students",
          pros: [
            "Furnished rooms and apartments with linens",
            "On-campus halls a few minutes' walk from class",
            "Free shuttle from the near-campus halls",
          ],
          cons: ["Limited places", "Far from central Cairo"],
        },
        {
          name: "Property Finder and Aqarmap",
          trustScore: 3.9,
          audience: "Students renting a flat",
          pros: [
            "Egypt's largest property portals",
            "Filters by area, price and furnishing",
            "Many furnished flats in New Cairo and Maadi",
          ],
          cons: ["Many listings come from brokers", "Prices and photos aren't always current"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "International and exchange students",
          pros: [
            "Free to use",
            "Rooms in shared flats and sublets",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams and brokers",
          text: "Never pay before seeing the flat and signing a contract. Check that the person renting it out is the owner or acting for them, and agree on any broker commission before the viewing.",
        },
        {
          title: "Deposit and contract",
          text: "A deposit of one or two months' rent is common. Get a written contract that states the rent, the currency, what's included and how the deposit is returned, and photograph the flat at move-in.",
        },
        {
          title: "Rent and currency",
          text: "New leases are freely agreed between landlord and tenant, so increases depend on what the contract says. The Egyptian pound has lost value sharply in recent years — make sure the contract fixes the rent and its currency for your whole stay.",
        },
        {
          title: "Safety",
          text: "Violent crime against foreigners is relatively rare, but pickpocketing and harassment happen. Prefer buildings with a doorman (bawab) or compound security, and use ride-hailing apps rather than unmarked taxis.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "cape-town",
    name: "Cape Town",
    country: "South Africa",
    aliases: ["Kaapstad", "UCT Graduate School of Business", "UCT GSB", "University of Cape Town"],
    rent: "R6,000–R10,000",
    risk: "Crime, deposit scams and high rents near the Waterfront",
    bestFor: "UCT Graduate School of Business (CEMS), Green Point, Sea Point and the City Bowl",
    dashboard: {
      description:
        "Cape Town is home to the UCT Graduate School of Business — South Africa's CEMS school — whose Breakwater campus sits at the V&A Waterfront, a few kilometres from UCT's main campus. Housing isn't guaranteed: the GSB's CEMS exchange fact sheet points students to Airbnb and to furnished apartment buildings in Green Point. Green Point and Sea Point are within walking or short bus distance of the campus; rooms in Observatory, Mowbray and Rondebosch near UCT's main campus are cheaper but a longer drive away.",
      costOfLiving: "R12,000–18,000/month (rent, food, transport, phone)",
      heroImage: "/cities/cape-town-hero.jpg",
      heroCredit: {
        text: "SkyPixels · CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File:Cape_Town_City.jpg",
      },
      quickFacts: {
        population: "4,772,846 in the City of Cape Town (2022 census)",
        averageRent: "R12,561/mo average across all Western Cape rentals (PayProp, Q2 2026); rooms in Observatory often R4,500–6,500",
        languages: "English, Afrikaans and isiXhosa; English is used at the GSB and in everyday life",
        transportScore: "5.8/10",
        safetyScore: "5.6/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "December to February before the academic year, and June to July before the second semester. December to February is also the tourist high season, when short-term rentals on the Atlantic Seaboard get much more expensive.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Rooms close to the Waterfront are among the most expensive in South Africa, and the cheaper student suburbs near UCT's main campus are a long drive away. Landlords often ask for proof of income (sometimes three times the rent), a credit check or an application fee, so newcomers usually start with furnished apartments or rooms in shared houses.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "Furnished apartments in Green Point",
          trustScore: 4.3,
          audience: "CEMS exchange students who want to walk to the GSB",
          pros: [
            "Suggested in the GSB's CEMS exchange fact sheet",
            "Furnished, with short contracts",
            "Walking distance to the Breakwater campus",
          ],
          cons: ["Expensive compared with a room in a shared house", "Limited availability"],
        },
        {
          name: "Property24 and Private Property",
          trustScore: 3.9,
          audience: "Students renting a room or flat",
          pros: [
            "South Africa's largest property portals",
            "Filters by suburb and price",
            "Room listings in shared houses",
          ],
          cons: ["Agents often ask for proof of income and an application fee", "Long leases are the norm"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "International and exchange students",
          pros: [
            "Free to use",
            "Rooms from other students and sublets",
            "Short-term offers",
          ],
          cons: [
            "No listing verification",
            "Scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Never pay a deposit before seeing the place and signing a lease. Be wary of 'owners' abroad who can't show the flat, and check that the person renting it out is the owner or a registered agent.",
        },
        {
          title: "Deposit",
          text: "Under the Rental Housing Act, the landlord must keep your deposit in an interest-bearing account and pay it back with the interest. Ask for a joint inspection when you move in and out — if nothing is owed, the deposit must be refunded within 7 days of the lease ending.",
        },
        {
          title: "Rent increases",
          text: "There's no legal cap on rent increases; the yearly increase is usually set in the lease, so check it before signing. Disputes can go to the Western Cape Rental Housing Tribunal free of charge.",
        },
        {
          title: "Safety",
          text: "Crime is a real concern in parts of the city. Ask about the street at night, prefer buildings with access control, don't walk alone after dark, and use ride-hailing apps late in the evening.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "bogota",
    name: "Bogotá",
    country: "Colombia",
    aliases: ["Bogota", "Santa Fe de Bogotá", "Universidad de los Andes", "Uniandes"],
    rent: "COP 1,100,000–COP 1,700,000",
    risk: "Street crime, guarantor requirements and traffic-heavy commutes",
    bestFor: "Universidad de los Andes School of Management (CEMS), Javeriana & Rosario students, Chapinero",
    dashboard: {
      description:
        "Bogotá is home to Universidad de los Andes — Colombia's CEMS school — whose campus sits at the foot of the eastern hills next to La Candelaria, the historic centre. Uniandes has no on-campus housing; its housing team refers students to partner residences such as CityU, across from campus. Off campus, students look in La Candelaria and La Macarena within walking distance, or in Teusaquillo and Chapinero, a short bus ride north.",
      costOfLiving: "COP 2,500,000–3,800,000/month (rent, food, transport, phone)",
      heroImage: "/cities/bogota-hero.jpg",
      heroCredit: {
        text: "Felipe Ortega Grijalba · CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File:Panorama_de_Bogot%C3%A1.jpg",
      },
      quickFacts: {
        population: "About 7.9 million (DANE projection for 2025)",
        averageRent: "Studios and one-bedrooms in Chapinero and La Candelaria often COP 1.6–2.7 million/mo (2026 listings)",
        languages: "Spanish; English common at Uniandes but less so in everyday life",
        transportScore: "7.0/10",
        safetyScore: "6.0/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "December to January before the first semester and June to July before the second. Furnished rooms near Uniandes and in Chapinero go first.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Standard leases usually require a Colombian co-signer (codeudor) or rental insurance, which international students rarely have — so furnished rooms and student residences are the usual first step. Safety changes from block to block, and traffic makes commutes slow, so living close to campus or to a good bus route matters.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "Uniandes partner residences (e.g. CityU)",
          trustScore: 4.4,
          audience: "Uniandes students, including exchange students",
          pros: [
            "Referred by the Uniandes housing team",
            "CityU is across from campus",
            "Private rooms in shared apartments",
          ],
          cons: ["Housing is not guaranteed for exchange students", "More expensive than a room in a shared house"],
        },
        {
          name: "Fincaraíz and Metrocuadrado",
          trustScore: 3.9,
          audience: "Students renting a flat or studio",
          pros: [
            "Colombia's largest property portals",
            "Filters by neighbourhood and price",
            "Many furnished studios",
          ],
          cons: ["Mostly in Spanish", "Long leases usually need a co-signer or insurance"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "International and exchange students",
          pros: [
            "Free to use",
            "Rooms in shared houses",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Never pay before seeing the room and signing a contract. Be wary of 'owners' who are abroad or ask for money to hold a room, and check that the person renting it out is the owner or a registered agency.",
        },
        {
          title: "Guarantees",
          text: "Colombian law doesn't allow landlords to demand a cash deposit for a standard lease; instead they ask for a co-signer or a rental insurance policy. Furnished rooms and short-term rentals often work differently, so read the contract carefully.",
        },
        {
          title: "Rent increases",
          text: "For residential leases, the annual increase is capped at the previous year's consumer price inflation (IPC). Make sure the contract states the rent, what's included and when it can rise.",
        },
        {
          title: "Safety",
          text: "Phone theft is common. Ask about the street at night, prefer buildings with a doorman, avoid walking alone in the centre after dark, and use ride-hailing apps instead of street taxis.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "santiago",
    name: "Santiago",
    country: "Chile",
    aliases: ["Santiago de Chile", "Universidad Adolfo Ibáñez", "UAI", "Adolfo Ibanez"],
    rent: "CLP 230,000–CLP 380,000",
    risk: "A remote campus, deposit scams and paperwork without a Chilean RUT",
    bestFor: "Universidad Adolfo Ibáñez (CEMS), Providencia, Ñuñoa and Las Condes",
    dashboard: {
      description:
        "Santiago is home to Universidad Adolfo Ibáñez — Chile's CEMS school — whose main campus lies in Peñalolén at the foot of the Andes, far from the city centre. UAI has no dormitories, so students rent rooms or flats themselves. Many choose Providencia, Ñuñoa or Las Condes for city life and accept a long commute; living in La Reina or Peñalolén keeps the trip to campus short.",
      costOfLiving: "CLP 700,000–1,000,000/month (rent, food, transport, phone)",
      heroImage: "/cities/santiago-hero.jpg",
      heroCredit: {
        text: "Pablo García Saldaña · CC0",
        url: "https://commons.wikimedia.org/wiki/File:Skyline_of_Santiago,_Chile.jpg",
      },
      quickFacts: {
        population: "7,400,741 in the Santiago Metropolitan Region (2024 census)",
        averageRent: "About CLP 245,000–280,000/mo for a room in Ñuñoa or Providencia (2026 student rental reports)",
        languages: "Spanish; English common at UAI but less so in everyday life",
        transportScore: "7.6/10",
        safetyScore: "6.4/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "February to early March before the first semester starts, and July before the second. Rooms near metro Lines 1 and 6 in Providencia and Ñuñoa go fastest.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "The Peñalolén campus is far from the popular student neighbourhoods, and many exchange students end up taking ride-hailing cars to class. Landlords often ask for a Chilean ID number (RUT), proof of income or a guarantor, which newcomers don't have — so furnished rooms, student residences and sublets are common first options.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "Student residences (e.g. LivinnX)",
          trustScore: 4.2,
          audience: "Exchange students who want a furnished room on arrival",
          pros: [
            "Furnished rooms with contracts for one semester",
            "Easy to book from abroad",
            "Community of other students",
          ],
          cons: ["More expensive than a room in a shared flat", "Mostly central, far from Peñalolén"],
        },
        {
          name: "Portal Inmobiliario",
          trustScore: 3.9,
          audience: "Students renting a whole flat",
          pros: [
            "Chile's largest property portal",
            "Filters by comuna and metro station",
            "Many listings from agencies",
          ],
          cons: ["Mostly in Spanish", "Agencies usually ask for a RUT and proof of income"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "International and exchange students",
          pros: [
            "Free to use",
            "Rooms from other students and flat shares",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Never transfer a deposit before seeing the room and signing a contract. Be wary of 'owners' abroad who can't show the flat, and check that the person renting it out is the owner or a registered agent.",
        },
        {
          title: "Deposit and contract",
          text: "A deposit (garantía) of one month's rent plus the first month in advance is common. Get a written contract, agree how the deposit is returned, and photograph the flat's condition at move-in.",
        },
        {
          title: "Rent adjustments",
          text: "Rents are often adjusted by inflation (IPC) or priced in UF, an inflation-indexed unit, so the amount in pesos can rise during the lease. Check what's included — common expenses (gastos comunes) are often extra.",
        },
        {
          title: "Safety",
          text: "Phone theft and robberies are common in parts of the centre. Ask about the street at night, prefer buildings with a concierge, and use ride-hailing apps late in the evening.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "sao-paulo",
    name: "São Paulo",
    country: "Brazil",
    aliases: ["Sao Paulo", "Sampa", "SP", "FGV", "FGV EAESP", "Fundação Getulio Vargas"],
    rent: "R$ 1,800–R$ 2,800",
    risk: "Rental guarantee requirements, street crime and deposit scams",
    bestFor: "FGV EAESP (CEMS), USP & Insper students, Avenida Paulista",
    dashboard: {
      description:
        "São Paulo is home to FGV EAESP — Brazil's CEMS school — on Avenida Nove de Julho in Bela Vista, a few minutes' walk from Avenida Paulista. FGV has no dormitories of its own but partners with the student-housing operator Uliving. Most students rent rooms or small studios within walking distance or along the metro in Bela Vista, Consolação, Jardim Paulista, Pinheiros and Vila Mariana.",
      costOfLiving: "R$ 4,000–6,000/month (rent, food, transport, phone)",
      heroImage: "/cities/sao-paulo-hero.jpg",
      heroCredit: {
        text: "Wilfredor · CC0",
        url: "https://commons.wikimedia.org/wiki/File:Avenida_Paulista_32.jpg",
      },
      quickFacts: {
        population: "11,904,961 (IBGE estimate, July 2025)",
        averageRent: "About R$ 66/m² per month on average (FipeZap, September 2026, via press reports)",
        languages: "Portuguese; English common at FGV but less so in everyday life",
        transportScore: "8.0/10",
        safetyScore: "6.4/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "January to February before the first semester and June to July before the second. Furnished rooms near Paulista go quickly, so start looking a few weeks before you arrive.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Standard leases usually require a guarantor in Brazil, a rental-guarantee insurance or a deposit, which is hard for international students — so many choose furnished rooms, student residences or short-term rentals instead. Rents in São Paulo are the highest of Brazil's state capitals, and safety varies from street to street.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "Uliving",
          trustScore: 4.4,
          audience: "FGV students, including exchange students",
          pros: [
            "Student residence operator partnering with FGV",
            "Discounted rates for FGV students",
            "Furnished studios, booked online",
          ],
          cons: ["More expensive than a room in a shared flat", "Limited places"],
        },
        {
          name: "QuintoAndar",
          trustScore: 4.1,
          audience: "Students renting a flat for a semester or longer",
          pros: [
            "Large rental platform with many São Paulo flats",
            "Leases without a guarantor (paid guarantee service)",
            "Online contracts and viewings",
          ],
          cons: ["Mostly unfurnished flats", "Fees on top of rent"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "International and exchange students",
          pros: [
            "Free to use",
            "Rooms in shared flats (repúblicas)",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Never pay a deposit by Pix before seeing the room and signing a contract. Check that the person renting it out is the owner or a registered agent, and be wary of prices far below the market.",
        },
        {
          title: "Rental guarantees",
          text: "Brazilian landlords usually ask for one guarantee: a guarantor (fiador), rental-guarantee insurance or a cash deposit (caução). By law a cash deposit can be at most three months' rent, and only one type of guarantee may be required.",
        },
        {
          title: "Rent increases",
          text: "Rent is usually adjusted once a year by an inflation index (often IGP-M or IPCA). Check which index the contract uses and what is included — condominium fees and IPTU property tax are often extra.",
        },
        {
          title: "Safety",
          text: "Phone theft is common. Ask about the street at night, prefer buildings with a doorman, and use ride-hailing apps late in the evening.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "beijing",
    name: "Beijing",
    country: "China",
    aliases: ["Peking", "北京", "Tsinghua University", "Tsinghua SEM", "Wudaokou"],
    rent: "RMB 3,000–RMB 5,500",
    risk: "Police registration within 24 hours, sublet scams and rent paid three months ahead",
    bestFor: "Tsinghua University School of Economics and Management (CEMS), Peking University students, Wudaokou",
    dashboard: {
      description:
        "Beijing is home to Tsinghua University — China's CEMS school — whose School of Economics and Management sits on the main campus in Haidian District. Most international students live in the Zijing apartments on campus. Off campus, students look in Wudaokou right outside the east gate, around Zhongguancun, or further north in Qinghe and along Line 13, where rooms are cheaper.",
      costOfLiving: "RMB 6,000–9,000/month (rent, food, transport, phone)",
      heroImage: "/cities/beijing-hero.jpg",
      heroCredit: {
        text: "Windmemories · CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File:West_gate_of_Tsinghua_University_(May_2017).jpg",
      },
      quickFacts: {
        population: "21.80 million (end of 2025)",
        averageRent: "About RMB 3,500–5,000/mo for a room in a shared flat in Wudaokou (listings and rental guides)",
        languages: "Mandarin Chinese; English common at Tsinghua and in Wudaokou",
        transportScore: "8.8/10",
        safetyScore: "9.0/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "July to early September before the fall semester, and January to February before the spring semester. Rooms near Wudaokou go quickly, so start looking a few weeks before you arrive.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Places in the Zijing international student apartments are limited and rooms are shared. Off campus, many landlords ask for rent three months in advance plus a deposit, listings are mostly in Chinese, and every foreigner must register their address with the local police within 24 hours of moving in.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "Tsinghua international student apartments",
          trustScore: 4.6,
          audience: "Registered Tsinghua international students, including exchange students",
          pros: [
            "Zijing buildings in the north-east of the main campus",
            "Room for more than 3,000 international students",
            "Water and electricity included",
          ],
          cons: ["Mostly double rooms", "Places are limited — apply as soon as housing opens"],
        },
        {
          name: "Wellcee",
          trustScore: 3.9,
          audience: "International students looking for rooms and flats",
          pros: [
            "English-language listings",
            "Many shared flats near Wudaokou",
            "Landlords and flatmates post directly",
          ],
          cons: ["Listings are not all verified", "Many rooms are sublets"],
        },
        {
          name: "Ziroom and Lianjia",
          trustScore: 3.8,
          audience: "Students renting longer term",
          pros: [
            "China's large rental platforms with many Beijing flats",
            "Furnished rooms with standard contracts (Ziroom)",
            "Agents handle viewings",
          ],
          cons: ["Mostly in Chinese and need a Chinese phone number", "Service and agency fees"],
        },
      ],
      risks: [
        {
          title: "Police registration",
          text: "Foreigners living off campus must register their address at the local police station within 24 hours of arriving or signing the lease, and again after moving. Before paying anything, make sure the landlord will provide the documents you need.",
        },
        {
          title: "Sublet scams",
          text: "Many rooms are rented out by a tenant or a 'second landlord' rather than the owner. Ask to see the owner's property certificate or the main lease, and never pay before signing a written contract.",
        },
        {
          title: "Rent and deposit",
          text: "Rent is often paid three months in advance plus a one-month deposit. Agree in writing what the rent covers — heating, property fees and internet — and document the flat's condition at move-in.",
        },
        {
          title: "Agency fees",
          text: "Agents may charge a fee of up to a month's rent. Ask about all fees before viewing, and pay only through traceable channels with a receipt.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "istanbul",
    name: "Istanbul",
    country: "Türkiye",
    aliases: ["İstanbul", "Estambul", "Istambul", "Koç University", "Koc University"],
    rent: "TL 25,000–TL 45,000",
    risk: "Fast-rising rents, residence-permit restrictions and a remote campus",
    bestFor: "Koç University Graduate School of Business (CEMS), Boğaziçi & Sabancı students, the Bosphorus",
    dashboard: {
      description:
        "Istanbul is home to Koç University — Türkiye's CEMS school — whose Rumelifeneri campus lies in the forests of northern Sarıyer near the Black Sea, far from the city centre. That's why about 60% of Koç students live in the university's dormitories. Off campus, students usually look in Sarıyer, Maslak or along the M2 metro in Şişli and Beşiktaş, where rents are high and rise fast.",
      costOfLiving: "TL 45,000–70,000/month (rent, food, transport, phone)",
      heroImage: "/cities/istanbul-hero.jpg",
      heroCredit: {
        text: "Alexxx1979 · CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File:Istanbul_Bosphorus_Rumelihisar%C4%B1_(Rumelian_Castle)_IMG_7778_1920.jpg",
      },
      quickFacts: {
        population: "15,754,053 (end of 2025)",
        averageRent: "About TL 59,000/mo for a 100 m² flat in Sarıyer (2026 rent index, via press reports)",
        languages: "Turkish; English common at Koç and in central districts",
        transportScore: "7.6/10",
        safetyScore: "8.2/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "July to September before the fall semester, and January for the spring semester. Koç dormitory places fill quickly, so apply as soon as housing opens.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Rumelifeneri is a long bus ride from most neighbourhoods, so living off campus is a real trade-off. Rents in Istanbul have risen sharply with inflation, and some neighbourhoods are closed to new residence-permit registrations for foreigners, which limits where international students can register.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "Koç University dormitories",
          trustScore: 4.6,
          audience: "Koç students, including exchange students",
          pros: [
            "On the Rumelifeneri campus and West Campus",
            "About 60% of Koç students live there",
            "No commute",
          ],
          cons: ["Rooms not guaranteed; places fill quickly", "Fees and deposits due by fixed dates"],
        },
        {
          name: "Sahibinden",
          trustScore: 3.9,
          audience: "Students renting flats off campus",
          pros: [
            "Türkiye's largest classifieds site for rentals",
            "Filters by district and neighbourhood",
            "Many furnished flats",
          ],
          cons: ["Mostly in Turkish", "Many listings through agents"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "International and exchange students",
          pros: [
            "Free to use",
            "Room shares from other students",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Never pay a deposit before seeing the flat and signing a written contract with the owner or a licensed agent. Check that the person renting it out actually has the right to do so.",
        },
        {
          title: "Deposit",
          text: "By law a deposit can be at most three months' rent. Agree in writing how and when it will be returned, and document the flat's condition at move-in.",
        },
        {
          title: "Residence permit and address",
          text: "International students need a residence permit (ikamet) and a registered address. Some Istanbul neighbourhoods are closed to new residence registrations for foreigners — check before signing a lease.",
        },
        {
          title: "Rent increases",
          text: "For existing tenancies, annual increases are capped at the 12-month average consumer price inflation. Make sure the contract states the rent clearly in Turkish lira.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "tokyo",
    name: "Tokyo",
    country: "Japan",
    aliases: ["東京", "Tokio", "Tóquio", "Keio", "Keio University"],
    rent: "¥70,000–¥130,000",
    risk: "Key money, guarantor requirements and landlords who refuse foreigners",
    bestFor: "Keio University (CEMS), Waseda & UTokyo students, food, culture and safety",
    dashboard: {
      description:
        "Tokyo is home to Keio University — Japan's CEMS school — whose CEMS courses run on the Mita campus in Minato and the Hiyoshi campus in Yokohama, linked by the Tokyu Toyoko and Meguro lines. Keio's international dormitories cost residents about ¥92,000–100,000 a month including utilities, and studios of up to 30 m² in the 23 wards averaged about ¥112,000 in March 2026 (At Home). Share houses are the easiest option for short stays.",
      costOfLiving: "¥170,000–240,000/month (rent, food, transport, phone)",
      heroImage: "/cities/tokyo-hero.jpg",
      heroCredit: {
        text: "David Kernan · CC BY 4.0",
        url: "https://commons.wikimedia.org/wiki/File:Tokyo_Tower,_Minato_City.jpg",
      },
      quickFacts: {
        population: "14.18 million (Tokyo Metropolis, October 2024); about 9.7 million in the 23 wards",
        averageRent: "About ¥112,000/mo for a studio up to 30 m² in the 23 wards (At Home, March 2026)",
        languages: "Japanese; English limited outside central areas",
        transportScore: "9.8/10",
        safetyScore: "9.6/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "January–March before the academic year starts in April, and July–August before the September intake. Keio accepts international dormitory applications in late January for March move-in and in July for September move-in.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Regular leases usually need key money (reikin), a deposit (shikikin), an agency fee and a guarantor company, and some landlords still refuse foreign tenants. Studio rents in the 23 wards rose about 13% year on year to around ¥112,000 in March 2026 (At Home), so share houses and Keio's dormitories are popular with exchange students.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "Keio international dormitories",
          trustScore: 4.6,
          audience: "Keio international and exchange students",
          pros: [
            "Dormitories such as Takanawa (near Mita) and Motosumiyoshi (near Hiyoshi)",
            "About ¥92,000–100,000 a month including utilities",
            "No key money or guarantor needed",
          ],
          cons: ["Limited places; applications only twice a year", "¥20,000 cleaning fee and cancellation fees"],
        },
        {
          name: "SUUMO",
          trustScore: 4.0,
          audience: "Students looking for their own apartment",
          pros: [
            "Japan's largest rental listing site",
            "Search by station and commute time",
            "Very large selection",
          ],
          cons: ["Mostly in Japanese", "Upfront costs of several months' rent"],
        },
        {
          name: "Share-house operators",
          trustScore: 3.9,
          audience: "International and exchange students",
          pros: [
            "Furnished rooms with utilities included",
            "No key money; short contracts possible",
            "English-speaking staff at larger operators such as Oakhouse",
          ],
          cons: ["Small rooms and shared facilities", "Management fees on top of rent"],
        },
      ],
      risks: [
        {
          title: "Upfront costs",
          text: "A regular lease often costs four to six months' rent upfront: deposit (shikikin), key money (reikin, non-refundable), agency fee, guarantor-company fee and the first month's rent. Ask for an itemised estimate before applying.",
        },
        {
          title: "Guarantors",
          text: "Most landlords require a Japanese guarantor or a guarantor company. International students usually use a guarantor company — check which ones accept your residence status.",
        },
        {
          title: "Restoration charges",
          text: "When you move out, landlords may deduct cleaning and restoration costs from the deposit. Take dated photos at move-in and check the contract's restoration clause (genjo kaifuku).",
        },
        {
          title: "Residence registration",
          text: "Within 14 days of moving in, register your address at the ward office with your residence card — you'll also enrol in National Health Insurance there.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "seoul",
    name: "Seoul",
    country: "South Korea",
    aliases: ["서울", "Séoul", "Korea University", "KUBS"],
    rent: "₩500,000–₩800,000",
    risk: "Large deposits, jeonse fraud and tiny goshiwon rooms",
    bestFor: "Korea University Business School (CEMS), Yonsei & SNU students, nightlife and food",
    dashboard: {
      description:
        "South Korea's capital is home to Korea University — whose Business School on the Anam campus in Seongbuk-gu is Korea's CEMS school — as well as Yonsei, SNU and dozens more. Around Anam, students rent one-rooms for about ₩500,000–700,000 a month plus a deposit, or cheaper goshiwon rooms; Korea University's Anam Global House costs ₩2.43–3.44 million for a single room for a 4- or 6-month stay in Fall 2026.",
      costOfLiving: "₩1,300,000–1,800,000/month (rent, food, transport, phone)",
      heroImage: "/cities/seoul-hero.jpg",
      heroCredit: {
        text: "Ksiom · CC BY-SA 3.0",
        url: "https://commons.wikimedia.org/wiki/File:Korea_University_Main_Hall.jpg",
      },
      quickFacts: {
        population: "About 9.3 million registered residents (2026)",
        averageRent: "₩2.43–3.44 million for a single room in Anam Global House, 4 or 6 months (Korea University, Fall 2026)",
        languages: "Korean; English common around universities",
        transportScore: "9.6/10",
        safetyScore: "9.2/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "January–February before the spring semester starts in March, and July–August before the fall semester in September. Korea University's international dormitory applications open months ahead.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Most private rentals near campus are one-rooms rented as wolse: a monthly rent plus a deposit that is often several million won. Short stays are hard to find outside dormitories, goshiwon and share houses, which are smaller but need only small deposits.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "Korea University dormitories",
          trustScore: 4.6,
          audience: "Korea University students, including exchange students",
          pros: [
            "Anam Global House and CJ International House on campus",
            "Single, double and triple rooms",
            "No deposit hunting or agents",
          ],
          cons: ["Fees must be paid in one lump sum", "Limited places"],
        },
        {
          name: "Zigbang & Dabang",
          trustScore: 3.9,
          audience: "Students looking for one-rooms off campus",
          pros: [
            "Korea's biggest apps for one-rooms and officetels",
            "Map search around stations",
            "Photos and price filters",
          ],
          cons: ["Mostly in Korean", "Deposits of several million won are common"],
        },
        {
          name: "Facebook groups & share houses",
          trustScore: 3.0,
          audience: "International and exchange students",
          pros: [
            "Furnished share-house rooms with small deposits",
            "English-language offers",
            "Short stays possible",
          ],
          cons: [
            "No listing verification",
            "Scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Deposit fraud",
          text: "Before paying a deposit, check the building's property register (deunggibu deungbon) for mortgages or debts that could swallow your deposit — jeonse and deposit fraud cases have hit thousands of tenants. Use a licensed real-estate agent.",
        },
        {
          title: "Protect your deposit",
          text: "After moving in, file a move-in report at the community centre and get a fixed-date stamp (hwakjeong ilja) on your contract — together they give your deposit legal priority.",
        },
        {
          title: "Goshiwon rooms",
          text: "Goshiwon are cheap and need almost no deposit, but rooms can be tiny and some older buildings have poor fire safety. Look for windows, sprinklers and a clear exit before signing.",
        },
        {
          title: "Alien Registration Card",
          text: "If you stay longer than 90 days, you must apply for an Alien Registration Card (residence card) at the immigration office within 90 days of arrival — you'll need it for a phone contract and bank account.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "hong-kong",
    name: "Hong Kong",
    country: "Hong Kong",
    aliases: ["Hongkong", "HKUST", "Hong Kong University of Science and Technology", "香港"],
    rent: "HK$5,000–HK$8,000",
    risk: "Tiny, costly rooms, upfront agent fees and subdivided-flat risks",
    bestFor: "HKUST Business School (CEMS), HKU & CUHK students, city life next to mountains and sea",
    dashboard: {
      description:
        "Hong Kong is home to HKUST — whose Business School on the Clear Water Bay campus in Sai Kung is Hong Kong's CEMS school — as well as HKU and CUHK. Most HKUST students live in on-campus halls, which cost about HK$18,626–32,526 a year for students admitted in Fall 2026; off campus, students usually rent rooms in Hang Hau or Tseung Kwan O and take a short minibus ride up the hill.",
      costOfLiving: "HK$12,000–17,000/month (rent, food, transport, phone)",
      heroImage: "/cities/hong-kong-hero.jpg",
      heroCredit: {
        text: "Diego Delso · CC BY-SA 3.0",
        url: "https://commons.wikimedia.org/wiki/File:Vista_del_Puerto_de_Victoria_desde_Kowloon,_Hong_Kong,_2013-08-11,_DD_01.JPG",
      },
      quickFacts: {
        population: "7,518,300 (mid-2026, provisional)",
        averageRent: "HK$18,626–32,526/year for an HKUST hall place (new students, Fall 2026)",
        languages: "Cantonese, English and Mandarin",
        transportScore: "9.4/10",
        safetyScore: "9.2/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "June to August before the Fall term starts in September, and December–January for the Spring term. Apply for HKUST housing as soon as you're admitted.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Rooms are small and expensive: near HKUST, a shared room in Hang Hau or Tseung Kwan O typically lists at about HK$5,000–5,500 a month and a single room at about HK$7,000–7,500. Standard leases usually ask for a two-month deposit, the first month's rent and often half a month's agent commission upfront.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "HKUST Student Housing",
          trustScore: 4.6,
          audience: "HKUST students, including exchange students",
          pros: [
            "Halls on the Clear Water Bay campus",
            "About HK$18,626–32,526 a year for new students (Fall 2026)",
            "No agent fees",
          ],
          cons: ["Places are limited, especially for postgraduates", "Shared rooms in many halls"],
        },
        {
          name: "28Hse",
          trustScore: 3.9,
          audience: "Students renting flats or rooms off campus",
          pros: [
            "One of Hong Kong's largest property portals",
            "Search by MTR station and district",
            "Many listings in Tseung Kwan O",
          ],
          cons: ["Mostly whole flats via agents", "Listings mainly in Chinese"],
        },
        {
          name: "Facebook groups & Carousell",
          trustScore: 3.0,
          audience: "International and exchange students",
          pros: [
            "Free to use",
            "Room shares and sublets from other students",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Fake listings often ask for a deposit before a viewing. Only pay after seeing the room and signing a tenancy agreement, and check that the agent holds a licence from the Estate Agents Authority.",
        },
        {
          title: "Upfront costs",
          text: "Expect a deposit of usually two months' rent, the first month's rent and often half a month's agent commission. Get receipts for everything and ask how the deposit will be returned.",
        },
        {
          title: "Subdivided flats",
          text: "Many cheap rooms are in subdivided units, which can be cramped, poorly ventilated or unsafe. Check fire exits, windows and the electricity and water charges before signing.",
        },
        {
          title: "HKID card",
          text: "If you'll stay longer than 180 days, you must apply for a Hong Kong Identity Card within 30 days of arrival. You'll need it, or your student visa, for bank accounts and contracts.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "singapore",
    name: "Singapore",
    country: "Singapore",
    aliases: ["Singapur", "Singapura", "NUS", "National University of Singapore"],
    rent: "S$900–S$1,800",
    risk: "Rental scams, minimum-stay rules and agent fees",
    bestFor: "NUS Business School (CEMS), NTU & SMU students, safety and food",
    dashboard: {
      description:
        "The city-state is home to the National University of Singapore — whose Business School on the Kent Ridge campus is Singapore's CEMS school — as well as NTU and SMU. Many NUS students live on campus or rent a room in an HDB flat in Clementi, Queenstown or along the Circle Line; a common room in a heartland HDB flat typically costs about S$900–1,300 a month in 2026, more in condos or central areas.",
      costOfLiving: "S$1,800–2,600/month (rent, food, transport, phone)",
      heroImage: "/cities/singapore-hero.jpg",
      heroCredit: {
        text: "Basile Morin · CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File:Marina_Bays_Sands_Hotel_and_skyline_of_the_Central_Business_District_Singapore.jpg",
      },
      quickFacts: {
        population: "6.21 million (June 2026)",
        averageRent: "About S$900–1,300/mo for a common room in a heartland HDB flat (2026 market guides)",
        languages: "English, Mandarin, Malay and Tamil; English is the working language",
        transportScore: "9.6/10",
        safetyScore: "9.6/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "June to August before Semester 1 starts in August, and November–December before Semester 2 in January. NUS residence applications open months ahead, so apply as soon as you're admitted.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Rooms near Kent Ridge are in high demand, and minimum-stay rules limit short lets: HDB flats and rooms can only be rented for at least six months, and private homes for at least three months. For a one-semester exchange, NUS housing or a private-property room is usually the easiest option.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "NUS student housing",
          trustScore: 4.6,
          audience: "NUS students, including exchange students",
          pros: [
            "Halls, residential colleges and residences on the Kent Ridge campus",
            "Prince George's Park single rooms from about S$193–294 a week (AY2026/27)",
            "No agent fees",
          ],
          cons: ["Limited places and an application process", "Some residences have community requirements"],
        },
        {
          name: "PropertyGuru",
          trustScore: 4.0,
          audience: "Students looking for rooms in HDB flats and condos",
          pros: [
            "Singapore's biggest property portal",
            "Filter by MRT station",
            "Many room listings",
          ],
          cons: ["Many listings come through agents", "Scam listings appear"],
        },
        {
          name: "Facebook groups & Carousell",
          trustScore: 3.0,
          audience: "International and exchange students",
          pros: [
            "Free to use",
            "Room shares from other students",
            "Direct contact with tenants",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Fake listings often ask for a deposit before a viewing, sometimes from a 'landlord' who is overseas. Only pay after viewing the room and signing a tenancy agreement, and check that an agent is registered with the Council for Estate Agencies.",
        },
        {
          title: "Minimum stays",
          text: "Rooms in HDB flats must be rented for at least six months and private homes for at least three. Offers for shorter stays in residential homes are usually illegal — and you can lose the room without notice.",
        },
        {
          title: "Deposit and stamp duty",
          text: "Landlords usually ask for a security deposit of one month's rent per year of lease. Tenants often pay the stamp duty on the tenancy agreement, so check the contract and keep proof of all payments.",
        },
        {
          title: "Student's Pass",
          text: "Landlords must check your immigration status, and HDB owners must register you as a tenant. Have your Student's Pass (or In-Principle Approval) ready when you sign.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "sydney",
    name: "Sydney",
    country: "Australia",
    aliases: ["University of Sydney", "USYD", "Sídney", "Sydney NSW"],
    rent: "A$350–A$550/week",
    risk: "Very high rents, share-house scams and rooms outside tenancy law",
    bestFor: "University of Sydney Business School (CEMS), UTS & UNSW students, beaches",
    dashboard: {
      description:
        "Australia's largest city is home to the University of Sydney — whose Business School, in the Abercrombie Building in Darlington, is Australia's CEMS school — as well as UTS and UNSW. Rents are quoted per week: most students share houses in Newtown, Glebe, Redfern or the Inner West, while the university's own rooms cost A$306–603 a week in 2026.",
      costOfLiving: "A$2,300–3,200/month (rent, food, transport, phone)",
      heroImage: "/cities/sydney-hero.jpg",
      heroCredit: {
        text: "Bernard Spragg · CC0",
        url: "https://commons.wikimedia.org/wiki/File:Sydney_and_its_Bridge._(21929835895).jpg",
      },
      quickFacts: {
        population: "5,231,147 (Greater Sydney, 2021 Census)",
        averageRent: "A$306–603/week for a room in University of Sydney accommodation (2026)",
        languages: "English",
        transportScore: "8.6/10",
        safetyScore: "8.4/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "January and February before Semester 1 starts in late February, and June–July before Semester 2. University of Sydney accommodation runs 48- and 52-week contracts from January, plus 26-week contracts for Semester 2.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Sydney is one of the world's most expensive rental markets, and rents are quoted per week. Rooms close to campus are scarce at the start of each semester, and international students usually can't get concession fares on public transport, so living nearby saves both time and money.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "University of Sydney Accommodation",
          trustScore: 4.5,
          audience: "University of Sydney students",
          pros: [
            "Rooms on campus at Queen Mary, Regiment, Abercrombie and Darlington House",
            "A$306–603 a week in 2026",
            "Semester-2-only contracts available",
          ],
          cons: ["Limited places", "Long contracts (48 or 52 weeks) for Semester 1 starters"],
        },
        {
          name: "Flatmates.com.au",
          trustScore: 4.0,
          audience: "Students looking for rooms in share houses",
          pros: [
            "Australia's biggest share-house platform",
            "Profiles and messaging",
            "Many rooms in Newtown and the Inner West",
          ],
          cons: ["Paid upgrade for faster messaging", "Scam listings appear regularly"],
        },
        {
          name: "Domain & realestate.com.au",
          trustScore: 3.9,
          audience: "Students renting a whole flat with friends",
          pros: [
            "Most apartments and houses for rent",
            "Inspection times listed online",
            "Agency-managed leases",
          ],
          cons: ["Heavy competition at inspections", "References and rental history usually required"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "International and exchange students",
          pros: [
            "Free to use",
            "Semester sublets from other students",
            "Furnished rooms",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Fake listings often offer a cheap room near campus and ask for a bond or rent before an inspection. Never pay before you've seen the room (in person or by live video) and signed an agreement.",
        },
        {
          title: "Bond",
          text: "In New South Wales a bond can be at most four weeks' rent and must be lodged with NSW Fair Trading (Rental Bonds Online), not kept by the landlord. Ask for the bond lodgement number.",
        },
        {
          title: "Boarders and lodgers",
          text: "If you rent a room in a house where the owner lives, you're usually a boarder or lodger and not covered by the Residential Tenancies Act. Get the house rules, rent and notice period in writing.",
        },
        {
          title: "Condition report",
          text: "Fill in the condition report carefully and take dated photos when you move in — it's the main evidence for getting your bond back.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "london-ontario",
    name: "London, Ontario",
    country: "Canada",
    aliases: ["London ON", "London Ontario", "Western University", "Ivey", "Ivey Business School"],
    rent: "CA$750–CA$1,050",
    risk: "Rental scams, illegal deposits and rooms outside tenant protection",
    bestFor: "Western University & Ivey Business School (CEMS) students, Fanshawe College",
    dashboard: {
      description:
        "The 'Forest City' in south-western Ontario, about two hours from Toronto, is home to Western University — whose Ivey Business School is Canada's CEMS school — and Fanshawe College. Most Western students rent rooms in shared houses in Old North, in student apartments around Masonville or downtown. Purpose-built rental vacancy rose to 4% in 2025, its highest since 2010 (CMHC), but rooms close to campus still go early.",
      costOfLiving: "CA$1,600–2,200/month (rent, food, transport, phone)",
      heroImage: "/cities/london-ontario-hero.jpg",
      heroCredit: {
        text: "WabbitWanderer · CC BY-SA 2.0",
        url: "https://commons.wikimedia.org/wiki/File:Along_the_Thames_(19822167921).jpg",
      },
      quickFacts: {
        population: "422,324 (City of London, 2021 Census)",
        averageRent: "Rooms near Western typically listed at CA$750–950/mo (Western Off-Campus Housing listings, 2026)",
        languages: "English",
        transportScore: "7.2/10",
        safetyScore: "7.8/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "Student leases usually start on 1 May or 1 September, and houses near campus for the next school year are often rented out during the winter term. January brings a smaller wave of winter-term sublets.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Most student leases run 12 months, so one-term exchange students usually need a sublet. Rooms near Western typically list for about CA$750–950 a month on the university's off-campus housing service, and utilities and internet are often extra — budget for heating in winter.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "Western Off-Campus Housing",
          trustScore: 4.4,
          audience: "Western University students",
          pros: [
            "The university's own off-campus listing service",
            "Rooms, houses and sublets near campus",
            "Advice on leases and tenant rights",
          ],
          cons: ["Listings are posted by private landlords", "Popular houses go early"],
        },
        {
          name: "Western Housing",
          trustScore: 4.3,
          audience: "Upper-year and graduate students",
          pros: [
            "University-run residences and apartments",
            "Upper-year and graduate options such as Bayfield, Ausable and Beaver halls",
            "On or next to campus",
          ],
          cons: ["Limited places for upper-year and graduate students", "Apply early"],
        },
        {
          name: "Kijiji & Facebook Marketplace",
          trustScore: 2.8,
          audience: "Students looking for rooms and sublets",
          pros: [
            "Many listings and sublets",
            "Free to use",
            "Good for short stays",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Watch out for landlords who ask for an e-transfer before a viewing or claim to be out of the country. Never pay before you've seen the place (in person or by live video) and signed a lease.",
        },
        {
          title: "Deposits",
          text: "In Ontario a landlord may only ask for a rent deposit of up to one month's rent (usually used as last month's rent) and a refundable key deposit — damage deposits are not allowed.",
        },
        {
          title: "Standard lease",
          text: "Most Ontario tenancies must use the province's Standard Lease form. Note that renting a room where you share the kitchen or bathroom with the owner is not covered by the Residential Tenancies Act, so you have fewer protections.",
        },
        {
          title: "Sublets",
          text: "If you're here for one term, look for a sublet — and make sure the landlord agrees in writing, since the original tenant stays responsible for the lease.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "louvain-la-neuve",
    name: "Louvain-la-Neuve",
    country: "Belgium",
    aliases: ["Louvain la Neuve", "LLN", "Ottignies", "Ottignies-Louvain-la-Neuve", "UCLouvain", "Louvain School of Management"],
    rent: "€400–€550",
    risk: "Kot shortage before September, fake listings and extra local taxes",
    bestFor: "UCLouvain & Louvain School of Management (CEMS) students, car-free campus life",
    dashboard: {
      description:
        "A car-free university town built from scratch in the 1970s for UCLouvain, about 30 km south-east of Brussels. The Louvain School of Management — Belgium's CEMS school — sits in the centre at Place des Doyens. Most students live in kots (student rooms): UCLouvain rents out around 5,000 furnished rooms across its campuses at €360–490 a month on 10-month contracts in 2026–27, and private kots cost a little more.",
      costOfLiving: "€850–1,100/month (rent, food, transport, phone)",
      heroImage: "/cities/louvain-la-neuve-hero.jpg",
      heroCredit: {
        text: "EmDee · CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File:Belgique_-_Brabant_wallon_-_Lac_de_Louvain-la-Neuve_-_08f.jpg",
      },
      quickFacts: {
        population: "31,823 (Ottignies-Louvain-la-Neuve, 1 January 2026)",
        averageRent: "€360–490/mo for a UCLouvain room on a 10-month contract (UCLouvain, 2026–27)",
        languages: "French; English widely spoken on campus",
        transportScore: "8.2/10",
        safetyScore: "8.6/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "Spring and summer before the academic year starts in mid-September; UCLouvain processes international students' housing requests once their admission is confirmed. Many students go home at weekends, so the town is busiest from Monday to Thursday.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Kots in the centre go fast before September. On top of the rent, budget for internet (about €30/month) and Ottignies-Louvain-la-Neuve's residence tax on student rooms of €325 a year (UCLouvain, 2026–27).",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "UCLouvain housing",
          trustScore: 4.6,
          audience: "Students enrolled at UCLouvain",
          pros: [
            "About 5,000 furnished university rooms across its campuses",
            "€360–490 a month with charges included except electricity (2026–27)",
            "Deposit of only €150",
          ],
          cons: ["Reserved for enrolled students; apply as soon as you're admitted", "10-month contracts"],
        },
        {
          name: "Immoweb",
          trustScore: 3.9,
          audience: "Students looking for private kots and flats",
          pros: [
            "Belgium's largest property portal",
            "Kots, studios and flats in Louvain-la-Neuve and Ottignies",
            "Filters by price and type",
          ],
          cons: ["Competitive before September", "Listings in French"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "International and exchange students",
          pros: [
            "Free to use",
            "Semester sublets from other students",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Fake kot listings ask for a deposit or first month's rent before any viewing, often from an owner who is 'abroad'. Never pay before you've seen the room (in person or by live video) and signed a contract.",
        },
        {
          title: "Rental deposit",
          text: "In Wallonia a rental deposit placed on a blocked bank account can be at most two months' rent; UCLouvain asks only €150 for its own rooms. Never hand over the deposit in cash without a receipt.",
        },
        {
          title: "Student lease",
          text: "Wallonia has a specific student lease (bail étudiant) for kots. Check that your contract is one, what it says about the rental period and charges, and do a written check-in report (état des lieux) when you move in.",
        },
        {
          title: "Registration",
          text: "Non-Belgian students staying longer than three months must register at the Ottignies-Louvain-la-Neuve town hall. Keep your lease handy — you'll need your address for the residence permit.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "bergen",
    name: "Bergen",
    country: "Norway",
    aliases: ["Björgvin", "NHH", "Norwegian School of Economics"],
    rent: "NOK 5,500–8,000",
    risk: "Fast-rising rents, large deposits and fake listings",
    bestFor: "NHH (CEMS), University of Bergen & HVL students, fjords and mountains",
    dashboard: {
      description:
        "Norway's second-largest city lies between fjords and mountains and is home to NHH Norwegian School of Economics — Norway's CEMS school, in Sandviken — the University of Bergen and Western Norway University of Applied Sciences. A room in a shared flat (kollektiv) averaged about NOK 6,400 a month in Q1 2026, and Bergen's rents have risen 27% since 2023, faster than in Oslo or Trondheim (Hybel/Menon Economics).",
      costOfLiving: "NOK 13,000–17,000/month (rent, food, transport, phone)",
      heroImage: "/cities/bergen-hero.jpg",
      heroCredit: {
        text: "Diego Delso · CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File:Vista_de_Bergen_desde_la_monta%C3%B1a_Fl%C3%B8yen,_Noruega,_2019-09-08,_DD_48.jpg",
      },
      quickFacts: {
        population: "294,860 (1 January 2026)",
        averageRent: "NOK 6,400/mo average for a room in a shared flat (Hybel/Menon Economics, Q1 2026)",
        languages: "Norwegian; English spoken almost everywhere",
        transportScore: "8.0/10",
        safetyScore: "8.8/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "July and August before the autumn semester, when thousands of new students arrive at once, and again in December–January for the spring semester.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Rents in Bergen rose 27% between Q1 2023 and Q1 2026 — the steepest increase of Norway's three biggest student cities — and a room in a shared flat now averages about NOK 6,400 a month (Hybel/Menon Economics). Student housing from Sammen is much cheaper but in high demand at the start of the autumn semester, so apply as soon as you're admitted.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "Sammen",
          trustScore: 4.5,
          audience: "Students at NHH, UiB, HVL and other Bergen institutions",
          pros: [
            "Western Norway's student welfare organisation",
            "Student villages such as Fantoft, with rents well below the private market",
            "Apply online as soon as you are admitted",
          ],
          cons: ["High demand before the autumn semester", "Some rooms are small or shared"],
        },
        {
          name: "Finn.no",
          trustScore: 4.0,
          audience: "Students looking on the private market",
          pros: [
            "Norway's largest marketplace for rentals",
            "Rooms, hybler and whole flats",
            "Filters by borough and price",
          ],
          cons: ["Heavy competition for central rooms", "Scam listings appear regularly"],
        },
        {
          name: "Hybel.no",
          trustScore: 3.9,
          audience: "Students looking for a hybel or kollektiv room",
          pros: [
            "Focused on rooms and small flats",
            "Digital rental contracts",
            "Profiles let landlords contact you",
          ],
          cons: ["Fewer listings than Finn.no", "Some services cost extra"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "International and exchange students",
          pros: [
            "Free to use",
            "Short-term sublets from other students",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Fake listings often offer a central hybel at a low price from a landlord who is 'abroad' and asks for money before a viewing. Never pay before you've seen the place (in person or by live video) and signed a contract.",
        },
        {
          title: "Deposit (depositum)",
          text: "By law a deposit can be at most six months' rent, and it must be paid into a separate deposit account in your name — never to the landlord's private account. A deposit guarantee is a common alternative.",
        },
        {
          title: "Contract",
          text: "Use a written contract (for example the standard form from the Norwegian Consumer Council) that states the rent, what's included — electricity is often extra — the notice period and the deposit.",
        },
        {
          title: "Registration",
          text: "EU/EEA students staying longer than three months register with the police/UDI, and anyone moving to Norway for six months or more reports the move to the National Population Register (Folkeregisteret). You'll need an ID number for a bank account and many services.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "cologne",
    name: "Cologne",
    country: "Germany",
    aliases: ["Köln", "Koeln", "Colonia", "Keulen", "Kolonia"],
    rent: "€550–€750",
    risk: "Tight WG market, fake listings and deposit scams",
    bestFor: "University of Cologne (incl. CEMS at the WiSo faculty), TH Köln & Sport University students, nightlife",
    dashboard: {
      description:
        "Germany's fourth-largest city is home to the University of Cologne — one of the country's largest universities, whose WiSo faculty runs the CEMS programme — as well as TH Köln and the German Sport University. Students love Sülz next to the main campus, the Kwartier Latäng and Ehrenfeld. A WG room averaged about €620 a month in spring 2026 (Moses Mendelssohn Institut), and good rooms are often gone within a day.",
      costOfLiving: "€1,000–1,300/month (rent, food, transport, phone)",
      heroImage: "/cities/cologne-hero.jpg",
      heroCredit: {
        text: "Dietmar Rabich · CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File:K%C3%B6ln,_Hohenzollernbr%C3%BCcke_--_2014_--_1873.jpg",
      },
      quickFacts: {
        population: "1,100,076 (residents' register, end of 2025)",
        averageRent: "€620/mo average for a WG room (Moses Mendelssohn Institut, spring 2026)",
        languages: "German; English widely spoken among students",
        transportScore: "8.6/10",
        safetyScore: "7.8/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "August to October before the winter semester, and February to April before the summer semester.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "WG rooms averaged about €620 in spring 2026, around 6% more than a year earlier (Moses Mendelssohn Institut), and popular rooms in Sülz, Ehrenfeld or the Kwartier Latäng get dozens of applications. Dormitory places from the Kölner Studierendenwerk are much cheaper but limited, so apply early.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "Kölner Studierendenwerk",
          trustScore: 4.5,
          audience: "Students at Cologne's universities",
          pros: [
            "Rooms in student residences across the city",
            "Rents well below the private market",
            "Free online application for several residences at once",
          ],
          cons: ["Limited places and waiting times", "Little choice of location"],
        },
        {
          name: "WG-Gesucht",
          trustScore: 4.1,
          audience: "Students looking for a WG room",
          pros: [
            "Germany's biggest platform for shared flats",
            "Many listings in Sülz, Ehrenfeld and the Innenstadt",
            "Short-term sublets (Zwischenmiete) too",
          ],
          cons: ["Very competitive — reply fast", "Scam listings appear regularly"],
        },
        {
          name: "ImmoScout24",
          trustScore: 3.9,
          audience: "Students looking for their own flat",
          pros: [
            "Largest selection of apartments",
            "Filters for district, size and price",
            "Many listings from professional landlords",
          ],
          cons: ["Few rooms in shared flats", "Landlords often ask for a SCHUFA credit report"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "International and exchange students",
          pros: [
            "Free to use",
            "Short-term sublets from other students",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Fake listings often offer a cheap, central room from an owner who is 'abroad' and asks for the deposit before any viewing. Never pay before you've seen the room (in person or by live video) and signed a contract.",
        },
        {
          title: "Deposit (Kaution)",
          text: "By law the deposit can be at most three months' net rent (Kaltmiete), and you may pay it in three monthly instalments. Pay it only against a signed contract and keep proof of payment.",
        },
        {
          title: "Registration (Anmeldung)",
          text: "You must register your address at a Bürgeramt within two weeks of moving in, using a confirmation from your landlord (Wohnungsgeberbestätigung). If a landlord refuses to provide it, treat that as a red flag.",
        },
        {
          title: "Sublets",
          text: "If you sublet a room (Untermiete or Zwischenmiete), the main tenant needs the landlord's permission. Ask for it in writing — without it, you can be asked to leave at short notice.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "ithaca",
    name: "Ithaca",
    country: "United States",
    aliases: ["Ithaca NY", "Cornell", "Cornell University"],
    rent: "$800–$1,300",
    risk: "Leases signed a year ahead, rental scams and guarantor requirements",
    bestFor: "Cornell (incl. CEMS at the Dyson School) and Ithaca College students, gorges and lake life",
    dashboard: {
      description:
        "A small college city at the southern tip of Cayuga Lake, home to Cornell University — whose SC Johnson College of Business hosts the only CEMS programme in the US, at the Dyson School — and Ithaca College. Most Cornell students live in Collegetown or the neighborhoods around East Hill; leases usually run 12 months from August, and popular Collegetown places are often signed up to a year in advance.",
      costOfLiving: "$1,800–2,500/month (rent, food, transport, phone)",
      heroImage: "/cities/ithaca-hero.jpg",
      heroCredit: {
        text: "Andrew Parmet · CC BY 3.0",
        url: "https://commons.wikimedia.org/wiki/File:Cornell_West_Campus_from_McGraw_Tower.jpg",
      },
      quickFacts: {
        population: "32,108 (City of Ithaca, 2020 Census)",
        averageRent: "$620–910/mo for a single room in Cornell's Hasbrouck graduate apartments (Cornell Housing, 2026–27)",
        languages: "English",
        transportScore: "6.8/10",
        safetyScore: "8.2/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "Collegetown leases for the next school year are often signed in the autumn, close to a year before move-in in August. Cornell's graduate housing applications for 2026–27 opened on 1 April 2026. January brings a smaller wave of spring-semester sublets.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Supply right next to campus is limited, so the best Collegetown houses go early, and rents are usually quoted per person. Most leases run 12 months, which leaves one-semester exchange students looking for sublets. Heating and utilities are often extra — check before signing, as Ithaca winters are long and cold.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "Cornell Housing",
          trustScore: 4.6,
          audience: "Cornell graduate and professional students",
          pros: [
            "Hasbrouck rooms from $620–910 a month (2026–27)",
            "Maplewood apartments within walking distance of campus",
            "Billed through your Cornell account",
          ],
          cons: ["Limited places — apply as soon as the portal opens", "Mostly 12-month contracts"],
        },
        {
          name: "Apartments.com & Zillow",
          trustScore: 3.8,
          audience: "Students looking for apartments off campus",
          pros: [
            "Large selection of apartments and complexes",
            "Online applications and tours",
            "Filters for price, pets and parking",
          ],
          cons: ["Few individual rooms", "Application fees and credit checks"],
        },
        {
          name: "Craigslist & Facebook groups",
          trustScore: 2.8,
          audience: "Students looking for sublets and rooms",
          pros: [
            "Many short-term sublets from Cornell students",
            "Free to use",
            "Good for one-semester stays",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Be wary of a cheap Collegetown listing whose owner is 'abroad' and asks for payment by wire, Zelle, crypto or gift cards before a viewing. Never pay before you've seen the place (in person or by live video) and signed a written lease.",
        },
        {
          title: "Security deposits",
          text: "In New York State a security deposit can be at most one month's rent, and after you move out the landlord must return it — or give you an itemised list of deductions — within 14 days. Document the apartment's condition with photos at move-in.",
        },
        {
          title: "Guarantors and credit checks",
          text: "Many landlords ask for a US credit history or a US-based guarantor, which international students usually don't have. Ask early whether the landlord accepts a guarantor service, extra proof of funds or Cornell enrollment documents instead.",
        },
        {
          title: "Subletting",
          text: "Most leases run 12 months. If you're here for one semester, look for a sublet — and make sure the main tenant has the landlord's written consent, or you could be asked to leave.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "helsinki",
    name: "Helsinki",
    country: "Finland",
    aliases: ["Helsingfors", "Helsínquia", "Helsinky"],
    rent: "€500–€800",
    risk: "Fake listings, deposit scams and long queues for student studios",
    bestFor: "University of Helsinki, Hanken, Uniarts, Metropolia & Haaga-Helia students; Aalto via metro",
    dashboard: {
      description:
        "Finland's capital is home to the University of Helsinki, Hanken School of Economics, the University of the Arts and the universities of applied sciences Metropolia and Haaga-Helia — and Aalto University's Otaniemi campus is about 10 minutes by metro from Ruoholahti. Hoas offers student rooms in shared apartments for about €250–500 a month, while private-market rooms usually cost more; a non-subsidised one-room flat averaged €26.71/m² in Q2 2026 (Statistics Finland).",
      costOfLiving: "€1,000–1,300/month (rent, food, transport, phone)",
      heroImage: "/cities/helsinki-hero.jpg",
      heroCredit: {
        text: "Leonhard Lenz · CC0",
        url: "https://commons.wikimedia.org/wiki/File:Kauppatori_Helsinki_from_city_ferry_2022-09-18_03.jpg",
      },
      quickFacts: {
        population: "694,392 (end of 2025)",
        averageRent: "€26.71/m² for a non-subsidised one-room flat (Statistics Finland, Q2 2026)",
        languages: "Finnish and Swedish; English spoken almost everywhere",
        transportScore: "9.2/10",
        safetyScore: "8.4/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "June to August, before the autumn semester: student housing offers for 1 August and 1 September tenancies go out mainly in June–August. Spring is usually easier.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Hoas shared-apartment rooms usually take 1–2 months to be offered, but studios take 6–8 months and popular locations over a year. On the private market, a non-subsidised one-room flat in Helsinki averaged €26.71/m² in Q2 2026 (Statistics Finland) — about €800 a month for 30 m² — and the inner city is the most expensive.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "Hoas",
          trustScore: 4.5,
          audience: "Students at any university in the Helsinki region",
          pros: [
            "Shared-apartment rooms from about €250–500",
            "Buildings across Helsinki, Espoo and Vantaa",
            "Apply as soon as you have your study place",
          ],
          cons: ["Studios take 6–8 months to be offered", "Unfurnished for degree students"],
        },
        {
          name: "Oikotie",
          trustScore: 3.9,
          audience: "Students looking on the private market",
          pros: [
            "Large selection of private rental flats",
            "Search by neighbourhood, size and price",
            "Many listings from professional landlords",
          ],
          cons: ["Few rooms in shared flats", "Heavy competition in the inner city"],
        },
        {
          name: "HousingAnywhere",
          trustScore: 3.8,
          audience: "Exchange students who need a furnished place",
          pros: [
            "Furnished mid-term rentals booked online",
            "English-language listings",
            "Booking before arrival",
          ],
          cons: ["Service fees on top of rent", "Prices above the local market"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "International and exchange students",
          pros: [
            "Free to use",
            "Short-term sublets from other students",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Watch out for listings that seem too good to be true — very cheap rent for the size and location, or a landlord who is 'abroad'. Never send money or personal information before you've seen the flat and signed a written rental agreement.",
        },
        {
          title: "Deposits",
          text: "Finnish landlords usually ask for a security deposit; by law it can be at most three months' rent. Pay it only against a signed contract, keep the receipt, and document the flat's condition with photos when you move in.",
        },
        {
          title: "Unfurnished flats",
          text: "Most student housing from Hoas comes unfurnished. Budget for basic furniture or look for furnished sublets — and check whether home insurance is required by your contract.",
        },
        {
          title: "Registration",
          text: "If you'll stay longer than a few months, register your address and get a Finnish personal identity code from the Digital and Population Data Services Agency (DVV); EU citizens staying over three months also register their right of residence with Migri. You'll need the code for banking and many services.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "espoo",
    name: "Espoo",
    country: "Finland",
    aliases: ["Esbo", "Otaniemi", "Aalto", "Aalto University"],
    rent: "€400–€650",
    risk: "Long queues for student studios, fake listings and deposit scams",
    bestFor: "Aalto University students (incl. School of Business), Laurea, tech, nature",
    dashboard: {
      description:
        "Finland's second-largest city lies directly west of Helsinki and is home to Aalto University's Otaniemi campus — including the School of Business, which moved there in 2019 — and Laurea's Leppävaara campus. The metro links Otaniemi, Tapiola and Matinkylä to central Helsinki in about 15 minutes. Most students live in Hoas or AYY student housing, where a room in a shared apartment costs about €250–500 a month; on the private market rooms run about €400–600 (Aalto University, 2026).",
      costOfLiving: "€900–1,200/month (rent, food, transport, phone)",
      heroImage: "/cities/espoo-hero.jpg",
      heroCredit: {
        text: "Aatu Dorochenko · CC BY-SA 4.0",
        url: "https://commons.wikimedia.org/wiki/File:Aalto_yliopisto_Otaniemi_2018.jpg",
      },
      quickFacts: {
        population: "325,716 (end of 2025)",
        averageRent: "€23.77/m² for a non-subsidised one-room flat (Statistics Finland, Q2 2026)",
        languages: "Finnish and Swedish; English spoken almost everywhere",
        transportScore: "8.4/10",
        safetyScore: "8.8/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "June to August, before the autumn semester: student housing offers for 1 August and 1 September tenancies go out mainly in June–August. Spring is usually easier.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Hoas shared-apartment rooms usually take 1–2 months to be offered, but studios take 6–8 months and popular locations over a year, so student housing can't be guaranteed from day one. On the private market, a non-subsidised one-room flat in Espoo averaged €23.77/m² in Q2 2026 (Statistics Finland) — about €710 a month for 30 m².",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "AYY Housing",
          trustScore: 4.6,
          audience: "Aalto University students",
          pros: [
            "About 2,500 student apartments, mostly on the Otaniemi campus",
            "Water and internet included in the rent",
            "Run by the Aalto University Student Union",
          ],
          cons: ["AYY membership required", "Apartments are unfurnished"],
        },
        {
          name: "Hoas",
          trustScore: 4.5,
          audience: "Students at any university in the Helsinki region",
          pros: [
            "Shared-apartment rooms from about €250–500",
            "Several buildings in Otaniemi and Tapiola",
            "Apply as soon as you have your study place",
          ],
          cons: ["Studios take 6–8 months to be offered", "Unfurnished for degree students"],
        },
        {
          name: "Oikotie",
          trustScore: 3.9,
          audience: "Students looking on the private market",
          pros: [
            "Large selection of private rental flats",
            "Search by neighbourhood, size and price",
            "Many listings from professional landlords",
          ],
          cons: ["Few rooms in shared flats", "Heavy competition for flats near the metro"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.0,
          audience: "International and exchange students",
          pros: [
            "Free to use",
            "Short-term sublets from other students",
            "English-language offers",
          ],
          cons: [
            "No listing verification",
            "Frequent scam posts",
            "No dispute resolution",
          ],
        },
      ],
      risks: [
        {
          title: "Scams",
          text: "Watch out for listings that seem too good to be true — very cheap rent for the size and location, or a landlord who is 'abroad'. Never send money or personal information before you've seen the flat and signed a written rental agreement.",
        },
        {
          title: "Deposits",
          text: "Finnish landlords usually ask for a security deposit; by law it can be at most three months' rent. Pay it only against a signed contract, keep the receipt, and document the flat's condition with photos when you move in.",
        },
        {
          title: "Unfurnished flats",
          text: "Most student housing from Hoas and AYY comes unfurnished. Budget for basic furniture or look for furnished sublets — and check whether home insurance is required by your contract.",
        },
        {
          title: "Registration",
          text: "If you'll stay longer than a few months, register your address and get a Finnish personal identity code from the Digital and Population Data Services Agency (DVV); EU citizens staying over three months also register their right of residence with Migri. You'll need the code for banking and many services.",
        },
      ],
      studentQuotes: [],
    },
  },
  {
    slug: "copenhagen",
    name: "Copenhagen",
    country: "Denmark",
    rent: "DKK 5,500–8,500",
    risk: "Large upfront payments",
    bestFor: "CBS & CEMS students, cycling, Nordic design and calm",
    dashboard: {
      description:
        "Denmark's bike-friendly, design-forward capital, home to Copenhagen Business School (CBS) and its large CEMS exchange community. Expect flat terrain built for cycling, a compact and walkable city, and one of the tightest — and most expensive — rental markets in Northern Europe.",
      costOfLiving: "DKK 9,000–13,000/month (rent, food, transport, essentials)",
      heroImage: "/cities/copenhagen-hero.jpg",
      quickFacts: {
        population: "~660,000 (metro: 1.3M)",
        averageRent: "DKK 5,500–8,500/mo",
        languages: "Danish, near-universal English",
        transportScore: "9.3/10",
        safetyScore: "9.0/10",
      },
      marketOverview: {
        peakDemand: {
          title: "Peak demand periods",
          text: "July through September ahead of CBS's autumn semester, and again in January for spring intake. Housing here is notoriously scarce — many students start searching 4–6 months in advance.",
        },
        mainChallenges: {
          title: "Main challenges",
          text: "Danish landlords commonly require large upfront payments — a deposit plus several months of prepaid rent — and official student dorms (kollegier) often have waiting lists that need to be joined months or even a year ahead.",
        },
      },
      platforms: [
        {
          name: "HousingAtlas",
          trustScore: 4.8,
          audience: "Students who want one trusted starting point",
          pros: [
            "Curated & verified listings",
            "Built-in scam and risk warnings",
            "Free to use",
          ],
          cons: ["Smaller inventory while we're in early access"],
          featured: true,
        },
        {
          name: "Housing Foundation",
          trustScore: 4.6,
          audience: "International & exchange students at Copenhagen's universities",
          pros: [
            "Nonprofit run in partnership with CBS and other universities",
            "Vetted landlords and standardized contracts",
            "Dedicated support for international students",
          ],
          cons: ["Limited inventory relative to demand", "Waiting lists open months in advance"],
        },
        {
          name: "Boligportal.dk",
          trustScore: 4.0,
          audience: "Long-term renters & locals",
          pros: [
            "Largest rental listing site in Denmark",
            "Detailed search filters",
            "Direct landlord contact",
          ],
          cons: [
            "Mostly Danish-language",
            "No renter protection",
            "High competition for good listings",
          ],
        },
        {
          name: "Akutbolig.dk",
          trustScore: 3.6,
          audience: "Students needing short-term housing or a sublet",
          pros: [
            "Good for bridging a gap while you keep searching",
            "Fast-moving listings",
            "Free to browse",
          ],
          cons: ["Mostly short-term, not built for full-year leases", "Quality varies a lot"],
        },
        {
          name: "Facebook groups",
          trustScore: 3.2,
          audience: "Incoming & current CBS students",
          pros: [
            "Free to use",
            "Large, active local communities",
            "Fast-moving deals",
          ],
          cons: [
            "No listing verification",
            "Higher scam risk",
            "No dispute resolution",
          ],
          groups: [
            {
              name: "Lejeboliger til unge og studerende, gratis og sikkert",
              url: "https://www.facebook.com/groups/351428802097/",
              description:
                "Copenhagen's largest rental group (~50,000 members), aimed at young people and students — posts move fast, so it rewards checking daily over posting.",
            },
            {
              name: "Kollektiver i København",
              url: "https://www.facebook.com/groups/276651505784150/",
              description:
                "A ~30,000-member group focused specifically on shared flats (kollektiver) in Copenhagen, run by Boligsurf.dk.",
            },
          ],
        },
        {
          name: "Findroommate.dk",
          trustScore: 3.7,
          audience: "Students looking for shared flats",
          pros: [
            "Roommate matching",
            "Wide price range",
            "English-friendly platform",
          ],
          cons: ["Smaller inventory", "Popular listings fill within hours"],
        },
      ],
      risks: [
        {
          title: "Large upfront payments",
          text: "Danish landlords commonly require a deposit of up to 3 months' rent plus several months of prepaid rent — meaning several months' rent can be due before you even move in.",
        },
        {
          title: "Kollegium waiting lists",
          text: "Official student dorms (kollegier) via Housing Foundation or similar organizations often require joining a queue many months, sometimes a year, in advance of arrival.",
        },
        {
          title: "CPR number and bank account",
          text: "You'll typically need a Danish CPR (personal registration) number to open a bank account, and many landlords expect rent paid from a Danish account — plan for this gap in the first weeks.",
        },
        {
          title: "Subletting rules (fremleje)",
          text: "Subletting without the primary tenant's registered permission is common in informal listings but not always legal, and can leave you without protection if something goes wrong.",
        },
      ],
      studentQuotes: [
        {
          quote:
            "I joined the Housing Foundation waitlist as soon as I got my CBS offer letter, and I still almost didn't get a spot in time.",
          author: "Maja, exchange student from Germany",
        },
        {
          quote:
            "Getting a CPR number and a Danish bank account before I could pay my deposit was the most stressful part of moving.",
          author: "Diego, CEMS student from Spain",
        },
        {
          quote:
            "Boligportal moves incredibly fast — I messaged the same day a listing went up and it was already gone by evening.",
          author: "Freya, exchange student from the UK",
        },
      ],
    },
  },
];

export function getCityBySlug(slug: string): City | undefined {
  return cities.find((city) => city.slug === slug);
}

// Lowercase and strip accents so "Zürich", "zurich" and "ZURICH" all match.
function normalize(text: string): string {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
}

function searchableNames(city: City): string[] {
  return [city.name, ...(city.aliases ?? [])].map(normalize);
}

export function findCityByQuery(query: string): City | undefined {
  const normalized = normalize(query);
  if (!normalized) return undefined;
  return cities.find((city) => searchableNames(city).includes(normalized));
}

/** Cities whose name, alias or country contains the query (name matches first). */
export function searchCities(query: string): City[] {
  const normalized = normalize(query);
  if (!normalized) return [];
  const byName = cities.filter((city) => searchableNames(city).some((name) => name.includes(normalized)));
  const byCountry = cities.filter(
    (city) => !byName.includes(city) && normalize(city.country).includes(normalized)
  );
  return [...byName, ...byCountry];
}

export const countryFlags: Record<string, string> = {
  Switzerland: "🇨🇭",
  Portugal: "🇵🇹",
  Denmark: "🇩🇰",
  France: "🇫🇷",
  Germany: "🇩🇪",
  Spain: "🇪🇸",
  Italy: "🇮🇹",
  Netherlands: "🇳🇱",
  "United Kingdom": "🇬🇧",
  Sweden: "🇸🇪",
  Austria: "🇦🇹",
  "Czech Republic": "🇨🇿",
  Belgium: "🇧🇪",
  Ireland: "🇮🇪",
  Poland: "🇵🇱",
  Hungary: "🇭🇺",
  Finland: "🇫🇮",
  "United States": "🇺🇸",
  Norway: "🇳🇴",
  Canada: "🇨🇦",
  Australia: "🇦🇺",
  Singapore: "🇸🇬",
  "Hong Kong": "🇭🇰",
  "South Korea": "🇰🇷",
  Japan: "🇯🇵",
  "Türkiye": "🇹🇷",
  China: "🇨🇳",
  Brazil: "🇧🇷",
  Chile: "🇨🇱",
  Colombia: "🇨🇴",
  "South Africa": "🇿🇦",
  Egypt: "🇪🇬",
  India: "🇮🇳",
  Israel: "🇮🇱",
};

export const continents = ["Europe", "Asia", "North America", "South America", "Africa", "Oceania"] as const;
export type Continent = (typeof continents)[number];

// Türkiye is listed under Europe because its campus city, Istanbul, straddles the Bosphorus.
export const countryContinents: Record<string, Continent> = {
  Switzerland: "Europe",
  Portugal: "Europe",
  Denmark: "Europe",
  France: "Europe",
  Germany: "Europe",
  Spain: "Europe",
  Italy: "Europe",
  Netherlands: "Europe",
  "United Kingdom": "Europe",
  Sweden: "Europe",
  Austria: "Europe",
  "Czech Republic": "Europe",
  Belgium: "Europe",
  Ireland: "Europe",
  Poland: "Europe",
  Hungary: "Europe",
  Finland: "Europe",
  Norway: "Europe",
  "Türkiye": "Europe",
  "United States": "North America",
  Canada: "North America",
  Brazil: "South America",
  Chile: "South America",
  Colombia: "South America",
  Singapore: "Asia",
  "Hong Kong": "Asia",
  "South Korea": "Asia",
  Japan: "Asia",
  China: "Asia",
  India: "Asia",
  Israel: "Asia",
  "South Africa": "Africa",
  Egypt: "Africa",
  Australia: "Oceania",
};

/** Countries with their cities, most cities first, then alphabetically. */
export function citiesByCountry(): { country: string; cities: City[] }[] {
  const groups = new Map<string, City[]>();
  for (const city of cities) {
    groups.set(city.country, [...(groups.get(city.country) ?? []), city]);
  }
  return [...groups.entries()]
    .map(([country, list]) => ({ country, cities: list }))
    .sort((a, b) => b.cities.length - a.cities.length || a.country.localeCompare(b.country));
}

export function slugify(text: string): string {
  return normalize(text)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/** Continents (in the fixed order above) with their countries; continents without cities are left out. */
export function countriesByContinent(): { continent: Continent; countries: { country: string; cities: City[] }[] }[] {
  const countries = citiesByCountry();
  return continents
    .map((continent) => ({
      continent,
      countries: countries.filter(({ country }) => (countryContinents[country] ?? "Europe") === continent),
    }))
    .filter((group) => group.countries.length > 0);
}
