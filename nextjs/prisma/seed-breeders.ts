import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const connectionString = process.env.DATABASE_URL!.replace("mysql://", "mariadb://");
const adapter = new PrismaMariaDb(connectionString);

const prisma = new PrismaClient({ adapter });

const breedersData = [
  { name: "Dainichi Koi Farm", country: "Japan", website: "https://dainichikoi.com", description: "World-renowned Nishikigoi breeder famous for Gosanke bloodlines." },
  { name: "Sakai Fish Farm", country: "Japan", website: "https://sakaikoi.co.jp", description: "Premium koi breeder producing Grand Champion quality koi." },
  { name: "Momotaro Koi Farm", country: "Japan", website: "https://momotaro-koi.com", description: "Internally respected breeder specializing in jumbo koi." },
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

async function main() {
  console.log("Starting to seed Breeders...");

  for (const breeder of breedersData) {
    const existing = await prisma.breeder.findFirst({
      where: { name: breeder.name }
    });

    if (existing) {
      console.log(`Skipping: ${breeder.name} already exists.`);
      continue;
    }

    await prisma.breeder.create({
      data: {
        name: breeder.name,
        country: breeder.country,
        website: breeder.website,
        description: breeder.description,
        logo: null,
      }
    });
    console.log(`Created: ${breeder.name}`);
  }

  console.log("Breeders seeded successfully!");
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
