import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const connectionString = process.env.DATABASE_URL!.replace("mysql://", "mariadb://");
const adapter = new PrismaMariaDb(connectionString);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Starting relations seed...");

  // 1. Create Dummy Breeders
  const breedersData = [
    { name: "Dainichi Koi Farm", country: "Japan", website: "https://dainichikoi.com", description: "World-renowned Nishikigoi breeder famous for Gosanke bloodlines." },
    { name: "Sakai Fish Farm", country: "Japan", website: "https://sakaikoi.co.jp", description: "Premium koi breeder producing Grand Champion quality koi." },
    { name: "Momotaro Koi Farm", country: "Japan", website: "https://momotaro-koi.com", description: "Internationally respected breeder specializing in jumbo koi." },
    { name: "Omosako Koi Farm", country: "Japan", website: "https://omosako.com", description: "Leading Shiro Utsuri breeder with exceptional genetics." },
    { name: "Isa Koi Farm", country: "Japan", website: "https://isakoi.com", description: "Famous breeder producing Kohaku and Sanke varieties." },
    { name: "Shinoda Koi Farm", country: "Japan", website: "https://shinodakoi.com", description: "Known for beautiful Showa and Utsuri varieties." },
    { name: "PT Sumatra Arowana", country: "Indonesia", website: "https://sumatradragonfish.com", description: "Premium Super Red Arowana breeding facility." },
    { name: "Bukit Merah Arowana Farm", country: "Malaysia", website: "https://bukitmerah.com", description: "Famous for Crossback Golden Arowana." },
    { name: "Dragon Fish Industry", country: "Singapore", website: "https://dragonfishindustry.com", description: "International breeder of premium Asian Arowana." },
    { name: "Thailand Discus Center", country: "Thailand", website: "https://thaidiscus.com", description: "Produces championship-quality discus fish." },
    { name: "Amazon Stingray Farm", country: "Brazil", website: "https://amazonstingray.com", description: "Specialist breeder of rare freshwater stingrays." },
    { name: "Thai Fancy Betta Farm", country: "Thailand", website: "https://thaibetta.com", description: "Premium Halfmoon and Plakat Betta breeder." }
  ];

  const breedersMap = new Map();

  for (const b of breedersData) {
    let existing = await prisma.breeder.findFirst({ where: { name: b.name } });
    if (!existing) {
      existing = await prisma.breeder.create({ data: { name: b.name, country: b.country, website: b.website, description: b.description } });
    }
    breedersMap.set(b.name, existing);
  }
  console.log("Dummy breeders checked/created.");

  // 2. Create Dummy Bloodlines Linked to Breeders
  const bloodlinesData = [
    { name: "Dainichi Showa", breederName: "Dainichi Koi Farm", country: "Japan", description: "Classic Dainichi Showa lineage." },
    { name: "Dainichi Kohaku", breederName: "Dainichi Koi Farm", country: "Japan", description: "Premium Kohaku lineage." },
    { name: "Sakai Sanke", breederName: "Sakai Fish Farm", country: "Japan", description: "Grand Champion Sanke lineage." },
    { name: "Momotaro Jumbo", breederName: "Momotaro Koi Farm", country: "Japan", description: "Specializing in massive jumbo koi." },
    { name: "Omosako Shiro Utsuri", breederName: "Omosako Koi Farm", country: "Japan", description: "The definitive Shiro Utsuri bloodline." },
    { name: "Isa Showa", breederName: "Isa Koi Farm", country: "Japan", description: "Dynamic and bold Showa patterns." },
    { name: "Super Red", breederName: "PT Sumatra Arowana", country: "Indonesia", description: "Quintessential premium Arowana lineage." },
    { name: "Crossback Golden", breederName: "Bukit Merah Arowana Farm", country: "Malaysia", description: "Prestigious golden lineage." },
    { name: "Royal Blue Discus", breederName: "Thailand Discus Center", country: "Thailand", description: "Majestic blue discus line." },
    { name: "Halfmoon Betta", breederName: "Thai Fancy Betta Farm", country: "Thailand", description: "Spectacular 180-degree spread." }
  ];

  const bloodlinesMap = new Map();

  for (const bl of bloodlinesData) {
    const breeder = breedersMap.get(bl.breederName);
    
    let existingBl = await prisma.bloodline.findFirst({ where: { name: bl.name } });
    if (!existingBl) {
      existingBl = await prisma.bloodline.create({
        data: {
          name: bl.name,
          country: bl.country,
          description: bl.description,
          breederId: breeder.id
        }
      });
    } else if (existingBl.breederId !== breeder.id) {
      // Update missing breeder relation
      existingBl = await prisma.bloodline.update({
        where: { id: existingBl.id },
        data: { breederId: breeder.id }
      });
    }
    bloodlinesMap.set(bl.name, existingBl);
  }
  console.log("Dummy bloodlines checked/created/linked.");

  // 3. Update Existing Products to ensure every Product has a Breeder and Bloodline
  const allProducts = await prisma.product.findMany();
  
  for (const product of allProducts) {
    // If it lacks breeder or bloodline, randomly assign one from the map just so it isn't orphaned.
    if (!product.breederId || !product.bloodlineId) {
      // Pick a random bloodline, which also has a breeder
      const bloodlinesArr = Array.from(bloodlinesMap.values());
      const randomBl = bloodlinesArr[Math.floor(Math.random() * bloodlinesArr.length)];
      
      const updateData: any = {};
      
      // If it doesn't have a breeder, assign the bloodline's breeder
      if (!product.breederId) {
         updateData.breederId = randomBl.breederId;
      }
      
      // If it doesn't have a bloodline, assign the random bloodline
      if (!product.bloodlineId) {
         updateData.bloodlineId = randomBl.id;
      }
      
      await prisma.product.update({
        where: { id: product.id },
        data: updateData
      });
    }
  }

  console.log("Products successfully updated to inherit Breeder and Bloodline.");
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
