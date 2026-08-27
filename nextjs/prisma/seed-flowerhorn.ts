import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const connectionString = process.env.DATABASE_URL!.replace("mysql://", "mariadb://");
const adapter = new PrismaMariaDb(connectionString);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Starting Flowerhorn data refactor...");

  // 1. Upsert Breeders
  const breedersData = [
    {
      name: "Red Dragon Flowerhorn",
      country: "Malaysia",
      website: "https://reddragonflowerhorn.com",
      description: "Red Dragon Flowerhorn is a premium Malaysian breeder specializing in high-grade Flowerhorn cichlids. The farm is known for selective breeding focused on large kok development, vibrant coloration, strong pearling, and balanced body proportions."
    },
    {
      name: "Flowerhorn Empire",
      country: "Thailand",
      website: "https://flowerhornempire.com",
      description: "Flowerhorn Empire is a leading Thai Flowerhorn breeder producing collector-grade Flowerhorns with exceptional genetics, intense colours, heavy pearling, and exhibition-quality body structure."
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
  console.log("Flowerhorn breeders ready.");

  // 2. Upsert Flowerhorn Bloodlines
  const redDragonBloodlines = [
    "Red Dragon", "Kamfa", "Kamalau", "Golden Monkey", "Golden Base",
    "Red Texas", "Super Red Dragon", "King Kamfa", "Red Pearl", "Thunder Kamfa"
  ];
  const empireBloodlines = [
    "Zhen Zhu (ZZ)", "Thai Silk", "King Kamfa Supreme", "Fader", "Golden Fader",
    "Bonsai Flowerhorn", "Blue Diamond", "Emperor Kamfa", "Platinum Silk", "Empire Supreme"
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

  await processBloodlines(redDragonBloodlines, "Red Dragon Flowerhorn", "Malaysia");
  await processBloodlines(empireBloodlines, "Flowerhorn Empire", "Thailand");

  console.log("Flowerhorn bloodlines correctly assigned to breeders.");

  // 3. Example Products
  const exampleProducts = [
    { code: "FH-001", name: "King Kamfa Flowerhorn", slug: "king-kamfa-flowerhorn", bl: "King Kamfa", breeder: "Red Dragon Flowerhorn" },
    { code: "FH-002", name: "Golden Monkey Flowerhorn", slug: "golden-monkey-flowerhorn", bl: "Golden Monkey", breeder: "Red Dragon Flowerhorn" },
    { code: "FH-003", name: "Thai Silk Flowerhorn", slug: "thai-silk-flowerhorn", bl: "Thai Silk", breeder: "Flowerhorn Empire" },
    { code: "FH-004", name: "Emperor Kamfa Flowerhorn", slug: "emperor-kamfa-flowerhorn", bl: "Emperor Kamfa", breeder: "Flowerhorn Empire" }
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
          scientificName: "Amphilophus hybrid",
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
          name: `${ep.name} Champion`,
          productId: product.id,
          price: 8500000,
          stock: 1,
          status: "AVAILABLE",
          description: `Exceptional ${ep.name} exhibiting stunning patterns and colors.`,
          gender: "MALE",
          size: 20.0,
          age: 14
        }
      });
    }
  }

  // 4. Update any other existing Flowerhorn products
  const existingFHProducts = await prisma.product.findMany({
    where: {
      OR: [
        { name: { contains: "flowerhorn" } },
        { slug: { contains: "flowerhorn" } },
        { name: { contains: "louhan" } },
        { slug: { contains: "louhan" } }
      ]
    }
  });

  const allBloodlines = Array.from(bloodlineMap.values());
  for (const p of existingFHProducts) {
    let blId = p.bloodlineId;
    let bId = p.breederId;
    
    // Check if it already matches one of the two breeders, if not assign one
    if (!bId || (bId !== breedersMap.get("Red Dragon Flowerhorn").id && bId !== breedersMap.get("Flowerhorn Empire").id)) {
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

  console.log("Flowerhorn products updated to reference Red Dragon/Empire and correct bloodlines.");
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log("Flowerhorn data refactor completed.");
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
