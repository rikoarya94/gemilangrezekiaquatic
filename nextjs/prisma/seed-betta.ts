import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const connectionString = process.env.DATABASE_URL!.replace("mysql://", "mariadb://");
const adapter = new PrismaMariaDb(connectionString);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Starting Betta data refactor...");

  // 1. Upsert Breeders
  const breedersData = [
    {
      name: "Thai Fancy Betta Farm",
      country: "Thailand",
      website: "https://thaibetta.com",
      description: "Premium Halfmoon and Plakat Betta breeder specializing in Fancy Koi, Nemo, Galaxy, Avatar, Hellboy, and Candy strains."
    },
    {
      name: "AquaBetta Indonesia",
      country: "Indonesia",
      website: "https://aquabetta.id",
      description: "Breeder specializing in fancy Betta fish, focusing on Indonesian Koi Betta, Nemo Galaxy, Avatar, and Local Champion Lines."
    },
    {
      name: "Thailand Betta Kingdom",
      country: "Thailand",
      website: "https://bettakingdom.com",
      description: "High-quality ornamental Betta breeding facility known for show-quality Halfmoon, Dumbo Ear, Rosetail, Crowntail, and Giant Betta."
    },
    {
      name: "Siam Betta Farm",
      country: "Thailand",
      website: "https://siambetta.com",
      description: "Traditional Thai breeder offering premium Halfmoon, Crowntail, Double Tail, Veiltail, and Super Delta strains."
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
  console.log("Betta breeders ready.");

  // 2. Upsert Betta Bloodlines
  const bloodlinesData = [
    // Thailand Betta Kingdom
    { name: "Halfmoon Premium", breederName: "Thailand Betta Kingdom", country: "Thailand" },
    { name: "Giant Halfmoon", breederName: "Thailand Betta Kingdom", country: "Thailand" },
    { name: "Super Red Halfmoon", breederName: "Thailand Betta Kingdom", country: "Thailand" },
    { name: "Rosetail Supreme", breederName: "Thailand Betta Kingdom", country: "Thailand" },
    { name: "Dumbo Ear White", breederName: "Thailand Betta Kingdom", country: "Thailand" },
    
    // Thai Fancy Betta Farm
    { name: "Fancy Koi Line", breederName: "Thai Fancy Betta Farm", country: "Thailand" },
    { name: "Nemo Galaxy", breederName: "Thai Fancy Betta Farm", country: "Thailand" },
    { name: "Candy Galaxy", breederName: "Thai Fancy Betta Farm", country: "Thailand" },
    { name: "Hellboy Red", breederName: "Thai Fancy Betta Farm", country: "Thailand" },
    { name: "Black Samurai", breederName: "Thai Fancy Betta Farm", country: "Thailand" },
    { name: "Samurai Blue", breederName: "Thai Fancy Betta Farm", country: "Thailand" },
    { name: "Metallic Copper", breederName: "Thai Fancy Betta Farm", country: "Thailand" },
    { name: "Marble Premium", breederName: "Thai Fancy Betta Farm", country: "Thailand" },
    { name: "Dragon Scale Platinum", breederName: "Thai Fancy Betta Farm", country: "Thailand" },
    
    // Siam Betta Farm
    { name: "Crowntail Elite", breederName: "Siam Betta Farm", country: "Thailand" },
    { name: "Mustard Gas", breederName: "Siam Betta Farm", country: "Thailand" },
    { name: "Avatar Blue", breederName: "Siam Betta Farm", country: "Thailand" },
    
    // AquaBetta Indonesia
    { name: "Indonesian Fancy Koi", breederName: "AquaBetta Indonesia", country: "Indonesia" },
    { name: "Indonesian Nemo", breederName: "AquaBetta Indonesia", country: "Indonesia" },
    { name: "AquaBetta Champion Line", breederName: "AquaBetta Indonesia", country: "Indonesia" },
    { name: "Local Select Koi", breederName: "AquaBetta Indonesia", country: "Indonesia" },
    { name: "Indonesian Avatar Line", breederName: "AquaBetta Indonesia", country: "Indonesia" }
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
  console.log("Betta bloodlines correctly assigned to breeders.");

  // 3. Example Products
  const exampleProducts = [
    { code: "BET-001", name: "Halfmoon Betta", slug: "halfmoon-betta", bl: "Halfmoon Premium", breeder: "Thailand Betta Kingdom" },
    { code: "BET-002", name: "Giant Halfmoon Betta", slug: "giant-halfmoon-betta", bl: "Giant Halfmoon", breeder: "Thailand Betta Kingdom" },
    { code: "BET-003", name: "Crowntail Betta", slug: "crowntail-betta", bl: "Crowntail Elite", breeder: "Siam Betta Farm" },
    { code: "BET-004", name: "Rosetail Betta", slug: "rosetail-betta", bl: "Rosetail Supreme", breeder: "Thailand Betta Kingdom" },
    { code: "BET-005", name: "Dumbo Ear Betta", slug: "dumbo-ear-betta", bl: "Dumbo Ear White", breeder: "Thailand Betta Kingdom" },
    { code: "BET-006", name: "Fancy Koi Betta", slug: "fancy-koi-betta", bl: "Fancy Koi Line", breeder: "Thai Fancy Betta Farm" },
    { code: "BET-007", name: "Nemo Betta", slug: "nemo-betta", bl: "Nemo Galaxy", breeder: "Thai Fancy Betta Farm" },
    { code: "BET-008", name: "Galaxy Betta", slug: "galaxy-betta", bl: "Candy Galaxy", breeder: "Thai Fancy Betta Farm" },
    { code: "BET-009", name: "Avatar Betta", slug: "avatar-betta", bl: "Indonesian Avatar Line", breeder: "AquaBetta Indonesia" },
    { code: "BET-010", name: "Nemo Galaxy Betta", slug: "nemo-galaxy-betta", bl: "Indonesian Nemo", breeder: "AquaBetta Indonesia" },
    { code: "BET-011", name: "Black Samurai Betta", slug: "black-samurai-betta", bl: "Black Samurai", breeder: "Thai Fancy Betta Farm" },
    { code: "BET-012", name: "Dragon Scale Betta", slug: "dragon-scale-betta", bl: "Dragon Scale Platinum", breeder: "Thai Fancy Betta Farm" },
    { code: "BET-013", name: "Mustard Gas Betta", slug: "mustard-gas-betta", bl: "Mustard Gas", breeder: "Siam Betta Farm" },
    { code: "BET-014", name: "Metallic Copper Betta", slug: "metallic-copper-betta", bl: "Metallic Copper", breeder: "Thai Fancy Betta Farm" }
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
          scientificName: "Betta splendens",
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
          name: `${ep.name} Premium Show Grade`,
          productId: product.id,
          price: 250000,
          stock: 1,
          status: "AVAILABLE",
          description: `Show quality ${ep.name} exhibiting stunning patterns and colors.`,
          gender: "MALE",
          size: 5.0,
          age: 4
        }
      });
    }
  }

  // 4. Update any other existing Betta products
  const existingBettaProducts = await prisma.product.findMany({
    where: {
      OR: [
        { name: { contains: "betta" } },
        { slug: { contains: "betta" } },
        { name: { contains: "cupang" } },
        { slug: { contains: "cupang" } }
      ]
    }
  });

  const allBloodlines = Array.from(bloodlineMap.values());
  for (const p of existingBettaProducts) {
    let blId = p.bloodlineId;
    let bId = p.breederId;
    
    // Check if it already matches one of the four breeders, if not assign one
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

  console.log("Betta products updated to reference correct Breeders and bloodlines.");
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log("Betta data refactor completed.");
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
