import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(request: NextRequest) {
  const idsParam = request.nextUrl.searchParams.get("ids");
  if (!idsParam) return NextResponse.json([]);

  const ids = idsParam.split(",");
  if (ids.length === 0) return NextResponse.json([]);

  const fishes = await prisma.fish.findMany({
    where: { id: { in: ids } },
    select: {
      id: true,
      name: true,
      code: true,
      price: true,
      size: true,
      gender: true,
      age: true,
      product: { select: { name: true, origin: true, bloodline: { select: { name: true } } } },
      images: { where: { featured: true }, take: 1, select: { url: true } },
    },
  });

  const results = fishes.map((f) => ({
    id: f.id,
    name: f.name || f.code,
    code: f.code,
    imageUrl: f.images[0]?.url || null,
    price: f.price,
    size: f.size,
    gender: f.gender,
    age: f.age,
    productName: f.product?.name || "Unknown",
    origin: f.product?.origin,
    bloodline: f.product?.bloodline?.name,
  }));

  // Preserve the order of the original IDs
  const orderedResults = ids
    .map((id) => results.find((r) => r.id === id))
    .filter(Boolean);

  return NextResponse.json(orderedResults);
}
