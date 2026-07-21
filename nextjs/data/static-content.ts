// ─── Static Data ───────────────────────────────────────────────────
// Extracted from apex/src/data/products.ts — hardcoded content for
// customer-facing pages (Heritage, About, Atelier, Home sections).

export const formatIDR = (n: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);

// ─── Heritage Timeline (Home + Heritage Page) ─────────────────────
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

// ─── About Page ───────────────────────────────────────────────────
export const milestones = [
  { year: "2017", title: "Private Collector Origins", body: "Founded as a private collector studio sourcing rare Indonesian Arowana bloodlines for a closed circle of enthusiasts." },
  { year: "2019", title: "First DNA Certified Imports", body: "Introduced microchip-verified provenance and pathogen quarantine as standard practice for every specimen." },
  { year: "2021", title: "Luxury Ecosystem Expansion", body: "Launched bespoke aquascape architecture for penthouses, galleries, and private estates across Southeast Asia." },
  { year: "2024", title: "Elite Collector Concierge", body: "Opened the Concierge wing — a discreet acquisition, care, and curation service for our most decorated collectors." },
  { year: "2026", title: "Gemilang Rezeki Digital Vault", body: "Unveiled the digital flagship: a cinematic collector institution for living aquatic masterpieces." },
];

export const team = [
  { name: "M. Ardyansyah", role: "Founder & Collector Director", photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=900" },
  { name: "K. Wijaya", role: "Ecosystem Specialist", photo: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=900" },
  { name: "Dr. R. Halim", role: "Rare Specimen Curator", photo: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&q=80&w=900" },
  { name: "S. Pranata", role: "Concierge Manager", photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=900" },
];

// ─── Testimonials (Home Page) ─────────────────────────────────────
export const testimonials = [
  {
    quote: "The Vault delivery felt closer to receiving a Patek than acquiring a living animal. Documentation, lineage, ceremony — all immaculate.",
    name: "H. Tanoto",
    role: "Private Collector · Singapore",
  },
  {
    quote: "Our Atelier ecosystem has run silently for two years. The concierge tier is what separates Apex from every other operator in the region.",
    name: "Estate of M. Wijaya",
    role: "Bali Residence",
  },
  {
    quote: "I trust their quarantine matrix more than I trust my own vet. Three Mythical-grade specimens, zero incidents, full DNA trace.",
    name: "C. Halim",
    role: "Founder · Aurum Group",
  },
];

// ─── Categories (Home Page) ──────────────────────────────────────
export const categories = [
  {
    label: "Super Red Arowana",
    no: "01",
    img: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&q=80&w=1400",
    desc: "DNA-verified imperial bloodlines from Borneo's most decorated ateliers.",
  },
  {
    label: "Show-Grade Discus",
    no: "02",
    img: "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&q=80&w=1400",
    desc: "F4 pedigree Stendker & Forrest lineages cultivated under panel-graded conditions.",
  },
  {
    label: "Exotic Predators",
    no: "03",
    img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1400",
    desc: "Wild-line Black Diamond stingrays, platinum gars, and apex specimens.",
  },
  {
    label: "Atelier Ecosystems",
    no: "04",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1400",
    desc: "Closed-loop bespoke biotopes engineered as private architectural objects.",
  },
];

// ─── Trust Pillars (Home Page) ───────────────────────────────────
export const trustPillars = [
  {
    title: "Genetic & DNA Verification",
    body: "Every specimen registered with microchip provenance and lineage validation across multiple authenticated generations.",
  },
  {
    title: "Bespoke Climate Transport",
    body: "Pressure-stable, temperature-regulated, oxygen-monitored transit. Hand-escorted by accredited aquatic logistics specialists.",
  },
  {
    title: "Elite Quarantine Verification",
    body: "A six-week pathogen matrix in isolated atelier vaults precedes every release. No exceptions, no compromise.",
  },
];

// ─── Ecosystems Features (Home Page) ─────────────────────────────
export const ecosystemFeatures = [
  "Closed-loop automated chemistry & telemetry",
  "Spectral lighting tuned to specimen biorhythm",
  "Six-week pathogen quarantine matrices",
  "Redundant silent filtration architecture",
  "On-call concierge maintenance, globally",
];

// ─── Heritage Archive Images (Home Heritage Section) ─────────────
export const heritageArchiveImages = [
  "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&q=80&w=900",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=900",
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=900",
  "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&q=80&w=900",
  "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=900",
  "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&q=80&w=900",
];

// ─── Atelier Page Data ───────────────────────────────────────────
export const atelierServices = [
  { title: "Private Aquarium Architecture", text: "Custom-built luxury aquariums integrated into villas, penthouses, lounges, and executive interiors.", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1400" },
  { title: "Elite Aquascape Design", text: "Museum-grade aquascape compositions using imported stone, wood, and rare aquatic flora.", img: "https://images.unsplash.com/photo-1520637836862-4d197d17c55a?auto=format&fit=crop&q=80&w=1400" },
  { title: "Rare Specimen Curation", text: "Private sourcing for certified bloodline Arowanas, exotic predators, and collector-grade discus.", img: "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&q=80&w=1400" },
  { title: "Smart Ecosystem Engineering", text: "Automated filtration, lighting, temperature, and oxygen systems engineered for elite aquatic stability.", img: "https://images.unsplash.com/photo-1571752726703-5e7d1f6a986d?auto=format&fit=crop&q=80&w=1400" },
  { title: "Concierge Maintenance Program", text: "Scheduled premium maintenance with ecosystem monitoring and water health optimization.", img: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&q=80&w=1400" },
  { title: "Collector Room Consultation", text: "Luxury interior integration for showcasing living aquatic masterpieces.", img: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=1400" },
];

export const atelierProcess = [
  { n: "01", title: "Private Consultation", text: "Understand collector preferences, interior style, and specimen goals." },
  { n: "02", title: "Ecosystem Blueprint", text: "Develop cinematic 3D-inspired aquarium concepts and layouts." },
  { n: "03", title: "Specimen Curation", text: "Select rare fish, bloodlines, aquascapes, and ecosystem pairings." },
  { n: "04", title: "Installation & Calibration", text: "Deploy luxury ecosystem systems with precise environmental balancing." },
  { n: "05", title: "Concierge Aftercare", text: "Ongoing ecosystem monitoring and private maintenance service." },
];

export const atelierProjects = [
  { title: "Jakarta Penthouse Ecosystem", cat: "Residential · Architectural", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1600", span: "lg:col-span-7 lg:row-span-2 aspect-[4/5]" },
  { title: "Bali Oceanic Villa Installation", cat: "Villa · Reef Composition", img: "https://images.unsplash.com/photo-1564540583246-934409427776?auto=format&fit=crop&q=80&w=1200", span: "lg:col-span-5 aspect-[4/3]" },
  { title: "Executive Lounge Predator Wall", cat: "Commercial · Exotic Predators", img: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?auto=format&fit=crop&q=80&w=1200", span: "lg:col-span-5 aspect-[4/3]" },
  { title: "Imperial Arowana Gallery", cat: "Private Vault · Super Red", img: "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&q=80&w=1200", span: "lg:col-span-6 aspect-[3/2]" },
  { title: "Private Collector Discus Sanctuary", cat: "Sanctuary · Show-Grade Discus", img: "https://images.unsplash.com/photo-1520637836862-4d197d17c55a?auto=format&fit=crop&q=80&w=1200", span: "lg:col-span-6 aspect-[3/2]" },
];

export const configOptions = {
  size: ["Compact · 120cm", "Atelier · 180cm", "Grand · 240cm", "Imperial · 320cm"],
  glass: ["Low-Iron Clear", "Optiwhite Diamond", "Curved Panoramic"],
  light: ["Champagne Warm", "Editorial Daylight", "Emerald Caustic"],
  filter: ["Silent Sump Mk II", "Closed-loop Telemetry", "Reef Pro Triplex"],
  scape: ["Stone Cathedral", "Iwagumi Minimal", "Jungle Estuary", "Reef Composition"],
  fish: ["Super Red Arowana", "Show-Grade Discus", "Exotic Predators", "Reef Sanctuary"],
  cabinet: ["Smoked Oak", "Brushed Walnut", "Lacquered Onyx", "Travertine Stone"],
} as const;
