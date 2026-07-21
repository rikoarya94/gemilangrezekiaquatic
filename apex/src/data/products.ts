export type Rarity =
  | "Imperial Specimen"
  | "Mythical Grade"
  | "Collector Elite"
  | "Legendary Bloodline"
  | "Signature Ecosystem"
  | "Architectural Masterpiece";

export type CertificateType =
  | "DNA Microchip Certified"
  | "F4 Show-Grade Pedigree"
  | "Collector Registry Verified"
  | "Elite Predator Registry"
  | "Apex Living Art Certified"
  | "Private Collector Edition";

export type Category = "Arwana" | "Discus" | "Predator" | "Ecosystem Setups";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  price: number; // IDR
  size: string;
  origin: string;
  rarity: Rarity;
  certificateType: CertificateType;
  description: string;
  imageUrl: string;
  gallery: string[];
  specBadge: string;
  vaultId: string;
  bloodline: string;
  aggression: "Tenang" | "Moderat" | "Agresif" | "Apex";
  careDifficulty: "Intermediate" | "Advanced" | "Master";
  recommendedTank: string;
  feeding: string;
  temperament: string;
  compatibleEcosystem: string;
  isFeatured?: boolean;
}

export interface Blog {
  id: number;
  title: string;
  category: string;
  tags: string[];
  content: string;
  author: string;
  date: string;
  imageUrl: string;
  excerpt: string;
}

const AROWANA_A = "https://thumb.viva.co.id/media/frontend/thumbs3/2019/07/23/5d36d02c581ee-mengenal-berbagai-ikan-arwana-si-raja-ikan-hias_1265_711.jpg";
const AROWANA_B = "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=1600";
const DISCUS = "https://www.garnelio.de/media/image/64/52/2c/IMG-8399Z.jpg";
const DISCUS_B = "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&q=80&w=1600";
const PREDATOR = "https://filebroker-cdn.lazada.co.id/kf/Sb19206a3b32040efa8a779eb1b11e0cet.jpg";
const PREDATOR_B = "https://i.ytimg.com/vi/scOI1YjdhZs/hq720.jpg";
const ECOSYSTEM = "https://s.wsj.net/public/resources/images/MN-AK556_AQUARI_P_20151103145211.jpg";
const ECOSYSTEM_B = "https://cdn.seaquaticaquariums.com/wp-content/uploads/2020/02/14000-gallon-aquarium-pollo-reef-full-tank-shot-scaled.jpeg";

export const products: Product[] = [
  {
    id: "gra-ar-001",
    slug: "super-red-arowana-imperial-bloodline",
    name: "Super Red Arowana — Imperial Bloodline",
    category: "Arwana",
    price: 48_000_000,
    size: "35 cm",
    origin: "Kalimantan, Indonesia",
    rarity: "Imperial Specimen",
    certificateType: "DNA Microchip Certified",
    description:
      "Imperial Super Red bloodline raised under bespoke spectral lighting in private Kalimantan ateliers. Scale geometry verified to imperial standards across four authenticated generations.",
    imageUrl: AROWANA_A,
    gallery: [AROWANA_A, AROWANA_B, ECOSYSTEM],
    specBadge: "Vault 01 · Bloodline No. 0042",
    vaultId: "GRA-AR-0042",
    bloodline: "Imperial Crimson · Kalimantan",
    aggression: "Apex",
    careDifficulty: "Advanced",
    recommendedTank: "≥ 600 liter",
    feeding: "Live shrimp, premium pellet, cricket protein",
    temperament: "Territorial, requires solitary display",
    compatibleEcosystem: "Solo display, tank arsitektural",
    isFeatured: true,
  },
  {
    id: "gra-ar-002",
    slug: "super-red-arowana-dragon-flame",
    name: "Super Red Arowana — Dragon Flame Edition",
    category: "Arwana",
    price: 72_000_000,
    size: "42 cm",
    origin: "Kapuas Hulu",
    rarity: "Legendary Bloodline",
    certificateType: "Collector Registry Verified",
    description:
      "Edisi langka dengan saturasi merah api yang dalam, dorsal architecture yang flawless. Provenance dapat ditelusuri melalui catatan kolektor selama enam generasi.",
    imageUrl: AROWANA_B,
    gallery: [AROWANA_B, AROWANA_A, ECOSYSTEM],
    specBadge: "Vault 01 · Heir No. 0118",
    vaultId: "GRA-AR-0118",
    bloodline: "Dragon Flame · Kapuas Hulu",
    aggression: "Apex",
    careDifficulty: "Master",
    recommendedTank: "≥ 800 liter",
    feeding: "Live shrimp, ikan kecil, premium protein blend",
    temperament: "Dominan, butuh display tunggal",
    compatibleEcosystem: "Solo display, lighting sinematik",
    isFeatured: true,
  },
  {
    id: "gra-ds-001",
    slug: "discus-royal-blue-diamond",
    name: "Show Grade Discus — Royal Blue Diamond",
    category: "Discus",
    price: 12_500_000,
    size: "18 cm",
    origin: "Brazil",
    rarity: "Collector Elite",
    certificateType: "F4 Show-Grade Pedigree",
    description:
      "Discus show-grade dengan saturasi biru safir penuh. Simetri sirip diverifikasi panel kontes internasional.",
    imageUrl: DISCUS,
    gallery: [DISCUS, ECOSYSTEM, AROWANA_A],
    specBadge: "Vault 02 · Pedigree F4",
    vaultId: "GRA-DS-0007",
    bloodline: "Royal Blue · Stendker Lineage",
    aggression: "Tenang",
    careDifficulty: "Advanced",
    recommendedTank: "≥ 250 liter (school)",
    feeding: "Beef heart blend, frozen bloodworm, pellet premium",
    temperament: "Damai, schooling, butuh komunitas",
    compatibleEcosystem: "Planted biotope tenang",
    isFeatured: true,
  },
  {
    id: "gra-ds-002",
    slug: "discus-golden-phoenix",
    name: "Show Grade Discus — Golden Phoenix",
    category: "Discus",
    price: 15_000_000,
    size: "20 cm",
    origin: "Thailand",
    rarity: "Collector Elite",
    certificateType: "F4 Show-Grade Pedigree",
    description:
      "Phoenix golden lineage dengan pigmentasi keemasan luminous. Bentuk show-grade yang sangat editorial.",
    imageUrl: DISCUS,
    gallery: [DISCUS, ECOSYSTEM, PREDATOR],
    specBadge: "Vault 02 · Pedigree F4",
    vaultId: "GRA-DS-0019",
    bloodline: "Golden Phoenix · Thai Lineage",
    aggression: "Tenang",
    careDifficulty: "Advanced",
    recommendedTank: "≥ 300 liter (school)",
    feeding: "Beef heart blend, brine shrimp, color pellet",
    temperament: "Damai, schooling",
    compatibleEcosystem: "Planted biotope minimalis",
    isFeatured: true,
  },
  {
    id: "gra-pr-001",
    slug: "channa-barca-assam-bloodline",
    name: "Channa Barca — Premium Assam Bloodline",
    category: "Predator",
    price: 65_000_000,
    size: "28 cm",
    origin: "India (Assam)",
    rarity: "Mythical Grade",
    certificateType: "Collector Registry Verified",
    description:
      "Channa Barca premium wild-line dari Assam dengan pattern flawless dan saturasi mythical-grade.",
    imageUrl: PREDATOR,
    gallery: [PREDATOR, ECOSYSTEM, AROWANA_A],
    specBadge: "Vault 03 · Registry 0091",
    vaultId: "GRA-PR-0091",
    bloodline: "Wild Assam · Brahmaputra",
    aggression: "Agresif",
    careDifficulty: "Master",
    recommendedTank: "≥ 500 liter",
    feeding: "Live feeder, udang, cricket protein",
    temperament: "Soliter, sangat teritorial",
    compatibleEcosystem: "Display tunggal, hardscape gelap",
    isFeatured: true,
  },
  {
    id: "gra-pr-002",
    slug: "peacock-bass-amazon-titan",
    name: "Peacock Bass — Amazon Titan",
    category: "Predator",
    price: 18_500_000,
    size: "40 cm",
    origin: "Amazon Basin",
    rarity: "Legendary Bloodline",
    certificateType: "Elite Predator Registry",
    description:
      "Peacock Bass titan size dari Amazon dengan warna kontras tinggi. Apex predator untuk display estate-scale.",
    imageUrl: PREDATOR,
    gallery: [PREDATOR, ECOSYSTEM, AROWANA_B],
    specBadge: "Vault 03 · Registry 0124",
    vaultId: "GRA-PR-0124",
    bloodline: "Amazon Cichla · Wild Line",
    aggression: "Apex",
    careDifficulty: "Advanced",
    recommendedTank: "≥ 1000 liter",
    feeding: "Live feeder, frozen fish, premium pellet",
    temperament: "Apex predator, perlu ruang luas",
    compatibleEcosystem: "Estate display, biotope Amazon",
  },
  {
    id: "gra-ec-001",
    slug: "luxury-aquascape-obsidian",
    name: "Luxury Aquascape Ecosystem — Obsidian Edition",
    category: "Ecosystem Setups",
    price: 125_000_000,
    size: "180 cm Tank System",
    origin: "Custom Build",
    rarity: "Signature Ecosystem",
    certificateType: "Apex Living Art Certified",
    description:
      "Aquascape signature dengan hardscape obsidian, silent filtration, spectral lighting, dan concierge maintenance bulanan.",
    imageUrl: ECOSYSTEM,
    gallery: [ECOSYSTEM, AROWANA_A, DISCUS],
    specBadge: "Atelier · Edition 01/12",
    vaultId: "GRA-EC-0001",
    bloodline: "Bespoke Atelier Build",
    aggression: "Tenang",
    careDifficulty: "Intermediate",
    recommendedTank: "180 × 60 × 60 cm",
    feeding: "Concierge feeding programme",
    temperament: "Display arsitektural",
    compatibleEcosystem: "Penthouse, lobby, ruang display",
  },
  {
    id: "gra-ec-002",
    slug: "private-penthouse-aquarium",
    name: "Private Penthouse Aquarium Installation",
    category: "Ecosystem Setups",
    price: 350_000_000,
    size: "Custom",
    origin: "Bespoke Interior Project",
    rarity: "Architectural Masterpiece",
    certificateType: "Private Collector Edition",
    description:
      "Instalasi akuarium penthouse bespoke dengan chemistry telemetry, redundant life-support, dan curated specimen rotation.",
    imageUrl: ECOSYSTEM,
    gallery: [ECOSYSTEM, AROWANA_B, PREDATOR],
    specBadge: "Atelier · Edition 02/06",
    vaultId: "GRA-EC-0008",
    bloodline: "Architectural Bespoke",
    aggression: "Tenang",
    careDifficulty: "Master",
    recommendedTank: "Custom dimensions",
    feeding: "Full concierge programme",
    temperament: "Architectural living art",
    compatibleEcosystem: "Private estate, penthouse, gallery",
  },
];

export const blogs: Blog[] = [
  {
    id: 1,
    title: "The Geometry of a Super Red Scale",
    category: "Rare Species",
    tags: ["Arowana", "Bloodline", "LuxuryAquarium"],
    author: "M. Ardyansyah",
    date: "March 2026",
    imageUrl: AROWANA_A,
    excerpt:
      "Inside the bloodline archives of Borneo's most decorated Arowana atelier — where lineage is mapped like dynastic genealogy.",
    content:
      "In the imperial bloodline ledgers of Kalimantan, each Super Red Arowana scale is mapped with the precision of dynastic genealogy. Six authenticated generations form a private vault of provenance — every dorsal arch, every crimson saturation point, recorded as a living signature.\n\nOur ateliers raise these specimens under bespoke spectral lighting, mimicking the diffused canopy light of the Kapuas Hulu basin. The result is a controlled, almost architectural development of pigment — scales that read like polished lacquer panels under collector-grade illumination.\n\nFor the collector, owning an Imperial Crimson is less an acquisition than an inheritance: a slow, deliberate stewardship of a bloodline that predates the display tank it inhabits.",
  },
  {
    id: 2,
    title: "Closed-Loop: Engineering Silent Water",
    category: "Aquascape",
    tags: ["Aquascape", "Atelier", "LuxuryAquarium"],
    author: "K. Wijaya",
    date: "February 2026",
    imageUrl: ECOSYSTEM,
    excerpt:
      "How our atelier engineers acoustically silent biotopes for private penthouses, from spectral lighting to chemistry telemetry.",
    content:
      "Silence is the rarest material in a private penthouse. Our atelier engineers closed-loop biotopes that disappear from the acoustic field of a room — chambered filtration, decoupled pump mounts, and overflow weirs tuned to laminar flow.\n\nChemistry telemetry runs as a quiet background instrument: dissolved oxygen, redox, conductivity, all whispering through a private dashboard. The ecosystem stabilises itself; the collector experiences only the slow theatre of living water.\n\nThe outcome is architectural — an aquarium that behaves less like equipment and more like a fixed work of art, indistinguishable from the cabinetry it inhabits.",
  },
  {
    id: 3,
    title: "Quarantine as Curatorial Practice",
    category: "Collector Guides",
    tags: ["Discus", "Provenance", "Collector"],
    author: "Dr. R. Halim",
    date: "January 2026",
    imageUrl: DISCUS,
    excerpt:
      "A six-week pathogen matrix isn't logistics — it's the curatorial threshold separating a specimen from a masterpiece.",
    content:
      "Six weeks of structured quarantine is not a logistical formality. It is the curatorial threshold that separates a specimen from a masterpiece. Each arrival enters a sterile, climate-stable chamber and is observed through a pathogen matrix designed by our resident veterinarians.\n\nFeeding protocols are titrated weekly. Behavioural baselines are recorded. Only after a complete, documented release window does a fish enter the collector vault for placement.\n\nIt is, fundamentally, an act of curation — the same discipline a museum applies before a work joins the permanent collection.",
  },
  {
    id: 4,
    title: "The Apex Predator, Reframed",
    category: "News",
    tags: ["Predator", "WildLine", "Estate"],
    author: "S. Pranata",
    date: "December 2025",
    imageUrl: PREDATOR,
    excerpt:
      "Notes from the Xingu — how wild-line predators are documented, certified, and translated into private estate theatres.",
    content:
      "Along the Xingu, wild-line predators are documented at the source — coordinates, water chemistry, the precise micro-habitat each specimen was drawn from. That dossier travels with the fish, eventually translated into the architecture of a private estate display.\n\nTo reframe an apex predator as living art requires more than a large tank. It demands hardscape that references the original biotope, lighting that respects the animal's diurnal rhythm, and feeding protocols that preserve dignity over spectacle.\n\nThe finest predator displays we build are quiet, almost reverent — theatres in which the collector is the audience, never the subject.",
  },
  {
    id: 5,
    title: "Notes on a Planted Biotope",
    category: "Tips",
    tags: ["Aquascape", "Planted", "Discus"],
    author: "I. Pratama",
    date: "November 2025",
    imageUrl: ECOSYSTEM_B,
    excerpt:
      "On substrate stratigraphy, CO2 discipline, and the slow editorial work of composing a living planted scene.",
    content:
      "A planted biotope is composed the way an editorial page is composed — through restraint, hierarchy, and negative space. Substrate stratigraphy sets the geological premise; CO2 discipline sustains the vegetative argument.\n\nWe favour slow-growth scenes built around a single architectural specimen, rather than dense polyculture. The result reads as a single, contemplative image rather than a botanical inventory.\n\nMaintained correctly, such a scene matures for years — a living draft that the atelier and collector revise together, season by season.",
  },
];


export const formatIDR = (n: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);

export const heritage = [
  {
    year: "2016",
    title: "Humble Beginnings",
    body: "Gemilang Rezeki Aquatic dimulai dari passion mendalam terhadap ornamental fish culture dan ekosistem aquatic langka di Indonesia.",
  },
  {
    year: "2018",
    title: "The Search for Elite Bloodlines",
    body: "Fokus meluas ke sourcing Super Red Arowana, Show-Grade Discus, Channa Barca, dan exotic predators dengan genetik premium collector-grade.",
  },
  {
    year: "2020",
    title: "Building Trust & Reputation",
    body: "Dikenal lewat strict quarantine systems, premium nutrition protocols, healthy specimen conditioning, dan elite collector service.",
  },
  {
    year: "2022",
    title: "Luxury Aquatic Experience",
    body: "Berevolusi dari toko ikan menjadi luxury aquarium consultation, premium aquascape ecosystems, dan architectural aquatic installations.",
  },
  {
    year: "2024",
    title: "Digital Expansion & Private Collector Network",
    body: "Membangun digital collector ecosystem, curated rare arrivals, premium online showcases, dan collector-focused consultation.",
  },
  {
    year: "2026",
    title: "The Flagship Collector Experience",
    body: "Hari ini, Gemilang Rezeki Aquatic berdiri sebagai luxury collector destination — sebuah institusi sinematik bagi living aquatic masterpieces.",
  },
];
