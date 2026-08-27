import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import * as bcrypt from "bcryptjs";

const connectionString = process.env.DATABASE_URL!.replace("mysql://", "mariadb://");
const adapter = new PrismaMariaDb(connectionString);

const prisma = new PrismaClient({ adapter });

async function main() {
  const hashedPassword = await bcrypt.hash("password", 10);

  const admin = await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {
      password: hashedPassword,
      role: "ADMIN",
    },
    create: {
      email: "admin@example.com",
      name: "Admin User",
      password: hashedPassword,
      role: "ADMIN",
    },
  });

  const customer = await prisma.user.upsert({
    where: { email: "customer@example.com" },
    update: {
      password: hashedPassword,
      role: "CUSTOMER",
    },
    create: {
      email: "customer@example.com",
      name: "Customer User",
      password: hashedPassword,
      role: "CUSTOMER",
    },
  });

  // Clean up existing data (except users) to avoid duplicates
  await prisma.fishImage.deleteMany();
  await prisma.fish.deleteMany();
  await prisma.product.deleteMany();
  await prisma.bloodline.deleteMany();
  await prisma.breeder.deleteMany();

  // Seed Breeders
  const breeder1 = await prisma.breeder.create({
    data: {
      name: "PT. Dinamika Kapuas",
      country: "Indonesia",
      description: "One of the most prestigious Arowana breeders in Indonesia.",
    }
  });

  const breeder2 = await prisma.breeder.create({
    data: {
      name: "Sakai Fish Farm",
      country: "Japan",
      description: "World famous Koi breeder with multiple Grand Champion titles.",
    }
  });

  // Seed Bloodlines
  const bloodline1 = await prisma.bloodline.create({
    data: {
      name: "F2 Super Red",
      country: "Indonesia",
      description: "High quality second generation Super Red lineage.",
    }
  });

  const bloodline2 = await prisma.bloodline.create({
    data: {
      name: "Matsunosuke",
      country: "Japan",
      description: "Famous for their large body size and pure white skin.",
    }
  });

  // Seed Products
  const product1 = await prisma.product.upsert({
    where: { slug: "super-red-arowana" },
    update: {},
    create: {
      name: "Super Red Arowana",
      slug: "super-red-arowana",
      description: "The Asian arowana comprises several phenotypic varieties of freshwater fish distributed geographically across Southeast Asia.",
      scientificName: "Scleropages formosus",
      origin: "Kapuas River, West Kalimantan",
      featured: true,
      published: true,
      breederId: breeder1.id,
    }
  });

  const product2 = await prisma.product.upsert({
    where: { slug: "kohaku-koi" },
    update: {},
    create: {
      name: "Kohaku Koi",
      slug: "kohaku-koi",
      description: "The Kohaku is the most popular variety of koi, with a white body and red markings.",
      scientificName: "Cyprinus rubrofuscus",
      origin: "Japan",
      featured: true,
      published: true,
      breederId: breeder2.id,
    }
  });

  const product3 = await prisma.product.upsert({
    where: { slug: "golden-crossback-arowana" },
    update: {},
    create: {
      name: "Golden Crossback Arowana",
      slug: "golden-crossback-arowana",
      description: "A highly sought after golden variant that develops color across its back.",
      scientificName: "Scleropages formosus",
      origin: "Bukit Merah, Malaysia",
      featured: false,
      published: true,
      breederId: breeder1.id,
    }
  });

  // Seed Fishes
  const fish1 = await prisma.fish.upsert({
    where: { code: "ARW-SR-001" },
    update: {},
    create: {
      code: "ARW-SR-001",
      name: "Chili Red Champion",
      productId: product1.id,
      gender: "UNKNOWN",
      size: 25.5,
      age: 12,
      price: 15000000,
      stock: 1,
      status: "AVAILABLE",
      featured: true,
      description: "Outstanding chili red color potential with broad body shape.",
      images: {
        create: [
          { url: "https://images.unsplash.com/photo-1524704654690-b56c05c78a00?q=80&w=2938&auto=format&fit=crop", featured: true },
        ]
      }
    }
  });

  const fish2 = await prisma.fish.upsert({
    where: { code: "KOI-KH-001" },
    update: {},
    create: {
      code: "KOI-KH-001",
      name: "Sakai Kohaku Yonsai",
      productId: product2.id,
      gender: "FEMALE",
      size: 65.0,
      age: 48,
      price: 25000000,
      stock: 1,
      status: "AVAILABLE",
      featured: true,
      description: "Beautiful stepping pattern (Sandan) with pristine white skin and thick beni.",
      images: {
        create: [
          { url: "https://images.unsplash.com/photo-1583313262446-f0c862bc3455?q=80&w=2940&auto=format&fit=crop", featured: true },
        ]
      }
    }
  });

  const fish3 = await prisma.fish.upsert({
    where: { code: "ARW-GB-002" },
    update: {},
    create: {
      code: "ARW-GB-002",
      name: "Blue Base Crossback",
      productId: product3.id,
      gender: "MALE",
      size: 20.0,
      age: 8,
      price: 8500000,
      stock: 2,
      status: "AVAILABLE",
      featured: false,
      description: "Strong blue base core with golden rings showing at early age.",
      images: {
        create: [
          { url: "https://images.unsplash.com/photo-1524704654690-b56c05c78a00?q=80&w=2938&auto=format&fit=crop", featured: true },
        ]
      }
    }
  });

  const breedersData = [
    { name: "Dainichi Koi Farm", country: "Japan", website: "https://dainichikoi.com", description: "World-renowned Nishikigoi breeder famous for Gosanke bloodlines." },
    { name: "Sakai Fish Farm", country: "Japan", website: "https://sakaikoi.co.jp", description: "Premium koi breeder producing Grand Champion quality koi." },
    { name: "Momotaro Koi Farm", country: "Japan", website: "https://momotaro-koi.com", description: "Internationally respected breeder specializing in jumbo koi." },
    { name: "Omosako Koi Farm", country: "Japan", website: "https://omosako.com", description: "Leading Shiro Utsuri breeder with exceptional genetics." },
    { name: "Marusei Koi Farm", country: "Japan", website: "https://maruseikoi.com", description: "Traditional Japanese breeder focusing on high-quality koi." },
    { name: "Isa Koi Farm", country: "Japan", website: "https://isakoi.com", description: "Famous breeder producing Kohaku and Sanke varieties." },
    { name: "Hoshikin Koi Farm", country: "Japan", website: "https://hoshikin.com", description: "Specialist in Kohaku bloodlines with global reputation." },
    { name: "Marudo Koi Farm", country: "Japan", website: "https://marudokoi.com", description: "Produces premium jumbo koi for collectors worldwide." },
    { name: "Shinoda Koi Farm", country: "Japan", website: "https://shinodakoi.com", description: "Known for beautiful Showa and Utsuri varieties." },
    { name: "Torazo Koi Farm", country: "Japan", website: "https://torazo.com", description: "High-end breeder recognized for exceptional Showa." },
    { name: "Qian Hu Fish Farm", country: "Singapore", website: "https://qianhu.com", description: "One of Asia's largest ornamental fish exporters." },
    { name: "Panda Aquatic", country: "Singapore", website: "https://pandaaquatic.com", description: "Premium ornamental fish breeder and distributor." },
    { name: "Rainbow Aquatics", country: "Malaysia", website: "https://rainbowaquatic.com", description: "Specialist in Asian Arowana breeding and exports." },
    { name: "Xian Leng Aquatic", country: "Malaysia", website: "https://xianleng.com", description: "Renowned Asian Arowana breeder with premium bloodlines." },
    { name: "DreamFish Farm", country: "Indonesia", website: "https://dreamfish.id", description: "Indonesian breeder specializing in koi and ornamental fish." },
    { name: "Kalimantan Dragon Fish", country: "Indonesia", website: "https://kalimantandragonfish.com", description: "Premium Super Red Arowana breeding facility." },
    { name: "Borneo Arowana Farm", country: "Indonesia", website: "https://borneoarowana.com", description: "Breeder focusing on Indonesian Super Red Arowana." },
    { name: "Sumatra Dragon Fish", country: "Indonesia", website: "https://sumatradragonfish.com", description: "Produces premium-grade Asian Arowana for export." },
    { name: "PT Indo Arowana Aquaculture", country: "Indonesia", website: "https://indoarowana.com", description: "Certified Asian Arowana breeding center." },
    { name: "Golden Head Arowana Farm", country: "Malaysia", website: "https://goldenheadfish.com", description: "Famous for Crossback Golden Arowana." },
    { name: "Dragon Fish Industry", country: "Malaysia", website: "https://dragonfishindustry.com", description: "International breeder of premium Asian Arowana." },
    { name: "Discus House Thailand", country: "Thailand", website: "https://discushouse.com", description: "Specialist in premium discus breeding." },
    { name: "Thai Discus Farm", country: "Thailand", website: "https://thaidiscus.com", description: "Produces championship-quality discus fish." },
    { name: "Chens Discus", country: "Taiwan", website: "https://chensdiscus.com", description: "International discus breeder with modern bloodlines." },
    { name: "Siam Betta Farm", country: "Thailand", website: "https://siambetta.com", description: "Premium Halfmoon and Plakat Betta breeder." },
    { name: "Thailand Betta Kingdom", country: "Thailand", website: "https://bettakingdom.com", description: "High-quality ornamental Betta breeding facility." },
    { name: "AquaBetta Indonesia", country: "Indonesia", website: "https://aquabetta.id", description: "Breeder specializing in fancy Betta fish." },
    { name: "Ranchu Kingdom", country: "Japan", website: "https://ranchukingdom.jp", description: "Traditional Japanese Ranchu breeder." },
    { name: "Sakura Goldfish Farm", country: "Japan", website: "https://sakuragoldfish.jp", description: "Premium goldfish and Ranchu breeding farm." },
    { name: "Elite Goldfish Farm", country: "China", website: "https://elitegoldfish.com", description: "Produces premium Ranchu, Oranda and Ryukin." },
    { name: "Imperial Stingray Farm", country: "Thailand", website: "https://imperialstingray.com", description: "Freshwater stingray breeder specializing in hybrid rays." },
    { name: "Black Diamond Rays", country: "Malaysia", website: "https://blackdiamondrays.com", description: "Premium freshwater stingray breeding center." },
    { name: "Royal Pleco Farm", country: "Brazil", website: "https://royalpleco.com", description: "Specialist breeder of rare L-number plecos." },
    { name: "Amazon Pleco House", country: "Brazil", website: "https://amazonpleco.com", description: "Breeding ornamental plecos and catfish." },
    { name: "African Cichlid World", country: "South Africa", website: "https://africancichlidworld.com", description: "Breeder of Malawi and Tanganyika cichlids." },
    { name: "Malawi Cichlid Farm", country: "Malawi", website: "https://malawicichlids.com", description: "Specialist in Lake Malawi ornamental cichlids." },
    { name: "Flowerhorn Empire", country: "Thailand", website: "https://flowerhornempire.com", description: "Premium Flowerhorn breeding and genetics." },
    { name: "Red Dragon Flowerhorn", country: "Malaysia", website: "https://reddragonfh.com", description: "Produces exhibition-quality Flowerhorn fish." },
    { name: "Ocean Gems Marine Farm", country: "Australia", website: "https://oceangemsmarine.com", description: "Marine ornamental fish breeding facility." },
    { name: "Coral Reef Aquatics", country: "Indonesia", website: "https://coralreefaquatics.id", description: "Breeds captive-bred clownfish and marine ornamentals." }
  ];

  for (const breeder of breedersData) {
    const existing = await prisma.breeder.findFirst({
      where: { name: breeder.name }
    });

    if (!existing) {
      await prisma.breeder.create({
        data: {
          name: breeder.name,
          country: breeder.country,
          website: breeder.website,
          description: breeder.description,
          logo: null,
        }
      });
    }
  }

  const bloodlinesData = [
    { "name": "Dainichi", "country": "Japan", "description": "Famed for immense growth potential and outstanding body conformation, Dainichi genetics are the gold standard for Grand Champion Koi." },
    { "name": "Sakai", "country": "Japan", "description": "Internationally renowned for producing Kohaku and Sanke with exceptionally thick, glossy beni and pristine shiroji." },
    { "name": "Momotaro", "country": "Japan", "description": "Specializing in jumbo koi, this lineage boasts powerful frames and dynamic patterns that remain stable even at massive sizes." },
    { "name": "Omosako", "country": "Japan", "description": "The undisputed leading Shiro Utsuri bloodline globally, known for striking sumi that develops deep, lacquer-like contrast over time." },
    { "name": "Isa", "country": "Japan", "description": "A legendary Showa bloodline characterized by dynamic, wrapping sumi and bold patterns across a strong, imposing body." },
    { "name": "Hoshikin", "country": "Japan", "description": "Highly respected Kohaku lineage celebrated for its traditional, elegant patterns and incredibly vibrant, high-quality red pigmentation." },
    { "name": "Marudo", "country": "Japan", "description": "Renowned for breeding massive, voluminous koi. Their genetics emphasize structural width and impressive long-term pattern development." },
    { "name": "Marusei", "country": "Japan", "description": "A versatile and robust lineage producing excellent Gosanke as well as high-quality Hikarimono with impressive scale reticulation." },
    { "name": "Shinoda", "country": "Japan", "description": "Famous for Doitsu varieties, their genetics produce impeccable scaleless koi with sharply defined, high-contrast patterns." },
    { "name": "Torazo", "country": "Japan", "description": "One of the oldest and most respected bloodlines, producing Kohaku with extremely thick skin and classic, elegant stepping patterns." },
    { "name": "Sensuke", "country": "Japan", "description": "A highly coveted classic bloodline known for producing koi with soft, refined beni and beautifully clean white skin." },
    { "name": "Matsunosuke", "country": "Japan", "description": "World-famous for enormous growth capabilities and signature fukurin, giving the koi a distinct, glowing metallic sheen." },
    { "name": "Super Red", "country": "Indonesia", "description": "The quintessential premium Arowana lineage from Kalimantan, exhibiting intense red scales, full cheeks, and broad body structure." },
    { "name": "Chili Red", "country": "Indonesia", "description": "A highly prized Arowana bloodline displaying a distinct, bright crimson-red core with diamond-shaped scales and a prominent spoon head." },
    { "name": "Blood Red", "country": "Indonesia", "description": "Known for deep, rich mahogany-red coloration that develops intensely as the fish matures, alongside robust and thick body proportions." },
    { "name": "Crossback Golden", "country": "Malaysia", "description": "A prestigious Arowana lineage where the brilliant gold coloration crosses fully over the sixth scale level on the back." },
    { "name": "Blue Base Crossback", "country": "Malaysia", "description": "Highly sought-after genetics featuring a stunning deep blue or purple core surrounded by brilliant, high-karat gold scale rims." },
    { "name": "Highback Golden", "country": "Indonesia", "description": "A robust lineage where striking golden scales rise beautifully up to the fifth level, showcasing excellent shine and vitality." },
    { "name": "Platinum", "country": "Singapore", "description": "An incredibly rare genetic mutation producing snow-white Arowanas with a flawless, metallic platinum sheen across the entire body." },
    { "name": "Pigeon Blood", "country": "Thailand", "description": "A foundational Discus bloodline recognized for bright orange-red bodies with contrasting black peppering and brilliant blue striations." },
    { "name": "Leopard Snakeskin", "country": "Malaysia", "description": "Prized Discus genetics featuring intricate, fine-spotted patterns resembling a leopard, overlaid with distinct snakeskin facial striations." },
    { "name": "Royal Blue", "country": "Germany", "description": "A classic and majestic Discus lineage displaying a solid, rich blue base with striking red horizontal striations." },
    { "name": "Red Melon", "country": "Taiwan", "description": "A selectively bred Discus line known for an intensely solid, clean red-orange body devoid of striations or facial patterns." },
    { "name": "Blue Diamond", "country": "Malaysia", "description": "A highly stable bloodline producing Discus with a completely solid, iridescent sky-blue coloration and bright red eyes." },
    { "name": "Halfmoon", "country": "Thailand", "description": "A renowned Betta lineage bred specifically for a perfect 180-degree caudal fin spread, creating a spectacular D-shaped tail." },
    { "name": "Plakat", "country": "Thailand", "description": "A traditional short-finned Betta bloodline originating from wild fighters, now bred for incredible colors and robust, aggressive posture." },
    { "name": "Koi Betta", "country": "Indonesia", "description": "A modern marble genetic line displaying stunning, randomized patches of red, black, yellow, and cellophane, resembling a Japanese Koi." },
    { "name": "Nemo", "country": "Indonesia", "description": "A vibrant Betta lineage dominated by bright orange, yellow, and red marbled genetics, highly popular among modern collectors." },
    { "name": "Avatar", "country": "Thailand", "description": "A highly coveted dark-bodied Betta bloodline characterized by scattered, highly iridescent metallic blue or green starry scales." },
    { "name": "Kamfa", "country": "Thailand", "description": "A premium Flowerhorn lineage featuring wrapped fins, a strong nuchal hump, inset eyes, and intense red coloration." },
    { "name": "Zhen Zhu", "country": "Malaysia", "description": "The classic Pearl Flowerhorn bloodline, recognized by a large rounded head, protruding eyes, and prominent pearly spots." },
    { "name": "Golden Base", "country": "Thailand", "description": "A specialized Flowerhorn genetic line that undergoes a fading process to reveal an intense, solid yellow or red-orange body." },
    { "name": "Thai Silk", "country": "Thailand", "description": "A completely pearled Flowerhorn bloodline displaying an incredibly uniform, metallic ice-blue or platinum sheen across its entire body." },
    { "name": "Moscow Blue", "country": "Russia", "description": "A famous Guppy lineage producing completely solid, deep indigo-blue coloration from head to tail with large, flowing fins." },
    { "name": "Galaxy", "country": "Japan", "description": "An intricate Guppy bloodline featuring a complex metallic snakeskin body pattern combined with spectacular, heavily spotted fins." },
    { "name": "Full Platinum", "country": "Taiwan", "description": "A strikingly bright Guppy genetic line displaying a completely solid, luminous white-gold metallic sheen over the entire body." },
    { "name": "Japan Blue", "country": "Japan", "description": "A highly stable Guppy lineage defined by an intense, iridescent neon-blue coloration restricted strictly to the lower peduncle." },
    { "name": "Snow White", "country": "China", "description": "A beautifully refined Ranchu bloodline exhibiting a pure, unblemished matte white body with an elegantly curved, smooth back." },
    { "name": "Sakura", "country": "Japan", "description": "A premium Ranchu lineage defined by a nacreous scale type, displaying an intricate mix of soft red and translucent white." },
    { "name": "Lionchu", "country": "Thailand", "description": "A hybrid Ranchu lineage combining the deep, curved back of a Ranchu with the massive, impressive headgrowth of a Lionhead." }
  ];

  for (const bloodline of bloodlinesData) {
    const existing = await prisma.bloodline.findFirst({
      where: { name: bloodline.name }
    });

    if (!existing) {
      await prisma.bloodline.create({
        data: {
          name: bloodline.name,
          country: bloodline.country,
          description: bloodline.description,
        }
      });
    }
  }

  console.log("Seed successful: Admin, Customer, Breeders, Bloodlines, Products, and Fishes created/updated.");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
