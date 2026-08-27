"use server";

import { prisma } from "@/lib/db";

export async function getAllFishesForCompare() {
  const fishes = await prisma.fish.findMany({
    select: {
      id: true,
      code: true,
      name: true,
      size: true,
      price: true,
      status: true,
      product: {
        select: {
          name: true,
          origin: true,
          breeder: {
            select: {
              name: true,
              country: true,
            },
          },
          bloodline: {
            select: {
              name: true,
            },
          },
        },
      },

      images: {
        orderBy: { sortOrder: "asc" },
        take: 1,
        select: {
          url: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return fishes.map((f) => ({
    id: f.id,
    code: f.code,
    name: f.name || f.code,
    size: f.size,
    price: f.price,
    status: f.status,
    species: f.product?.name || "Unknown",
    country: f.product?.origin || f.product?.breeder?.country || null,
    breeder: f.product?.breeder?.name || null,
    bloodline: f.product?.bloodline?.name || null,
    imageUrl: f.images[0]?.url || null,
  }));
}
