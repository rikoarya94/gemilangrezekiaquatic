import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q") || "";
  if (!q.trim()) return NextResponse.json([]);

  const fishes = await prisma.fish.findMany({
    where: {
      status: "AVAILABLE",
      OR: [
        { name: { contains: q } },
        { code: { contains: q } },
        { product: { name: { contains: q } } },
        { product: { scientificName: { contains: q } } },
        { product: { bloodline: { name: { contains: q } } } },
      ],
    },
    take: 6,
    include: {
      product: { select: { name: true } },
      images: { where: { featured: true }, take: 1 },
    },
  });

  const results = fishes.map((f) => ({
    code: f.code,
    name: f.name,
    price: f.price,
    productName: f.product.name,
    imageUrl: f.images[0]?.url || null,
  }));

  return NextResponse.json(results);
}
