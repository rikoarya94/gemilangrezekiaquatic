import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const connectionString = process.env.DATABASE_URL!.replace("mysql://", "mariadb://");
const adapter = new PrismaMariaDb(connectionString);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Starting Stingray data refactor...");

  // 1. Upsert Breeders
  const breedersData = [
    {
      name: "Amazon Stingray Farm",
      country: "Brazil",
      website: "https://amazonstingrayfarm.com",
      description: "Amazon Stingray Farm is a premium freshwater stingray breeder specializing in South American Potamotrygon species. The farm is recognized for healthy genetics, exceptional patterns, and collector-grade stingrays."
    },
    {
      name: "Imperial Stingray Farm",
      country: "Thailand",
      website: "https://imperialstingrayfarm.com",
      description: "Imperial Stingray Farm is a leading Asian breeder focused on selective breeding of premium hybrid and designer freshwater stingrays with outstanding colour and pattern quality."
    }
  ];

  const breedersMap = new Map();

  for (const bd of breedersData) {
    let breeder = await prisma.breeder.findFirst({
      where: { name: bd.name }
    });

    if (!breeder) {
      breeder = await prisma.breeder.create({
        data: bd
      });
    } else {
      breeder = await prisma.breeder.update({
        where: { id: breeder.id },
        data: bd
      });
    }
    breedersMap.set(bd.name, breeder);
  }
  console.log("Stingray breeders ready.");

  // 2. Upsert Stingray Bloodlines
  const amazonBloodlines = [
    "Motoro", "Black Diamond", "Pearl Stingray", "Marble Motoro",
    "Henlei", "Leopoldi", "Itaituba", "Curupira", "Castexi", "Orbigny"
  ];
  const imperialBloodlines = [
    "Galaxy Black Diamond", "Super Black Diamond", "Royal Black Diamond",
    "Pure Black Diamond", "Black Diamond X Motoro", "Black Diamond X Leopoldi",
    "Hybrid Pearl", "Snow Leopard Stingray", "King Pearl", "Imperial Galaxy"
  ];

  const bloodlineMap = new Map();

  async function processBloodlines(bloodlineNames: string[], breederName: string, country: string) {
    const breeder = breedersMap.get(breederName);
    for (const name of bloodlineNames) {
      let bloodline = await prisma.bloodline.findFirst({
        where: { name }
      });

      if (!bloodline) {
        bloodline = await prisma.bloodline.create({
          data: {
            name,
            country,
            breederId: breeder.id,
            description: `Premium ${name} bloodline from ${breederName}.`
          }
        });
      } else if (bloodline.breederId !== breeder.id) {
        bloodline = await prisma.bloodline.update({
          where: { id: bloodline.id },
          data: { breederId: breeder.id }
        });
      }
      bloodlineMap.set(name, bloodline);
    }
  }

  await processBloodlines(amazonBloodlines, "Amazon Stingray Farm", "Brazil");
  await processBloodlines(imperialBloodlines, "Imperial Stingray Farm", "Thailand");

  console.log("Stingray bloodlines correctly assigned to breeders.");

  // 3. Example Products
  const exampleProducts = [
    { code: "RAY-001", name: "Black Diamond Stingray", slug: "black-diamond-stingray", bl: "Black Diamond", breeder: "Amazon Stingray Farm" },
    { code: "RAY-002", name: "Leopoldi Stingray", slug: "leopoldi-stingray", bl: "Leopoldi", breeder: "Amazon Stingray Farm" },
    { code: "RAY-003", name: "Royal Black Diamond Stingray", slug: "royal-black-diamond-stingray", bl: "Royal Black Diamond", breeder: "Imperial Stingray Farm" },
    { code: "RAY-004", name: "Galaxy Black Diamond Stingray", slug: "galaxy-black-diamond-stingray", bl: "Galaxy Black Diamond", breeder: "Imperial Stingray Farm" }
  ];

  for (const ep of exampleProducts) {
    const breeder = breedersMap.get(ep.breeder);
    const bl = bloodlineMap.get(ep.bl);
    if (!breeder || !bl) continue;

    let product = await prisma.product.findFirst({ where: { slug: ep.slug } });
    
    if (!product) {
      product = await prisma.product.create({
        data: {
          name: ep.name,
          slug: ep.slug,
          description: `Premium ${ep.name} bred by ${ep.breeder}.`,
          scientificName: "Potamotrygon spp.",
          origin: breeder.country,
          published: true,
          breederId: breeder.id,
          bloodlineId: bl.id
        }
      });
    } else {
      product = await prisma.product.update({
        where: { id: product.id },
        data: {
          breederId: breeder.id,
          bloodlineId: bl.id
        }
      });
    }

    // Ensure at least one fish exists for UI testing
    let fish = await prisma.fish.findUnique({ where: { code: ep.code } });
    if (!fish) {
      await prisma.fish.create({
        data: {
          code: ep.code,
          name: `${ep.name} Specimen`,
          productId: product.id,
          price: 15000000,
          stock: 1,
          status: "AVAILABLE",
          description: `Exceptional ${ep.name} exhibiting stunning patterns and colors.`,
          gender: "FEMALE",
          size: 25.0,
          age: 18
        }
      });
    }
  }

  // 4. Update any other existing Stingray products
  const existingRayProducts = await prisma.product.findMany({
    where: {
      OR: [
        { name: { contains: "stingray" } },
        { slug: { contains: "stingray" } },
        { name: { contains: "ray" } },
        { slug: { contains: "ray" } }
      ]
    }
  });

  const allBloodlines = Array.from(bloodlineMap.values());
  for (const p of existingRayProducts) {
    let blId = p.bloodlineId;
    let bId = p.breederId;
    
    // Check if it already matches one of the two breeders, if not assign one
    if (!bId || (bId !== breedersMap.get("Amazon Stingray Farm").id && bId !== breedersMap.get("Imperial Stingray Farm").id)) {
      const randomBl = allBloodlines[Math.floor(Math.random() * allBloodlines.length)];
      blId = randomBl.id;
      bId = randomBl.breederId;
    } else if (bId && !blId) {
      // Find a bloodline for this breeder
      const blsForBreeder = allBloodlines.filter(b => b.breederId === bId);
      blId = blsForBreeder[Math.floor(Math.random() * blsForBreeder.length)].id;
    }

    await prisma.product.update({
      where: { id: p.id },
      data: {
        breederId: bId,
        bloodlineId: blId
      }
    });
  }

  console.log("Stingray products updated to reference Amazon/Imperial and correct bloodlines.");
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log("Stingray data refactor completed.");
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
