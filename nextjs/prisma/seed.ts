import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import * as bcrypt from "bcryptjs";

const connectionString = process.env.DATABASE_URL!.replace("mysql://", "mariadb://");
const adapter = new PrismaMariaDb(connectionString);

const prisma = new PrismaClient({ adapter });

async function main()  {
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
      bloodlineId: bloodline1.id,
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
      bloodlineId: bloodline2.id,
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
  