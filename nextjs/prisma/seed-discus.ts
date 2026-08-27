import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const connectionString = process.env.DATABASE_URL!.replace("mysql://", "mariadb://");
const adapter = new PrismaMariaDb(connectionString);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Starting Discus data refactor...");

  // 1. Upsert Breeders
  const breedersData = [
    {
      name: "Discus House Thailand",
      country: "Thailand",
      website: "https://discushouse.com",
      description: "Specialist in premium discus breeding, focusing on classic lines such as Royal Blue, Pigeon Blood, and Leopard Snakeskin."
    },
    {
      name: "Thai Discus Farm",
      country: "Thailand",
      website: "https://thaidiscus.com",
      description: "Produces championship-quality discus fish with a focus on vibrant solid colors and pristine whites, including Snow White and Red Melon."
    },
    {
      name: "Chens Discus",
      country: "Malaysia",
      website: "https://chensdiscus.com",
      description: "International discus breeder known for modern bloodlines, designer hybrids, Heckel Crosses, and stunning Red Cover lines."
    }
  ];

  const breedersMap = new Map();

  for (const bd of breedersData) {
    let breeder = await prisma.breeder.findFirst({
      where: { name: bd.name }
    });

    if (!breeder) {
      breeder = await prisma.breeder.create({ data: bd });
    } else {
      breeder = await prisma.breeder.update({
        where: { id: breeder.id },
        data: bd
      });
    }
    breedersMap.set(bd.name, breeder);
  }
  console.log("Discus breeders ready.");

  // 2. Upsert Discus Bloodlines
  const bloodlinesData = [
    // Discus House Thailand
    { name: "Royal Blue Line", breederName: "Discus House Thailand", country: "Thailand" },
    { name: "Blue Diamond Line", breederName: "Discus House Thailand", country: "Thailand" },
    { name: "Pigeon Blood Classic", breederName: "Discus House Thailand", country: "Thailand" },
    { name: "Leopard Snakeskin Line", breederName: "Discus House Thailand", country: "Thailand" },
    { name: "Red Turquoise Elite", breederName: "Discus House Thailand", country: "Thailand" },
    { name: "Marlboro Red Line", breederName: "Discus House Thailand", country: "Thailand" },
    
    // Thai Discus Farm
    { name: "Red Melon Line", breederName: "Thai Discus Farm", country: "Thailand" },
    { name: "Golden Leopard Line", breederName: "Thai Discus Farm", country: "Thailand" },
    { name: "Snow White Premium", breederName: "Thai Discus Farm", country: "Thailand" },
    { name: "White Butterfly Line", breederName: "Thai Discus Farm", country: "Thailand" },
    { name: "Cobalt Blue Line", breederName: "Thai Discus Farm", country: "Thailand" },
    { name: "Solid Blue Premium", breederName: "Thai Discus Farm", country: "Thailand" },
    { name: "Albino Golden Line", breederName: "Thai Discus Farm", country: "Thailand" },
    
    // Chens Discus
    { name: "Chen's Panda Line", breederName: "Chens Discus", country: "Malaysia" },
    { name: "Chen's Heckel Cross", breederName: "Chens Discus", country: "Malaysia" },
    { name: "Leopard Red Spot Line", breederName: "Chens Discus", country: "Malaysia" },
    { name: "Ocean Green Line", breederName: "Chens Discus", country: "Malaysia" },
    { name: "Brilliant Turquoise Line", breederName: "Chens Discus", country: "Malaysia" },
    { name: "Yellow Crystal Line", breederName: "Chens Discus", country: "Malaysia" },
    { name: "Super Red Cover Line", breederName: "Chens Discus", country: "Malaysia" },
    { name: "Chen's Premium Hybrid", breederName: "Chens Discus", country: "Malaysia" }
  ];

  const bloodlineMap = new Map();

  for (const bl of bloodlinesData) {
    const breeder = breedersMap.get(bl.breederName);
    let bloodline = await prisma.bloodline.findFirst({
      where: { name: bl.name }
    });

    if (!bloodline) {
      bloodline = await prisma.bloodline.create({
        data: {
          name: bl.name,
          country: bl.country,
          breederId: breeder.id,
          description: `Premium ${bl.name} bloodline from ${bl.breederName}.`
        }
      });
    } else if (bloodline.breederId !== breeder.id) {
      bloodline = await prisma.bloodline.update({
        where: { id: bloodline.id },
        data: { breederId: breeder.id }
      });
    }
    bloodlineMap.set(bl.name, bloodline);
  }
  console.log("Discus bloodlines correctly assigned to breeders.");

  // 3. Example Products
  const exampleProducts = [
    { code: "DIS-001", name: "Royal Blue Discus", slug: "royal-blue-discus", bl: "Royal Blue Line", breeder: "Discus House Thailand" },
    { code: "DIS-002", name: "Blue Diamond Discus", slug: "blue-diamond-discus", bl: "Blue Diamond Line", breeder: "Discus House Thailand" },
    { code: "DIS-003", name: "Pigeon Blood Discus", slug: "pigeon-blood-discus", bl: "Pigeon Blood Classic", breeder: "Discus House Thailand" },
    { code: "DIS-004", name: "Leopard Snakeskin Discus", slug: "leopard-snakeskin-discus", bl: "Leopard Snakeskin Line", breeder: "Discus House Thailand" },
    { code: "DIS-005", name: "Red Turquoise Discus", slug: "red-turquoise-discus", bl: "Red Turquoise Elite", breeder: "Discus House Thailand" },
    { code: "DIS-006", name: "Marlboro Red Discus", slug: "marlboro-red-discus", bl: "Marlboro Red Line", breeder: "Discus House Thailand" },
    { code: "DIS-007", name: "Red Melon Discus", slug: "red-melon-discus", bl: "Red Melon Line", breeder: "Thai Discus Farm" },
    { code: "DIS-008", name: "Golden Leopard Discus", slug: "golden-leopard-discus", bl: "Golden Leopard Line", breeder: "Thai Discus Farm" },
    { code: "DIS-009", name: "Snow White Discus", slug: "snow-white-discus", bl: "Snow White Premium", breeder: "Thai Discus Farm" },
    { code: "DIS-010", name: "White Butterfly Discus", slug: "white-butterfly-discus", bl: "White Butterfly Line", breeder: "Thai Discus Farm" },
    { code: "DIS-011", name: "Cobalt Blue Discus", slug: "cobalt-blue-discus", bl: "Cobalt Blue Line", breeder: "Thai Discus Farm" },
    { code: "DIS-012", name: "Solid Blue Discus", slug: "solid-blue-discus", bl: "Solid Blue Premium", breeder: "Thai Discus Farm" },
    { code: "DIS-013", name: "Albino Golden Discus", slug: "albino-golden-discus", bl: "Albino Golden Line", breeder: "Thai Discus Farm" },
    { code: "DIS-014", name: "Panda Discus", slug: "panda-discus", bl: "Chen's Panda Line", breeder: "Chens Discus" },
    { code: "DIS-015", name: "Heckel Cross Discus", slug: "heckel-cross-discus", bl: "Chen's Heckel Cross", breeder: "Chens Discus" },
    { code: "DIS-016", name: "Leopard Red Spot Discus", slug: "leopard-red-spot-discus", bl: "Leopard Red Spot Line", breeder: "Chens Discus" },
    { code: "DIS-017", name: "Ocean Green Discus", slug: "ocean-green-discus", bl: "Ocean Green Line", breeder: "Chens Discus" },
    { code: "DIS-018", name: "Brilliant Turquoise Discus", slug: "brilliant-turquoise-discus", bl: "Brilliant Turquoise Line", breeder: "Chens Discus" },
    { code: "DIS-019", name: "Yellow Crystal Discus", slug: "yellow-crystal-discus", bl: "Yellow Crystal Line", breeder: "Chens Discus" },
    { code: "DIS-020", name: "Super Red Cover Discus", slug: "super-red-cover-discus", bl: "Super Red Cover Line", breeder: "Chens Discus" },
    { code: "DIS-021", name: "Premium Hybrid Discus", slug: "premium-hybrid-discus", bl: "Chen's Premium Hybrid", breeder: "Chens Discus" }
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
          scientificName: "Symphysodon spp.",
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
          name: `${ep.name} Exhibition Grade`,
          productId: product.id,
          price: 1500000,
          stock: 2,
          status: "AVAILABLE",
          description: `Exhibition quality ${ep.name} with perfectly round shape and vivid coloration.`,
          gender: "MALE",
          size: 15.0,
          age: 8
        }
      });
    }
  }

  // 4. Update any other existing Discus products
  const existingDiscusProducts = await prisma.product.findMany({
    where: {
      OR: [
        { name: { contains: "discus" } },
        { slug: { contains: "discus" } }
      ]
    }
  });

  const allBloodlines = Array.from(bloodlineMap.values());
  for (const p of existingDiscusProducts) {
    let blId = p.bloodlineId;
    let bId = p.breederId;
    
    // Check if it already matches one of the 3 breeders, if not assign one
    const validBreederIds = Array.from(breedersMap.values()).map(b => b.id);
    if (!bId || !validBreederIds.includes(bId)) {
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

  console.log("Discus products updated to reference correct Breeders and bloodlines.");
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log("Discus data refactor completed.");
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
