import { prisma } from "@/lib/db";
import { Metadata } from "next";
import { ShopGrid } from "./shop-grid";

export const metadata: Metadata = {
  title: "Collector Vault — Gemilang Rezeki Aquatic",
  description: "The complete specimen archive. DNA-verified, climate-transported, quarantine-certified.",
};

export default async function ProductsPage() {
  const fishes = await prisma.fish.findMany({
    where: { status: "AVAILABLE" },
    include: {
      images: { orderBy: { sortOrder: "asc" }, take: 1 },
      product: { select: { name: true, slug: true, origin: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  const products = await prisma.product.findMany({
    where: { published: true },
    select: { name: true },
  });
  const categoryNames = products.map((p) => p.name);

  const serialized = fishes.map((f) => ({
    id: f.id,
    code: f.code,
    name: f.name,
    price: f.price,
    size: f.size,
    status: f.status,
    productName: f.product.name,
    productSlug: f.product.slug,
    origin: f.product.origin,
    imageUrl: f.images[0]?.url || null,
  }));

  return <ShopGrid fishes={serialized} categories={categoryNames} />;
}
