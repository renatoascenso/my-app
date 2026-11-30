import MetroExplorer from "./neighborhoods/MetroExplorer";
import StGallenExplorer from "./neighborhoods/StGallenExplorer";
import CopenhagenExplorer from "./neighborhoods/CopenhagenExplorer";
import ZurichExplorer from "./neighborhoods/ZurichExplorer";
import BerlinExplorer from "./neighborhoods/BerlinExplorer";
import MunichExplorer from "./neighborhoods/MunichExplorer";
import MadridExplorer from "./neighborhoods/MadridExplorer";
import BarcelonaExplorer from "./neighborhoods/BarcelonaExplorer";
import MilanExplorer from "./neighborhoods/MilanExplorer";
import RomeExplorer from "./neighborhoods/RomeExplorer";
import AmsterdamExplorer from "./neighborhoods/AmsterdamExplorer";
import RotterdamExplorer from "./neighborhoods/RotterdamExplorer";
import LondonExplorer from "./neighborhoods/LondonExplorer";
import StockholmExplorer from "./neighborhoods/StockholmExplorer";
import EspooExplorer from "./neighborhoods/EspooExplorer";
import HelsinkiExplorer from "./neighborhoods/HelsinkiExplorer";
import IthacaExplorer from "./neighborhoods/IthacaExplorer";
import CologneExplorer from "./neighborhoods/CologneExplorer";
import BergenExplorer from "./neighborhoods/BergenExplorer";
import LouvainLaNeuveExplorer from "./neighborhoods/LouvainLaNeuveExplorer";
import LondonOntarioExplorer from "./neighborhoods/LondonOntarioExplorer";
import SydneyExplorer from "./neighborhoods/SydneyExplorer";
import SingaporeExplorer from "./neighborhoods/SingaporeExplorer";
import HongKongExplorer from "./neighborhoods/HongKongExplorer";
import SeoulExplorer from "./neighborhoods/SeoulExplorer";
import TokyoExplorer from "./neighborhoods/TokyoExplorer";
import IstanbulExplorer from "./neighborhoods/IstanbulExplorer";
import BeijingExplorer from "./neighborhoods/BeijingExplorer";
import SaoPauloExplorer from "./neighborhoods/SaoPauloExplorer";
import SantiagoExplorer from "./neighborhoods/SantiagoExplorer";
import BogotaExplorer from "./neighborhoods/BogotaExplorer";
import CapeTownExplorer from "./neighborhoods/CapeTownExplorer";
import CairoExplorer from "./neighborhoods/CairoExplorer";
import TelAvivExplorer from "./neighborhoods/TelAvivExplorer";
import KolkataExplorer from "./neighborhoods/KolkataExplorer";
import ViennaExplorer from "./neighborhoods/ViennaExplorer";
import PragueExplorer from "./neighborhoods/PragueExplorer";
import FrankfurtExplorer from "./neighborhoods/FrankfurtExplorer";
import BrusselsExplorer from "./neighborhoods/BrusselsExplorer";
import DublinExplorer from "./neighborhoods/DublinExplorer";
import WarsawExplorer from "./neighborhoods/WarsawExplorer";
import BudapestExplorer from "./neighborhoods/BudapestExplorer";
import ParisExplorer from "./neighborhoods/ParisExplorer";
import LyonExplorer from "./neighborhoods/LyonExplorer";
import PortoExplorer from "./neighborhoods/PortoExplorer";
import BernExplorer from "./neighborhoods/BernExplorer";
import GenevaExplorer from "./neighborhoods/GenevaExplorer";
import LausanneExplorer from "./neighborhoods/LausanneExplorer";

export const neighborhoodExplorerCopy: Record<string, { heading: string; subtitle: string }> = {
  lisbon: {
    heading: "Explore the Lisbon Metropolitan Area",
    subtitle:
      "Drill down from the metro area, into Lisbon's freguesias, and preview bairros before comparing listings.",
  },
  "st-gallen": {
    heading: "Explore St.Gallen's quarters",
    subtitle:
      "Compare St.Gallen's 31 official statistical quarters by rent, safety, and commute time to HSG before comparing listings.",
  },
  zurich: {
    heading: "Explore Zurich's districts and quarters",
    subtitle:
      "Compare Zurich's 34 official statistical quarters across its 12 districts (Kreise) by room prices, safety, and commute time to ETH and UZH before comparing listings.",
  },
  lausanne: {
    heading: "Explore Lausanne's districts",
    subtitle:
      "Compare Lausanne's 18 official statistical districts by room prices, safety, and commute time to UNIL and EPFL before comparing listings.",
  },
  geneva: {
    heading: "Explore Geneva's sectors",
    subtitle:
      "Compare the City of Geneva's 16 official statistical sectors by room prices, safety, and commute time to Uni Mail before comparing listings.",
  },
  bern: {
    heading: "Explore Bern's districts",
    subtitle:
      "Compare Bern's 32 official statistical districts across its 6 Stadtteile by room prices, safety, and commute time to the University of Bern before comparing listings.",
  },
  porto: {
    heading: "Explore Porto's parishes",
    subtitle:
      "Compare Porto's 7 official parishes by room prices, safety, and commute time to the University of Porto's campuses before comparing listings.",
  },
  paris: {
    heading: "Explore Paris's arrondissements",
    subtitle:
      "Compare the 20 arrondissements of Paris and nine communes towards Versailles and Jouy-en-Josas by room prices, safety, and commute time to the Latin Quarter or HEC Paris before comparing listings.",
  },
  lyon: {
    heading: "Explore Lyon's arrondissements",
    subtitle:
      "Compare Lyon's 9 arrondissements by room prices, safety, and commute time to the universities on the Rhône before comparing listings.",
  },
  berlin: {
    heading: "Explore Berlin's boroughs",
    subtitle:
      "Compare Berlin's 12 boroughs (Bezirke) by WG prices, safety, and commute time to HU, FU and TU before comparing listings.",
  },
  munich: {
    heading: "Explore Munich's city districts",
    subtitle:
      "Compare Munich's 25 city districts (Stadtbezirke) by WG prices, safety, and commute time to LMU and TUM before comparing listings.",
  },
  madrid: {
    heading: "Explore Madrid's districts",
    subtitle:
      "Compare Madrid's 21 districts (distritos) by room prices, safety, and commute time to Ciudad Universitaria before comparing listings.",
  },
  barcelona: {
    heading: "Explore Barcelona's districts",
    subtitle:
      "Compare Barcelona's 10 districts (districtes) and neighbouring Sant Cugat del Vallès by room prices, safety, and commute time to UB, UPC, UPF and Esade's Sant Cugat campus before comparing listings.",
  },
  milan: {
    heading: "Explore Milan's municipi",
    subtitle:
      "Compare Milan's 9 municipi by room prices, safety, and commute time to the Politecnico, Bocconi, the Statale and Bicocca before comparing listings.",
  },
  rome: {
    heading: "Explore Rome's municipi",
    subtitle:
      "Compare Rome's 15 municipi by room prices, safety, and commute time to Sapienza before comparing listings.",
  },
  amsterdam: {
    heading: "Explore Amsterdam's districts",
    subtitle:
      "Compare Amsterdam's stadsdelen by room prices, safety, and commute time to the UvA and the VU before comparing listings.",
  },
  rotterdam: {
    heading: "Explore Rotterdam's areas",
    subtitle:
      "Compare Rotterdam's 14 areas (gebieden) by room prices, safety, and commute time to Erasmus University before comparing listings.",
  },
  london: {
    heading: "Explore London's boroughs",
    subtitle:
      "Compare London's 32 boroughs and the City by room prices, safety, and commute time to the universities before comparing listings.",
  },
  istanbul: {
    heading: "Explore Istanbul's districts",
    subtitle:
      "Compare Istanbul's 39 districts (ilçe) by room prices, safety, and commute time to Koç University's Rumelifeneri campus before comparing listings.",
  },
  beijing: {
    heading: "Explore the neighbourhoods around Tsinghua",
    subtitle:
      "Compare 28 Beijing subdistricts near Tsinghua University by room prices, safety, and commute time to the School of Economics and Management before comparing listings.",
  },
  "sao-paulo": {
    heading: "Explore the districts around FGV",
    subtitle:
      "Compare 30 São Paulo districts near FGV EAESP by room prices, safety, and commute time to Avenida Nove de Julho before comparing listings.",
  },
  santiago: {
    heading: "Explore Santiago's comunas",
    subtitle:
      "Compare Greater Santiago's 33 comunas by room prices, safety, and commute time to Universidad Adolfo Ibáñez's Peñalolén campus before comparing listings.",
  },
  bogota: {
    heading: "Explore Bogotá's neighbourhoods",
    subtitle:
      "Compare 32 zonal planning units from La Candelaria to Usaquén by room prices, safety, and commute time to Universidad de los Andes before comparing listings.",
  },
  "cape-town": {
    heading: "Explore Cape Town's suburbs",
    subtitle:
      "Compare 37 suburbs from the Atlantic Seaboard to the Southern Suburbs by room prices, safety, and commute time to the UCT Graduate School of Business at the V&A Waterfront before comparing listings.",
  },
  "tel-aviv": {
    heading: "Explore Tel Aviv's neighbourhoods",
    subtitle:
      "Compare 69 neighbourhoods from Ramat Aviv and the Old North to Florentin and Jaffa by room prices, safety, and commute time to Tel Aviv University before comparing listings.",
  },
  cairo: {
    heading: "Explore Cairo's districts",
    subtitle:
      "Compare 38 districts from New Cairo to Downtown, Zamalek and Dokki by room prices, safety, and commute time to the American University in Cairo's New Cairo campus before comparing listings.",
  },
  kolkata: {
    heading: "Explore Kolkata's boroughs",
    subtitle:
      "Compare the 16 boroughs of the Kolkata Municipal Corporation, from Joka to Cossipore, by room prices, safety, and commute time to IIM Calcutta's Joka campus before comparing listings.",
  },
  tokyo: {
    heading: "Explore Tokyo's wards",
    subtitle:
      "Compare Tokyo's 23 special wards by room prices, safety, and commute time to Keio's Mita campus before comparing listings.",
  },
  seoul: {
    heading: "Explore Seoul's districts",
    subtitle:
      "Compare Seoul's 25 districts (gu) by room prices, safety, and commute time to Korea University's Anam campus before comparing listings.",
  },
  "hong-kong": {
    heading: "Explore Hong Kong's districts",
    subtitle:
      "Compare Hong Kong's 18 districts by room prices, safety, and commute time to HKUST's Clear Water Bay campus before comparing listings.",
  },
  singapore: {
    heading: "Explore Singapore's planning areas",
    subtitle:
      "Compare Singapore's 55 planning areas by room prices, safety, and commute time to NUS's Kent Ridge campus before comparing listings.",
  },
  sydney: {
    heading: "Explore Sydney's inner suburbs",
    subtitle:
      "Compare 47 suburbs around the University of Sydney by weekly room prices, safety, and commute time to the Business School before comparing listings.",
  },
  "london-ontario": {
    heading: "Explore London, Ontario",
    subtitle:
      "Compare London's 42 planning districts by room prices, safety, and commute time to Western University and the Ivey Business School before comparing listings.",
  },
  "louvain-la-neuve": {
    heading: "Explore Louvain-la-Neuve",
    subtitle:
      "Compare Louvain-la-Neuve's quartiers, Ottignies and the nearby villages by kot prices, safety, and commute time to the Louvain School of Management before comparing listings.",
  },
  bergen: {
    heading: "Explore Bergen's boroughs",
    subtitle:
      "Compare Bergen's 8 boroughs (bydeler) by room prices, safety, and commute time to NHH before comparing listings.",
  },
  cologne: {
    heading: "Explore Cologne's districts",
    subtitle:
      "Compare Cologne's 9 city districts (Stadtbezirke) by room prices, safety, and commute time to the University of Cologne before comparing listings.",
  },
  ithaca: {
    heading: "Explore Ithaca's neighborhoods",
    subtitle:
      "Compare Ithaca's neighborhoods — from Collegetown to Cayuga Heights — by room prices, safety, and commute time to Cornell before comparing listings.",
  },
  helsinki: {
    heading: "Explore Helsinki's districts",
    subtitle:
      "Compare Helsinki's 34 basic districts (peruspiirit) by room prices, safety, and commute time to the University of Helsinki and Aalto before comparing listings.",
  },
  espoo: {
    heading: "Explore Espoo's districts",
    subtitle:
      "Compare Espoo's 7 major districts (suuralueet) by room prices, safety, and commute time to Aalto University's Otaniemi campus before comparing listings.",
  },
  stockholm: {
    heading: "Explore Stockholm's districts",
    subtitle:
      "Compare Stockholm's districts and the neighbouring towns of Solna, Sundbyberg, Lidingö, Danderyd, Nacka and Huddinge by room prices, safety, and commute time to KTH, Stockholm University and Karolinska Institutet before comparing listings.",
  },
  vienna: {
    heading: "Explore Vienna's districts",
    subtitle:
      "Compare Vienna's 23 districts (Bezirke) by room prices, safety, and commute time to the University of Vienna and TU Wien before comparing listings.",
  },
  prague: {
    heading: "Explore Prague's districts",
    subtitle:
      "Compare Prague's 22 administrative districts (Praha 1–22) by room prices, safety, and commute time to the universities before comparing listings.",
  },
  frankfurt: {
    heading: "Explore Frankfurt's districts",
    subtitle:
      "Compare Frankfurt's 16 local districts (Ortsbezirke) by WG prices, safety, and commute time to Goethe University before comparing listings.",
  },
  brussels: {
    heading: "Explore Brussels' municipalities",
    subtitle:
      "Compare the 19 municipalities (communes) of the Brussels-Capital Region by room prices, safety, and commute time to ULB and VUB before comparing listings.",
  },
  dublin: {
    heading: "Explore Dublin's areas",
    subtitle:
      "Compare Dublin's local electoral areas by room prices, safety, and commute time to Trinity, UCD and DCU before comparing listings.",
  },
  warsaw: {
    heading: "Explore Warsaw's districts",
    subtitle:
      "Compare Warsaw's 18 districts (dzielnice) by room prices, safety, and commute time to the University of Warsaw and the Warsaw University of Technology before comparing listings.",
  },
  budapest: {
    heading: "Explore Budapest's districts",
    subtitle:
      "Compare Budapest's 23 districts (kerületek) by room prices, safety, and commute time to the center before comparing listings.",
  },
  copenhagen: {
    heading: "Explore Copenhagen's districts",
    subtitle:
      "Compare Copenhagen's bydele plus Frederiksberg — home to the CBS campus — by rent, safety, and commute time to CBS before comparing listings.",
  },
};

export const neighborhoodExplorersBySlug: Record<string, () => React.ReactNode> = {
  lisbon: () => <MetroExplorer />,
  "st-gallen": () => <StGallenExplorer />,
  zurich: () => <ZurichExplorer />,
  berlin: () => <BerlinExplorer />,
  munich: () => <MunichExplorer />,
  madrid: () => <MadridExplorer />,
  barcelona: () => <BarcelonaExplorer />,
  milan: () => <MilanExplorer />,
  rome: () => <RomeExplorer />,
  amsterdam: () => <AmsterdamExplorer />,
  rotterdam: () => <RotterdamExplorer />,
  london: () => <LondonExplorer />,
  stockholm: () => <StockholmExplorer />,
  espoo: () => <EspooExplorer />,
  helsinki: () => <HelsinkiExplorer />,
  ithaca: () => <IthacaExplorer />,
  cologne: () => <CologneExplorer />,
  bergen: () => <BergenExplorer />,
  "louvain-la-neuve": () => <LouvainLaNeuveExplorer />,
  "london-ontario": () => <LondonOntarioExplorer />,
  sydney: () => <SydneyExplorer />,
  singapore: () => <SingaporeExplorer />,
  "hong-kong": () => <HongKongExplorer />,
  seoul: () => <SeoulExplorer />,
  tokyo: () => <TokyoExplorer />,
  istanbul: () => <IstanbulExplorer />,
  beijing: () => <BeijingExplorer />,
  "sao-paulo": () => <SaoPauloExplorer />,
  santiago: () => <SantiagoExplorer />,
  bogota: () => <BogotaExplorer />,
  "cape-town": () => <CapeTownExplorer />,
  "tel-aviv": () => <TelAvivExplorer />,
  cairo: () => <CairoExplorer />,
  kolkata: () => <KolkataExplorer />,
  vienna: () => <ViennaExplorer />,
  prague: () => <PragueExplorer />,
  frankfurt: () => <FrankfurtExplorer />,
  brussels: () => <BrusselsExplorer />,
  dublin: () => <DublinExplorer />,
  warsaw: () => <WarsawExplorer />,
  budapest: () => <BudapestExplorer />,
  paris: () => <ParisExplorer />,
  lyon: () => <LyonExplorer />,
  porto: () => <PortoExplorer />,
  bern: () => <BernExplorer />,
  geneva: () => <GenevaExplorer />,
  lausanne: () => <LausanneExplorer />,
  copenhagen: () => <CopenhagenExplorer />,
};
