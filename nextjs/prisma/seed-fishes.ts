import "dotenv/config";
import { PrismaClient, FishGender, FishStatus } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const connectionString = process.env.DATABASE_URL!.replace("mysql://", "mariadb://");
const adapter = new PrismaMariaDb(connectionString);
const prisma = new PrismaClient({ adapter });

async function seedFishes() {
  console.log("Seeding 100 premium fish records...");

  // Fetch products to map by slug/name
  const products = await prisma.product.findMany();
  const getProductId = (slug: string) => products.find((p) => p.slug === slug)?.id;

  // Fetch bloodlines to map by name
  const bloodlines = await prisma.bloodline.findMany();
  const getBloodlineId = (name: string) => bloodlines.find((b) => b.name === name)?.id;

  const fishesData = [
    // --- KOI (20 items) ---
    {
      code: "KOI-001", name: "Dainichi Emperor", productSlug: "nishikigoi-koi", bloodlineName: "Dainichi",
      gender: "FEMALE", size: 85.5, age: 48, price: 150000000, stock: 1, status: "AVAILABLE", featured: true,
      description: "Exceptional jumbo Showa with deep, wrapping sumi and thick beni. Raised from the renowned Dainichi bloodline, exhibiting outstanding body conformation and championship-quality skin."
    },
    {
      code: "KOI-002", name: "Sakai Royal Crown", productSlug: "nishikigoi-koi", bloodlineName: "Sakai",
      gender: "FEMALE", size: 78.0, age: 36, price: 210000000, stock: 1, status: "RESERVED", featured: true,
      description: "A flawless Sakai Kohaku featuring a distinct four-step (Yondan) pattern. The shiroji is snow-white and the beni is incredibly uniform, offering immense growth potential."
    },
    {
      code: "KOI-003", name: "Momotaro Giant", productSlug: "nishikigoi-koi", bloodlineName: "Momotaro",
      gender: "MALE", size: 92.0, age: 60, price: 180000000, stock: 1, status: "AVAILABLE", featured: true,
      description: "Massive Sanke with a powerful frame and dynamic stepping patterns. Its sumi is perfectly placed across a luminous white base, ideal for jumbo collector tanks."
    },
    {
      code: "KOI-004", name: "Omosako Shadow", productSlug: "nishikigoi-koi", bloodlineName: "Omosako",
      gender: "UNKNOWN", size: 65.0, age: 24, price: 85000000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Premium Shiro Utsuri showing deep, lacquer-like sumi against a pure white background. The pattern balance is nearly perfect, promising a breathtaking future."
    },
    {
      code: "KOI-005", name: "Isa Crimson", productSlug: "nishikigoi-koi", bloodlineName: "Isa",
      gender: "FEMALE", size: 70.5, age: 30, price: 125000000, stock: 1, status: "SOLD", featured: true,
      description: "An elegant Showa displaying intense crimson red and classic wrapping sumi. Exceptional body line and pristine skin quality."
    },
    {
      code: "KOI-006", name: "Hoshikin Sunrise", productSlug: "nishikigoi-koi", bloodlineName: "Hoshikin",
      gender: "MALE", size: 55.0, age: 18, price: 45000000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Striking Kohaku with a vibrant, glowing red pattern. Perfect body proportions and highly defined edges (kiwa)."
    },
    {
      code: "KOI-007", name: "Marudo Titan", productSlug: "nishikigoi-koi", bloodlineName: "Marudo",
      gender: "FEMALE", size: 88.0, age: 52, price: 140000000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Voluminous body structure typical of Marudo genetics. This Sanke exhibits thick, vibrant red and strategic black markings."
    },
    {
      code: "KOI-008", name: "Marusei Pearl", productSlug: "nishikigoi-koi", bloodlineName: "Marusei",
      gender: "UNKNOWN", size: 45.0, age: 12, price: 25000000, stock: 1, status: "AVAILABLE", featured: false,
      description: "High-quality Gosanke offspring with incredible scale reticulation and a soft, refined appearance."
    },
    {
      code: "KOI-009", name: "Shinoda Doitsu Majesty", productSlug: "nishikigoi-koi", bloodlineName: "Shinoda",
      gender: "FEMALE", size: 68.0, age: 28, price: 95000000, stock: 1, status: "AVAILABLE", featured: true,
      description: "Flawless scaleless Doitsu Showa. The contrast between the deep sumi, stark white, and vibrant beni is visually stunning."
    },
    {
      code: "KOI-010", name: "Torazo Elegance", productSlug: "nishikigoi-koi", bloodlineName: "Torazo",
      gender: "FEMALE", size: 75.0, age: 40, price: 110000000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Classic Kohaku with extremely thick skin and an elegant stepping pattern. Demonstrates traditional Japanese beauty."
    },
    {
      code: "KOI-011", name: "Sensuke Blossom", productSlug: "nishikigoi-koi", bloodlineName: "Sensuke",
      gender: "MALE", size: 60.0, age: 22, price: 55000000, stock: 1, status: "RESERVED", featured: false,
      description: "Soft, refined beni paired with beautifully clean white skin. A highly coveted collector's choice."
    },
    {
      code: "KOI-012", name: "Matsunosuke Platinum", productSlug: "nishikigoi-koi", bloodlineName: "Matsunosuke",
      gender: "FEMALE", size: 82.0, age: 45, price: 175000000, stock: 1, status: "AVAILABLE", featured: true,
      description: "Enormous growth capabilities with signature fukurin. This koi glows with a distinct metallic sheen under sunlight."
    },
    {
      code: "KOI-013", name: "Dainichi Thunder", productSlug: "nishikigoi-koi", bloodlineName: "Dainichi",
      gender: "MALE", size: 72.0, age: 34, price: 88000000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Powerful Showa with lightning-like sumi patterns across its back. Excellent skin quality and vitality."
    },
    {
      code: "KOI-014", name: "Sakai Autumn", productSlug: "nishikigoi-koi", bloodlineName: "Sakai",
      gender: "FEMALE", size: 66.0, age: 26, price: 92000000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Sanke with a delicate, autumnal red pattern and subtle, ink-like black spots. A true masterpiece of balance."
    },
    {
      code: "KOI-015", name: "Momotaro Blaze", productSlug: "nishikigoi-koi", bloodlineName: "Momotaro",
      gender: "MALE", size: 80.0, age: 42, price: 130000000, stock: 1, status: "SOLD", featured: true,
      description: "Intensely colored Kohaku with a continuous red pattern from head to tail. Broad shoulders and massive frame."
    },
    {
      code: "KOI-016", name: "Omosako Eclipse", productSlug: "nishikigoi-koi", bloodlineName: "Omosako",
      gender: "FEMALE", size: 58.0, age: 20, price: 65000000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Shiro Utsuri with a dominant black pattern that creates a striking eclipse effect over the white base."
    },
    {
      code: "KOI-017", name: "Isa Monarch", productSlug: "nishikigoi-koi", bloodlineName: "Isa",
      gender: "UNKNOWN", size: 50.0, age: 14, price: 35000000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Young Showa exhibiting excellent potential. The sumi is just beginning to emerge, promising a dramatic transformation."
    },
    {
      code: "KOI-018", name: "Hoshikin Ruby", productSlug: "nishikigoi-koi", bloodlineName: "Hoshikin",
      gender: "FEMALE", size: 62.0, age: 25, price: 78000000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Kohaku with ruby-red beni that appears almost translucent. Impeccable kiwa and sashi."
    },
    {
      code: "KOI-019", name: "Marudo Serenity", productSlug: "nishikigoi-koi", bloodlineName: "Marudo",
      gender: "MALE", size: 77.0, age: 38, price: 105000000, stock: 1, status: "AVAILABLE", featured: false,
      description: "A serene Sanke with a spacious white background and carefully distributed red and black accents."
    },
    {
      code: "KOI-020", name: "Marusei Silver", productSlug: "nishikigoi-koi", bloodlineName: "Marusei",
      gender: "FEMALE", size: 85.0, age: 50, price: 160000000, stock: 1, status: "AVAILABLE", featured: true,
      description: "A breathtaking Hikarimono with brilliant silver reticulation. Glistens beautifully in any premium pond setting."
    },

    // --- ASIAN AROWANA (20 items) ---
    {
      code: "ARO-001", name: "Scarlet King", productSlug: "asian-arowana", bloodlineName: "Super Red",
      gender: "MALE", size: 45.0, age: 24, price: 85000000, stock: 1, status: "AVAILABLE", featured: true,
      description: "Premium Super Red Asian Arowana displaying intense crimson coloration and broad metallic scales. An ideal collector specimen with outstanding genetic quality and a prominent spoon head."
    },
    {
      code: "ARO-002", name: "Golden Phoenix", productSlug: "asian-arowana", bloodlineName: "Crossback Golden",
      gender: "FEMALE", size: 50.0, age: 30, price: 120000000, stock: 1, status: "RESERVED", featured: true,
      description: "Flawless Crossback Golden Arowana with full pearlies and gold crossing the sixth level. Exceptional swimming posture and striking metallic shine."
    },
    {
      code: "ARO-003", name: "Blue Majesty", productSlug: "asian-arowana", bloodlineName: "Blue Base Crossback",
      gender: "UNKNOWN", size: 38.0, age: 18, price: 95000000, stock: 1, status: "AVAILABLE", featured: true,
      description: "Stunning Blue Base Crossback featuring a deep purplish-blue core surrounded by brilliant high-karat gold scale rims. A true masterpiece of aquatic genetics."
    },
    {
      code: "ARO-004", name: "Crimson Legend", productSlug: "asian-arowana", bloodlineName: "Chili Red",
      gender: "MALE", size: 55.0, age: 36, price: 150000000, stock: 1, status: "AVAILABLE", featured: true,
      description: "Legendary Chili Red Arowana with diamond-shaped scales and a fierce crimson core. Exhibits aggressive, majestic swimming behavior."
    },
    {
      code: "ARO-005", name: "Mahogany Baron", productSlug: "asian-arowana", bloodlineName: "Blood Red",
      gender: "FEMALE", size: 60.0, age: 48, price: 110000000, stock: 1, status: "SOLD", featured: false,
      description: "Deep, rich mahogany-red coloration that has developed intensely over time. Robust and thick body proportions make this a standout centerpiece."
    },
    {
      code: "ARO-006", name: "Golden Titan", productSlug: "asian-arowana", bloodlineName: "Highback Golden",
      gender: "MALE", size: 42.0, age: 20, price: 45000000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Robust Highback Golden Arowana with scales rising beautifully to the fifth level. Excellent shine and remarkable vitality."
    },
    {
      code: "ARO-007", name: "Platinum Ghost", productSlug: "asian-arowana", bloodlineName: "Platinum",
      gender: "UNKNOWN", size: 35.0, age: 16, price: 250000000, stock: 1, status: "AVAILABLE", featured: true,
      description: "Incredibly rare snow-white Arowana with a flawless, metallic platinum sheen across its entire body. A museum-quality specimen."
    },
    {
      code: "ARO-008", name: "Ruby Emperor", productSlug: "asian-arowana", bloodlineName: "Super Red",
      gender: "MALE", size: 30.0, age: 12, price: 55000000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Young Super Red with tremendous potential. Color development is already showing deep ruby hues on the gill plates and finnage."
    },
    {
      code: "ARO-009", name: "Aura Gold", productSlug: "asian-arowana", bloodlineName: "Crossback Golden",
      gender: "FEMALE", size: 48.0, age: 28, price: 98000000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Exquisite Crossback with a glowing golden aura. The scales are perfectly aligned, creating a seamless metallic armor."
    },
    {
      code: "ARO-010", name: "Sapphire Crown", productSlug: "asian-arowana", bloodlineName: "Blue Base Crossback",
      gender: "MALE", size: 40.0, age: 19, price: 88000000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Distinct sapphire-blue base color that contrasts sharply with the golden rims. Very active and displays excellent appetite."
    },
    {
      code: "ARO-011", name: "Volcano Red", productSlug: "asian-arowana", bloodlineName: "Chili Red",
      gender: "FEMALE", size: 52.0, age: 32, price: 135000000, stock: 1, status: "AVAILABLE", featured: true,
      description: "Intense, fiery red coloration resembling a volcano. Broad body and exceptional finnage spread when swimming."
    },
    {
      code: "ARO-012", name: "Noble Blood", productSlug: "asian-arowana", bloodlineName: "Blood Red",
      gender: "MALE", size: 58.0, age: 40, price: 105000000, stock: 1, status: "AVAILABLE", featured: false,
      description: "A stately Arowana with deep, aristocratic red tones. Its calm, commanding presence dominates any large aquarium."
    },
    {
      code: "ARO-013", name: "Sunlight Highback", productSlug: "asian-arowana", bloodlineName: "Highback Golden",
      gender: "UNKNOWN", size: 32.0, age: 14, price: 38000000, stock: 1, status: "RESERVED", featured: false,
      description: "Bright, sunlight-like golden scales. Shows great promise for further color development as it matures."
    },
    {
      code: "ARO-014", name: "Ivory Dragon", productSlug: "asian-arowana", bloodlineName: "Platinum",
      gender: "FEMALE", size: 28.0, age: 10, price: 200000000, stock: 1, status: "AVAILABLE", featured: true,
      description: "A pristine, ivory-white juvenile Platinum Arowana. Completely devoid of dark pigments, glowing under aquarium lights."
    },
    {
      code: "ARO-015", name: "Imperial Red", productSlug: "asian-arowana", bloodlineName: "Super Red",
      gender: "MALE", size: 65.0, age: 50, price: 180000000, stock: 1, status: "SOLD", featured: true,
      description: "A fully mature, massive Super Red. The coloration is at its absolute peak, displaying a deep, blood-red hue throughout."
    },
    {
      code: "ARO-016", name: "Golden Sovereign", productSlug: "asian-arowana", bloodlineName: "Crossback Golden",
      gender: "FEMALE", size: 44.0, age: 22, price: 110000000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Exceptional gold intensity with fully developed pearlies. A true sovereign among golden arowanas."
    },
    {
      code: "ARO-017", name: "Azure Flash", productSlug: "asian-arowana", bloodlineName: "Blue Base Crossback",
      gender: "MALE", size: 36.0, age: 15, price: 75000000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Vibrant azure-blue base that flashes brilliantly as the fish turns. Very aggressive feeder with a strong build."
    },
    {
      code: "ARO-018", name: "Chili Spark", productSlug: "asian-arowana", bloodlineName: "Chili Red",
      gender: "UNKNOWN", size: 25.0, age: 8, price: 42000000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Juvenile Chili Red showing early signs of intense coloration. Perfect body shape and long, elegant barbels."
    },
    {
      code: "ARO-019", name: "Crimson Goliath", productSlug: "asian-arowana", bloodlineName: "Blood Red",
      gender: "MALE", size: 70.0, age: 60, price: 140000000, stock: 1, status: "AVAILABLE", featured: true,
      description: "A colossal Blood Red Arowana. Its sheer size and dark, intimidating red color make it a magnificent showpiece."
    },
    {
      code: "ARO-020", name: "Brass Knight", productSlug: "asian-arowana", bloodlineName: "Highback Golden",
      gender: "FEMALE", size: 50.0, age: 34, price: 55000000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Solid, brassy golden coloration with excellent scale definition. A hardy and impressive specimen."
    },

    // --- DISCUS (15 items) ---
    {
      code: "DIS-001", name: "Ocean Jewel", productSlug: "discus", bloodlineName: "Royal Blue",
      gender: "MALE", size: 16.0, age: 12, price: 4500000, stock: 1, status: "AVAILABLE", featured: true,
      description: "Majestic Royal Blue Discus displaying a solid, rich blue base with striking red horizontal striations. Perfect round shape and bold temperament."
    },
    {
      code: "DIS-002", name: "Blood Diamond", productSlug: "discus", bloodlineName: "Pigeon Blood",
      gender: "FEMALE", size: 14.5, age: 10, price: 3800000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Vibrant orange-red body with contrasting black peppering. Excellent finnage and very active in the water column."
    },
    {
      code: "DIS-003", name: "Jungle Leopard", productSlug: "discus", bloodlineName: "Leopard Snakeskin",
      gender: "MALE", size: 18.0, age: 16, price: 6500000, stock: 1, status: "RESERVED", featured: true,
      description: "Intricate, fine-spotted patterns resembling a leopard, overlaid with distinct snakeskin facial striations. A premium collector's piece."
    },
    {
      code: "DIS-004", name: "Sunset Melon", productSlug: "discus", bloodlineName: "Red Melon",
      gender: "UNKNOWN", size: 12.0, age: 8, price: 2500000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Intensely solid, clean red-orange body devoid of striations. Glows like a setting sun under aquarium lighting."
    },
    {
      code: "DIS-005", name: "Sapphire Star", productSlug: "discus", bloodlineName: "Blue Diamond",
      gender: "FEMALE", size: 15.0, age: 11, price: 5000000, stock: 1, status: "AVAILABLE", featured: true,
      description: "Completely solid, iridescent sky-blue coloration with bright, piercing red eyes. Flawless round conformation."
    },
    {
      code: "DIS-006", name: "Cobalt King", productSlug: "discus", bloodlineName: "Royal Blue",
      gender: "MALE", size: 19.0, age: 18, price: 7200000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Large, dominant male with deep cobalt blue hues and perfectly aligned red striations. Excellent breeder potential."
    },
    {
      code: "DIS-007", name: "Crimson Pigeon", productSlug: "discus", bloodlineName: "Pigeon Blood",
      gender: "FEMALE", size: 13.5, age: 9, price: 3200000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Bright crimson-orange base with minimal peppering. Displays a beautiful, clean face and strong appetite."
    },
    {
      code: "DIS-008", name: "Spotted Panther", productSlug: "discus", bloodlineName: "Leopard Snakeskin",
      gender: "UNKNOWN", size: 10.0, age: 6, price: 1800000, stock: 1, status: "SOLD", featured: false,
      description: "Juvenile displaying excellent spotting potential. Healthy, active, and rapidly developing its adult pattern."
    },
    {
      code: "DIS-009", name: "Ruby Core", productSlug: "discus", bloodlineName: "Red Melon",
      gender: "MALE", size: 17.5, age: 15, price: 5800000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Deep ruby-red solid coloration. Broad body profile and tall dorsal fin make it incredibly imposing."
    },
    {
      code: "DIS-010", name: "Azure Dream", productSlug: "discus", bloodlineName: "Blue Diamond",
      gender: "FEMALE", size: 16.5, age: 14, price: 5500000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Stunning solid blue with zero striations. A peaceful and elegant addition to any premium planted discus tank."
    },
    {
      code: "DIS-011", name: "Royal Crest", productSlug: "discus", bloodlineName: "Royal Blue",
      gender: "UNKNOWN", size: 11.0, age: 7, price: 2200000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Developing young Royal Blue. Striations are beginning to show beautifully across the dorsal and anal fins."
    },
    {
      code: "DIS-012", name: "Orange Flame", productSlug: "discus", bloodlineName: "Pigeon Blood",
      gender: "MALE", size: 15.5, age: 12, price: 4200000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Intense orange-red flame-like pattern radiating from the center. Strong, robust body and very interactive."
    },
    {
      code: "DIS-013", name: "Snake Charmer", productSlug: "discus", bloodlineName: "Leopard Snakeskin",
      gender: "FEMALE", size: 18.5, age: 17, price: 6800000, stock: 1, status: "AVAILABLE", featured: true,
      description: "Exceptional snakeskin pattern extending fully into the fins. A true show-quality specimen."
    },
    {
      code: "DIS-014", name: "Cherry Bomb", productSlug: "discus", bloodlineName: "Red Melon",
      gender: "UNKNOWN", size: 13.0, age: 9, price: 3500000, stock: 1, status: "RESERVED", featured: false,
      description: "Bright cherry-red coloration. Very round, high-bodied shape typical of top-tier genetics."
    },
    {
      code: "DIS-015", name: "Glacier Blue", productSlug: "discus", bloodlineName: "Blue Diamond",
      gender: "MALE", size: 20.0, age: 24, price: 8500000, stock: 1, status: "AVAILABLE", featured: true,
      description: "Massive Jumbo Blue Diamond. Its sheer size and icy blue coloration make it a breathtaking centerpiece."
    },

    // --- BETTA (15 items) ---
    {
      code: "BET-001", name: "Crimson Sail", productSlug: "betta", bloodlineName: "Halfmoon",
      gender: "MALE", size: 6.5, age: 5, price: 850000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Spectacular Halfmoon Betta with a perfect 180-degree caudal fin spread. Deep crimson red coloration with a metallic sheen."
    },
    {
      code: "BET-002", name: "Steel Gladiator", productSlug: "betta", bloodlineName: "Plakat",
      gender: "MALE", size: 5.5, age: 4, price: 600000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Robust, aggressive posture typical of premium Plakat bloodlines. Features a striking steel-blue metallic body."
    },
    {
      code: "BET-003", name: "Painted Canvas", productSlug: "betta", bloodlineName: "Koi Betta",
      gender: "FEMALE", size: 4.5, age: 4, price: 450000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Stunning marble genetics displaying randomized patches of red, black, and cellophane. Excellent breeding potential."
    },
    {
      code: "BET-004", name: "Neon Clown", productSlug: "betta", bloodlineName: "Nemo",
      gender: "MALE", size: 6.0, age: 5, price: 1200000, stock: 1, status: "SOLD", featured: true,
      description: "Vibrant Nemo Betta dominated by bright orange, yellow, and red. A highly active and visually arresting specimen."
    },
    {
      code: "BET-005", name: "Galactic Night", productSlug: "betta", bloodlineName: "Avatar",
      gender: "MALE", size: 6.2, age: 6, price: 2500000, stock: 1, status: "AVAILABLE", featured: true,
      description: "Highly coveted Avatar bloodline featuring a dark body scattered with intensely iridescent metallic blue and green starry scales."
    },
    {
      code: "BET-006", name: "Sapphire Moon", productSlug: "betta", bloodlineName: "Halfmoon",
      gender: "MALE", size: 7.0, age: 6, price: 950000, stock: 1, status: "RESERVED", featured: false,
      description: "Elegant sapphire-blue Halfmoon with massive, flowing fins. Creates a mesmerizing display when flaring."
    },
    {
      code: "BET-007", name: "Copper Dragon", productSlug: "betta", bloodlineName: "Plakat",
      gender: "MALE", size: 5.8, age: 5, price: 750000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Thick, dragon-scale armor with a brilliant copper reflection. Very aggressive and healthy."
    },
    {
      code: "BET-008", name: "Calico Queen", productSlug: "betta", bloodlineName: "Koi Betta",
      gender: "FEMALE", size: 5.0, age: 4, price: 500000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Beautifully balanced calico patterning. Strong genetics, perfect for a high-end sorority tank or breeding."
    },
    {
      code: "BET-009", name: "Candy Crush", productSlug: "betta", bloodlineName: "Nemo",
      gender: "MALE", size: 6.1, age: 5, price: 1500000, stock: 1, status: "AVAILABLE", featured: true,
      description: "Candy Nemo variant with an explosion of neon colors. Flawless fin edges and incredibly active behavior."
    },
    {
      code: "BET-010", name: "Dark Nebula", productSlug: "betta", bloodlineName: "Avatar",
      gender: "FEMALE", size: 5.5, age: 5, price: 1800000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Rare female Avatar with exceptional starry iridescence. A prized find for serious Betta breeders."
    },
    {
      code: "BET-011", name: "Rose Petal", productSlug: "betta", bloodlineName: "Halfmoon",
      gender: "MALE", size: 6.8, age: 6, price: 880000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Rosetail Halfmoon with excessive branching in the fins, creating a ruffled, rose-like appearance."
    },
    {
      code: "BET-012", name: "Mustard Gas", productSlug: "betta", bloodlineName: "Plakat",
      gender: "MALE", size: 5.7, age: 4, price: 650000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Classic blue body with contrasting yellow/orange fins bordered in black. Striking color combination."
    },
    {
      code: "BET-013", name: "Tiger Marble", productSlug: "betta", bloodlineName: "Koi Betta",
      gender: "MALE", size: 6.3, age: 5, price: 1100000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Intense tiger-like striping within the koi marble pattern. Very unique and visually striking."
    },
    {
      code: "BET-014", name: "Solar Flare", productSlug: "betta", bloodlineName: "Nemo",
      gender: "FEMALE", size: 4.8, age: 4, price: 800000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Bright yellow and orange Nemo female. Excellent form and highly energetic."
    },
    {
      code: "BET-015", name: "Cosmic Ray", productSlug: "betta", bloodlineName: "Avatar",
      gender: "MALE", size: 6.5, age: 6, price: 2800000, stock: 1, status: "AVAILABLE", featured: true,
      description: "Top-tier Avatar with dense, bright green metallic scaling over a pitch-black body. A true showpiece."
    },

    // --- FLOWERHORN (10 items) ---
    {
      code: "FLO-001", name: "Emerald Titan", productSlug: "flowerhorn", bloodlineName: "Kamfa",
      gender: "MALE", size: 28.0, age: 14, price: 12500000, stock: 1, status: "AVAILABLE", featured: true,
      description: "Premium Kamfa featuring wrapped fins, a massive water kok (nuchal hump), inset eyes, and intense red coloration. A breathtaking exhibition specimen."
    },
    {
      code: "FLO-002", name: "Pearl Emperor", productSlug: "flowerhorn", bloodlineName: "Zhen Zhu",
      gender: "MALE", size: 25.0, age: 12, price: 8500000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Classic Pearl Flowerhorn with a large rounded head and prominent, glowing pearly spots covering its entire body."
    },
    {
      code: "FLO-003", name: "Golden Monkey King", productSlug: "flowerhorn", bloodlineName: "Golden Base",
      gender: "MALE", size: 22.0, age: 10, price: 15000000, stock: 1, status: "RESERVED", featured: true,
      description: "Fully faded Golden Base Flowerhorn revealing an intense, solid yellow-orange body. Flawless conformation and highly aggressive."
    },
    {
      code: "FLO-004", name: "Ice Dragon", productSlug: "flowerhorn", bloodlineName: "Thai Silk",
      gender: "MALE", size: 24.0, age: 11, price: 9500000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Completely pearled Thai Silk displaying a uniform, metallic ice-blue sheen. A mesmerizing, luminous centerpiece."
    },
    {
      code: "FLO-005", name: "Ruby Kamfa", productSlug: "flowerhorn", bloodlineName: "Kamfa",
      gender: "FEMALE", size: 20.0, age: 9, price: 4500000, stock: 1, status: "SOLD", featured: false,
      description: "High-quality female Kamfa. Excellent red coloration and thick finnage, perfect for a premium breeding project."
    },
    {
      code: "FLO-006", name: "Dragon Pearl", productSlug: "flowerhorn", bloodlineName: "Zhen Zhu",
      gender: "MALE", size: 30.0, age: 16, price: 11000000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Jumbo Zhen Zhu with an enormous hard kok. The pearling is dense and the flowerline (markings) is continuous and bold."
    },
    {
      code: "FLO-007", name: "Sunset Base", productSlug: "flowerhorn", bloodlineName: "Golden Base",
      gender: "UNKNOWN", size: 15.0, age: 6, price: 3500000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Juvenile currently undergoing the fading process. Shows tremendous potential to develop into a stunning solid red/orange adult."
    },
    {
      code: "FLO-008", name: "Platinum Silk", productSlug: "flowerhorn", bloodlineName: "Thai Silk",
      gender: "FEMALE", size: 18.0, age: 8, price: 5500000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Female Thai Silk with a bright platinum sheen. Very active and possesses excellent genetics for pearling."
    },
    {
      code: "FLO-009", name: "King Kamfa", productSlug: "flowerhorn", bloodlineName: "Kamfa",
      gender: "MALE", size: 35.0, age: 24, price: 45000000, stock: 1, status: "AVAILABLE", featured: true,
      description: "A legendary King Kamfa with a phenomenal water head and striking two-tone body coloration. A true monster fish for the elite collector."
    },
    {
      code: "FLO-010", name: "Starry Night", productSlug: "flowerhorn", bloodlineName: "Zhen Zhu",
      gender: "MALE", size: 26.0, age: 13, price: 7800000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Darker base coloration that makes the brilliant white pearls stand out like stars. Very interactive and full of personality."
    },

    // --- RANCHU / GOLDFISH (10 items) ---
    {
      code: "RAN-001", name: "Royal Snow White", productSlug: "ranchu", bloodlineName: "Snow White",
      gender: "UNKNOWN", size: 12.0, age: 8, price: 3500000, stock: 1, status: "AVAILABLE", featured: true,
      description: "A beautifully refined Ranchu exhibiting a pure, unblemished matte white body. Features an elegantly curved, smooth back and excellent headgrowth."
    },
    {
      code: "RAN-002", name: "Sakura Blossom", productSlug: "ranchu", bloodlineName: "Sakura",
      gender: "FEMALE", size: 14.0, age: 10, price: 4200000, stock: 1, status: "AVAILABLE", featured: true,
      description: "Premium Sakura Ranchu defined by a nacreous scale type. Displays an intricate, mesmerizing mix of soft red and translucent white."
    },
    {
      code: "RAN-003", name: "Lion's Roar", productSlug: "ranchu", bloodlineName: "Lionchu",
      gender: "MALE", size: 16.0, age: 12, price: 5000000, stock: 1, status: "RESERVED", featured: false,
      description: "Massive hybrid Lionchu combining the deep, curved back of a Ranchu with the incredibly impressive, dense headgrowth of a Lionhead."
    },
    {
      code: "RAN-004", name: "Ivory Cloud", productSlug: "ranchu", bloodlineName: "Snow White",
      gender: "FEMALE", size: 13.5, age: 9, price: 3800000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Flawless white coloration with very smooth swimming mechanics. The back curve is textbook perfect."
    },
    {
      code: "RAN-005", name: "Cherry Blossom", productSlug: "ranchu", bloodlineName: "Sakura",
      gender: "MALE", size: 15.0, age: 11, price: 4600000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Distinct cherry-red patches over a pearlescent white base. Very strong, thick peduncle providing powerful swimming."
    },
    {
      code: "RAN-006", name: "Golden Mane", productSlug: "ranchu", bloodlineName: "Lionchu",
      gender: "UNKNOWN", size: 11.0, age: 6, price: 2800000, stock: 1, status: "SOLD", featured: false,
      description: "Young Lionchu showing exceptional early headgrowth (wen) development. Bright orange-gold coloration."
    },
    {
      code: "RAN-007", name: "Alabaster Prince", productSlug: "ranchu", bloodlineName: "Snow White",
      gender: "MALE", size: 17.0, age: 14, price: 5500000, stock: 1, status: "AVAILABLE", featured: true,
      description: "Jumbo Snow White Ranchu. A truly magnificent specimen with a massive frame and pristine, spotless white scales."
    },
    {
      code: "RAN-008", name: "Calico Dream", productSlug: "ranchu", bloodlineName: "Sakura",
      gender: "FEMALE", size: 12.5, age: 8, price: 3900000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Exquisite calico-like patterns with a dominance of sakura tones. Highly active and responsive to feeding."
    },
    {
      code: "RAN-009", name: "Majestic Brow", productSlug: "ranchu", bloodlineName: "Lionchu",
      gender: "MALE", size: 18.0, age: 16, price: 6200000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Incredible wen development that almost entirely covers the face, typical of high-end Lionchu genetics. Deep, rich orange hue."
    },
    {
      code: "RAN-010", name: "Pearl Drop", productSlug: "ranchu", bloodlineName: "Snow White",
      gender: "UNKNOWN", size: 9.0, age: 5, price: 2000000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Cute, round juvenile with perfect white coloration. Shows great potential for top-view keeping."
    },

    // --- FRESHWATER STINGRAY (10 items) ---
    {
      code: "RAY-001", name: "Abyssal Eclipse", productSlug: "freshwater-stingray", bloodlineName: null,
      gender: "FEMALE", size: 45.0, age: 24, price: 45000000, stock: 1, status: "AVAILABLE", featured: true,
      description: "A breathtaking Black Diamond stingray. Features an incredibly dark, velvety black disc densely covered with brilliant white spots."
    },
    {
      code: "RAY-002", name: "Desert Storm", productSlug: "freshwater-stingray", bloodlineName: null,
      gender: "MALE", size: 38.0, age: 18, price: 15000000, stock: 1, status: "AVAILABLE", featured: false,
      description: "High-quality Motoro ray with a perfectly circular disc. The orange ocelli (eyespots) are sharply defined with thick black rings."
    },
    {
      code: "RAY-003", name: "Galaxy Disc", productSlug: "freshwater-stingray", bloodlineName: null,
      gender: "FEMALE", size: 55.0, age: 36, price: 75000000, stock: 1, status: "AVAILABLE", featured: true,
      description: "Massive Thousand Island / Black Diamond hybrid. The disc is covered in hundreds of varying-sized white spots, resembling a starry galaxy."
    },
    {
      code: "RAY-004", name: "Onyx Crown", productSlug: "freshwater-stingray", bloodlineName: null,
      gender: "MALE", size: 35.0, age: 16, price: 38000000, stock: 1, status: "RESERVED", featured: false,
      description: "Pure Black Diamond male with distinct 'eclipse' spots (spots within spots). Excellent genetics for a breeding program."
    },
    {
      code: "RAY-005", name: "Sunburst Motoro", productSlug: "freshwater-stingray", bloodlineName: null,
      gender: "FEMALE", size: 42.0, age: 22, price: 18000000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Exceptional Motoro with unusually bright, sunburst-orange spots. Very active and constantly exploring the tank bottom."
    },
    {
      code: "RAY-006", name: "Midnight Pearl", productSlug: "freshwater-stingray", bloodlineName: null,
      gender: "UNKNOWN", size: 20.0, age: 8, price: 25000000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Juvenile Black Diamond showing incredible early spotting. Eating voraciously and growing rapidly."
    },
    {
      code: "RAY-007", name: "Golden Eye Motoro", productSlug: "freshwater-stingray", bloodlineName: null,
      gender: "MALE", size: 30.0, age: 14, price: 12000000, stock: 1, status: "SOLD", featured: false,
      description: "A beautiful Motoro variant with distinct golden-hued rings around its spots. Perfect disc shape and healthy appetite."
    },
    {
      code: "RAY-008", name: "Phantom Ray", productSlug: "freshwater-stingray", bloodlineName: null,
      gender: "FEMALE", size: 60.0, age: 48, price: 120000000, stock: 1, status: "AVAILABLE", featured: true,
      description: "A gigantic, fully mature Black Diamond female. A true monster fish centerpiece for massive luxury aquariums."
    },
    {
      code: "RAY-009", name: "Marble Prince", productSlug: "freshwater-stingray", bloodlineName: null,
      gender: "MALE", size: 40.0, age: 20, price: 28000000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Marble Motoro hybrid displaying an intricate, maze-like pattern across its disc. Highly unique and striking."
    },
    {
      code: "RAY-010", name: "Stardust", productSlug: "freshwater-stingray", bloodlineName: null,
      gender: "FEMALE", size: 25.0, age: 10, price: 32000000, stock: 1, status: "AVAILABLE", featured: false,
      description: "Young Black Diamond covered in fine 'stardust' spotting along the edges of the disc. Very high quality."
    }
  ];

  let successCount = 0;
  for (const fish of fishesData) {
    const productId = getProductId(fish.productSlug);
    const bloodlineId = fish.bloodlineName ? getBloodlineId(fish.bloodlineName) : undefined;

    if (!productId) {
      console.warn(`Product slug ${fish.productSlug} not found. Skipping ${fish.code}.`);
      continue;
    }

    const existing = await prisma.fish.findUnique({ where: { code: fish.code } });
    if (!existing) {
      await prisma.fish.create({
        data: {
          code: fish.code,
          name: fish.name,
          productId: productId,
          
          gender: fish.gender as FishGender,
          size: fish.size,
          age: fish.age,
          price: fish.price,
          stock: fish.stock,
          status: fish.status as FishStatus,
          featured: fish.featured,
          description: fish.description,
        }
      });
      successCount++;
    }
  }

  console.log(`Successfully seeded ${successCount} new premium fish records.`);
}

seedFishes()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
