import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const connectionString = process.env.DATABASE_URL!.replace("mysql://", "mariadb://");
const adapter = new PrismaMariaDb(connectionString);
const prisma = new PrismaClient({ adapter });

const categoriesData = [
  {
    name: "Nishikigoi (Koi)",
    slug: "nishikigoi-koi",
    scientificName: "Cyprinus rubrofuscus",
    origin: "Japan",
    description: "Premium ornamental carp known for their beautiful patterns and vivid colors, considered living jewels in water gardens.",
    featured: true,
    published: true,
  },
  {
    name: "Asian Arowana",
    slug: "asian-arowana",
    scientificName: "Scleropages formosus",
    origin: "Southeast Asia",
    description: "A highly prized luxury fish known as the Dragon Fish, revered for its majestic swimming style and metallic scales.",
    featured: true,
    published: true,
  },
  {
    name: "Discus",
    slug: "discus",
    scientificName: "Symphysodon",
    origin: "Amazon River Basin",
    description: "Known as the King of the Aquarium, these flat-bodied cichlids exhibit stunning colors and graceful movements.",
    featured: true,
    published: true,
  },
  {
    name: "Betta",
    slug: "betta",
    scientificName: "Betta splendens",
    origin: "Thailand",
    description: "Vibrant and aggressive freshwater fish famous for their flowing, colorful fins and solitary, majestic presence.",
    featured: false,
    published: true,
  },
  {
    name: "Flowerhorn",
    slug: "flowerhorn",
    scientificName: "Cichlasoma sp.",
    origin: "Malaysia / Taiwan",
    description: "A striking hybrid cichlid distinguished by vivid colors, distinct black markings, and a prominent nuchal hump.",
    featured: true,
    published: true,
  },
  {
    name: "Ranchu",
    slug: "ranchu",
    scientificName: "Carassius auratus",
    origin: "Japan",
    description: "A highly esteemed fancy goldfish known as the 'King of Goldfish', characterized by its hood and lack of a dorsal fin.",
    featured: true,
    published: true,
  },
  {
    name: "Oranda",
    slug: "oranda",
    scientificName: "Carassius auratus",
    origin: "China",
    description: "A popular fancy goldfish identified by a prominent raspberry-like hood on its head and elegant, flowing fins.",
    featured: false,
    published: true,
  },
  {
    name: "Ryukin",
    slug: "ryukin",
    scientificName: "Carassius auratus",
    origin: "Japan",
    description: "A hardy and attractive goldfish with a deep body, a characteristic dorsal hump, and long, graceful fins.",
    featured: false,
    published: true,
  },
  {
    name: "Lionhead",
    slug: "lionhead",
    scientificName: "Carassius auratus",
    origin: "China",
    description: "A dorsal-less fancy goldfish known for its massive headgrowth that resembles a lion's mane.",
    featured: false,
    published: true,
  },
  {
    name: "Telescope Goldfish",
    slug: "telescope-goldfish",
    scientificName: "Carassius auratus",
    origin: "China",
    description: "A unique fancy goldfish featuring protruding eyes and a rounded body, presenting a distinct and charming appearance.",
    featured: false,
    published: true,
  },
  {
    name: "Pearlscale",
    slug: "pearlscale",
    scientificName: "Carassius auratus",
    origin: "China",
    description: "Recognized by its golf-ball-like spherical body and unique scales that possess a hard, pearly, raised center.",
    featured: false,
    published: true,
  },
  {
    name: "Guppy",
    slug: "guppy",
    scientificName: "Poecilia reticulata",
    origin: "South America",
    description: "One of the world's most popular freshwater aquarium fish, known for its endless variety of vibrant color patterns.",
    featured: false,
    published: true,
  },
  {
    name: "Endler Guppy",
    slug: "endler-guppy",
    scientificName: "Poecilia wingei",
    origin: "Venezuela",
    description: "A colorful, closely related cousin of the common guppy, featuring intense neon metallic colors and active behavior.",
    featured: false,
    published: true,
  },
  {
    name: "Molly",
    slug: "molly",
    scientificName: "Poecilia sphenops",
    origin: "Mexico",
    description: "A highly adaptable and active livebearer fish available in various color morphs and fin shapes.",
    featured: false,
    published: true,
  },
  {
    name: "Platy",
    slug: "platy",
    scientificName: "Xiphophorus maculatus",
    origin: "Central America",
    description: "Peaceful and robust freshwater fish that add a brilliant splash of red, orange, and yellow to community aquariums.",
    featured: false,
    published: true,
  },
  {
    name: "Swordtail",
    slug: "swordtail",
    scientificName: "Xiphophorus hellerii",
    origin: "North and Central America",
    description: "An active livebearer characterized by the striking, elongated lower lobe of the male's caudal fin.",
    featured: false,
    published: true,
  },
  {
    name: "Freshwater Stingray",
    slug: "freshwater-stingray",
    scientificName: "Potamotrygonidae",
    origin: "Amazon River Basin",
    description: "Exotic and intelligent bottom-dwelling rays known for their fascinating circular bodies and beautiful spotted patterns.",
    featured: true,
    published: true,
  },
  {
    name: "Pleco",
    slug: "pleco",
    scientificName: "Hypostomus plecostomus",
    origin: "South America",
    description: "Armored catfish famous for their algae-eating habits and unique sucker mouths, essential for keeping tanks clean.",
    featured: false,
    published: true,
  },
  {
    name: "Zebra Pleco",
    slug: "zebra-pleco",
    scientificName: "Hypancistrus zebra",
    origin: "Xingu River, Brazil",
    description: "A highly sought-after L-number pleco displaying a striking black and white striped pattern resembling a zebra.",
    featured: false,
    published: true,
  },
  {
    name: "L-number Pleco",
    slug: "l-number-pleco",
    scientificName: "Loricariidae",
    origin: "South America",
    description: "A diverse group of premium ornamental armored catfish identified by the L-number classification system.",
    featured: false,
    published: true,
  },
  {
    name: "Oscar",
    slug: "oscar",
    scientificName: "Astronotus ocellatus",
    origin: "Amazon River Basin",
    description: "A highly intelligent and personable large cichlid known for recognizing its owner and exhibiting 'dog-like' behavior.",
    featured: false,
    published: true,
  },
  {
    name: "Peacock Bass",
    slug: "peacock-bass",
    scientificName: "Cichla",
    origin: "Amazon River Basin",
    description: "A large, aggressive predatory cichlid sporting vivid colors and a distinct eyespot on its tail.",
    featured: false,
    published: true,
  },
  {
    name: "Channa",
    slug: "channa",
    scientificName: "Channidae",
    origin: "Asia",
    description: "Fascinating snakehead fish known for their predatory nature, vibrant patterns, and labyrinth organ allowing them to breathe air.",
    featured: false,
    published: true,
  },
  {
    name: "Freshwater Puffer",
    slug: "freshwater-puffer",
    scientificName: "Tetraodontidae",
    origin: "Southeast Asia / Africa",
    description: "Inquisitive and intelligent fish featuring unique swimming mechanics and the ability to inflate when threatened.",
    featured: false,
    published: true,
  },
  {
    name: "Clown Loach",
    slug: "clown-loach",
    scientificName: "Chromobotia macracanthus",
    origin: "Indonesia",
    description: "A highly active, schooling bottom-dweller characterized by its bright orange body and thick black bands.",
    featured: false,
    published: true,
  },
  {
    name: "Bala Shark",
    slug: "bala-shark",
    scientificName: "Balantiocheilos melanopterus",
    origin: "Southeast Asia",
    description: "A sleek, silver torpedo-shaped fish with contrasting black-edged fins, resembling a miniature shark.",
    featured: false,
    published: true,
  },
  {
    name: "Red Tail Catfish",
    slug: "red-tail-catfish",
    scientificName: "Phractocephalus hemioliopterus",
    origin: "Amazon River Basin",
    description: "A massive, fast-growing predatory catfish recognized by its broad head and vibrant red-orange tail.",
    featured: false,
    published: true,
  },
  {
    name: "Datnoid",
    slug: "datnoid",
    scientificName: "Datnioididae",
    origin: "Southeast Asia",
    description: "Also known as Tiger Fish, these predators are prized for their striking vertical black bars on a gold or silver body.",
    featured: false,
    published: true,
  },
  {
    name: "Bichir",
    slug: "bichir",
    scientificName: "Polypteridae",
    origin: "Africa",
    description: "Prehistoric-looking, elongated fish with dorsal finlets, closely resembling a living dragon or dinosaur.",
    featured: false,
    published: true,
  },
  {
    name: "Gar",
    slug: "gar",
    scientificName: "Lepisosteidae",
    origin: "North and Central America",
    description: "Ancient, torpedo-shaped predatory fish armed with elongated jaws filled with sharp, needle-like teeth.",
    featured: false,
    published: true,
  },
  {
    name: "Marine Clownfish",
    slug: "marine-clownfish",
    scientificName: "Amphiprioninae",
    origin: "Indo-Pacific",
    description: "Iconic saltwater fish famous for their symbiotic relationship with sea anemones and striking orange-and-white bands.",
    featured: true,
    published: true,
  },
  {
    name: "Blue Tang",
    slug: "blue-tang",
    scientificName: "Paracanthurus hepatus",
    origin: "Indo-Pacific",
    description: "A stunningly beautiful marine surgeonfish displaying a vibrant royal blue body and bright yellow tail.",
    featured: false,
    published: true,
  },
  {
    name: "Angelfish (Marine)",
    slug: "angelfish-marine",
    scientificName: "Pomacanthidae",
    origin: "Tropical Reefs",
    description: "Majestic saltwater fish showcasing some of the most vibrant and complex color patterns found on coral reefs.",
    featured: false,
    published: true,
  },
  {
    name: "Butterflyfish",
    slug: "butterflyfish",
    scientificName: "Chaetodontidae",
    origin: "Tropical Reefs",
    description: "Elegant and delicate marine fish characterized by their flat bodies, pointed snouts, and brilliant colors.",
    featured: false,
    published: true,
  },
  {
    name: "Surgeonfish",
    slug: "surgeonfish",
    scientificName: "Acanthuridae",
    origin: "Tropical Reefs",
    description: "Active marine grazers equipped with scalpel-like spines at the base of their tails, vital for reef health.",
    featured: false,
    published: true,
  },
  {
    name: "Seahorse",
    slug: "seahorse",
    scientificName: "Hippocampus",
    origin: "Global Oceans",
    description: "Fascinating and delicate marine creatures known for their horse-like heads, prehensile tails, and upright swimming.",
    featured: false,
    published: true,
  },
  {
    name: "Freshwater Shrimp",
    slug: "freshwater-shrimp",
    scientificName: "Caridina / Neocaridina",
    origin: "Asia",
    description: "Small, colorful, and highly active crustaceans that serve as excellent cleaners in planted aquariums.",
    featured: false,
    published: true,
  },
  {
    name: "Crystal Red Shrimp",
    slug: "crystal-red-shrimp",
    scientificName: "Caridina cantonensis",
    origin: "Japan (Bred)",
    description: "A highly prized ornamental shrimp featuring striking, opaque red and white banding patterns.",
    featured: false,
    published: true,
  },
  {
    name: "Sulawesi Shrimp",
    slug: "sulawesi-shrimp",
    scientificName: "Caridina dennerli",
    origin: "Sulawesi, Indonesia",
    description: "Exotic and delicate freshwater shrimp endemic to the ancient lakes of Sulawesi, exhibiting spectacular colors.",
    featured: false,
    published: true,
  },
  {
    name: "Axolotl",
    slug: "axolotl",
    scientificName: "Ambystoma mexicanum",
    origin: "Lake Xochimilco, Mexico",
    description: "A unique neotenic salamander that retains its feathery external gills and aquatic lifestyle throughout its entire life.",
    featured: false,
    published: true,
  }
];

async function seedCategories() {
  console.log("Seeding product categories...");
  
  let count = 0;
  for (const category of categoriesData) {
    const existing = await prisma.product.findUnique({
      where: { slug: category.slug }
    });

    if (!existing) {
      await prisma.product.create({
        data: category
      });
      count++;
    }
  }

  console.log(`Successfully seeded ${count} new product categories.`);
}

seedCategories()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
