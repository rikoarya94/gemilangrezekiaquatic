import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const connectionString = process.env.DATABASE_URL!.replace("mysql://", "mariadb://");
const adapter = new PrismaMariaDb(connectionString);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Starting Ranchu data refactor...");

  // 1. Upsert Breeder "Ranchu Kingdom"
  let ranchuKingdom = await prisma.breeder.findFirst({
    where: { name: "Ranchu Kingdom" }
  });

  if (!ranchuKingdom) {
    ranchuKingdom = await prisma.breeder.create({
      data: {
        name: "Ranchu Kingdom",
        country: "Japan",
        website: "https://ranchukingdom.jp",
        description: "Ranchu Kingdom is a premium Japanese breeder specializing in high-quality Ranchu goldfish. The farm focuses on exceptional body balance, head growth (wen), swimming posture, and championship bloodlines, producing specimens for serious collectors and competitive exhibitions worldwide."
      }
    });
  } else {
    ranchuKingdom = await prisma.breeder.update({
      where: { id: ranchuKingdom.id },
      data: {
        country: "Japan",
        website: "https://ranchukingdom.jp",
        description: "Ranchu Kingdom is a premium Japanese breeder specializing in high-quality Ranchu goldfish. The farm focuses on exceptional body balance, head growth (wen), swimming posture, and championship bloodlines, producing specimens for serious collectors and competitive exhibitions worldwide."
      }
    });
  }
  console.log("Ranchu Kingdom breeder ready:", ranchuKingdom.id);

  // 2. Update/Upsert Ranchu Bloodlines
  const ranchuBloodlines = [
    "Tiger Ranchu",
    "Lion Head Ranchu",
    "Snow White Ranchu",
    "Sakura Ranchu",
    "Red & White Ranchu",
    "Panda Ranchu",
    "Calico Ranchu",
    "Black Ranchu",
    "Thai Ranchu Premium",
    "Jumbo Ranchu"
  ];

  const bloodlineMap = new Map();

  for (const name of ranchuBloodlines) {
    let bloodline = await prisma.bloodline.findFirst({
      where: { name }
    });

    if (!bloodline) {
      bloodline = await prisma.bloodline.create({
        data: {
          name,
          country: "Japan",
          breederId: ranchuKingdom.id,
          description: `Premium ${name} bloodline from Ranchu Kingdom.`
        }
      });
    } else if (bloodline.breederId !== ranchuKingdom.id) {
      bloodline = await prisma.bloodline.update({
        where: { id: bloodline.id },
        data: { breederId: ranchuKingdom.id }
      });
    }
    
    bloodlineMap.set(name, bloodline);
  }
  console.log("Ranchu bloodlines correctly assigned to Ranchu Kingdom.");

  // 3. Update all Ranchu products
  // Note: we identify Ranchu products by checking if their name or slug contains "ranchu".
  // If there are existing ones, we map them. If we need to create dummy ones according to the prompt (RAN-001, RAN-002), we can just upsert a few example products.
  
  const exampleProducts = [
    { code: "RAN-001", name: "Snow White Ranchu", slug: "snow-white-ranchu", bl: "Snow White Ranchu" },
    { code: "RAN-002", name: "Tiger Ranchu", slug: "tiger-ranchu", bl: "Tiger Ranchu" },
    { code: "RAN-003", name: "Sakura Ranchu", slug: "sakura-ranchu", bl: "Sakura Ranchu" }
  ];

  for (const ep of exampleProducts) {
    const bl = bloodlineMap.get(ep.bl);
    if (!bl) continue;

    let product = await prisma.product.findFirst({ where: { slug: ep.slug } });
    
    if (!product) {
      product = await prisma.product.create({
        data: {
          name: ep.name,
          slug: ep.slug,
          description: `Premium ${ep.name} bred by Ranchu Kingdom.`,
          scientificName: "Carassius auratus",
          origin: "Japan",
          published: true,
          breederId: ranchuKingdom.id,
          bloodlineId: bl.id
        }
      });
    } else {
      product = await prisma.product.update({
        where: { id: product.id },
        data: {
          breederId: ranchuKingdom.id,
          bloodlineId: bl.id
        }
      });
    }

    // Also let's just make sure there is at least one fish for this product so it's visible in the UI
    let fish = await prisma.fish.findUnique({ where: { code: ep.code } });
    if (!fish) {
      await prisma.fish.create({
        data: {
          code: ep.code,
          name: `${ep.name} Champion`,
          productId: product.id,
          price: 5000000,
          stock: 1,
          status: "AVAILABLE",
          description: `Exceptional ${ep.name} from Ranchu Kingdom`,
          gender: "UNKNOWN",
          size: 15.0,
          age: 12
        }
      });
    }
  }

  // Find any other existing Ranchu products and update them
  const existingRanchuProducts = await prisma.product.findMany({
    where: {
      OR: [
        { name: { contains: "ranchu" } },
        { slug: { contains: "ranchu" } }
      ]
    }
  });

  for (const p of existingRanchuProducts) {
    // assign a random ranchu bloodline if it doesn't have one, or keep the existing one if it's already in the bloodlineMap
    let blId = p.bloodlineId;
    if (!blId || !Array.from(bloodlineMap.values()).find(b => b.id === blId)) {
        const randomBl = Array.from(bloodlineMap.values())[Math.floor(Math.random() * bloodlineMap.size)];
        blId = randomBl.id;
    }

    await prisma.product.update({
      where: { id: p.id },
      data: {
        breederId: ranchuKingdom.id,
        bloodlineId: blId
      }
    });
  }

  console.log("Ranchu products updated to reference Ranchu Kingdom and correct bloodlines.");
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log("Ranchu data refactor completed.");
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
