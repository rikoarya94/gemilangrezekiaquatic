import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { ProductDetailClient } from "./product-detail-client";
import { Metadata } from "next";
import { auth } from "@/lib/auth";

interface FishPageProps {
  params: Promise<{ code: string }>;
}

export async function generateMetadata({ params }: FishPageProps): Promise<Metadata> {
  const { code } = await params;
  const fish = await prisma.fish.findUnique({
    where: { code },
    include: { product: true }
  });

  if (!fish) {
    return { title: "Ikan Not Found" };
  }

  const title = fish.name || fish.code;
  return {
    title: `${title} - ${fish.product.name}`,
    description: fish.description || fish.product.description || `Beli ${title} kualitas terbaik di Gemilang Rezeki.`,
  };
}

export default async function FishDetailPage({ params }: FishPageProps) {
  const { code } = await params;

  const fish = await prisma.fish.findUnique({
    where: { code },
    include: {
      images: {
        orderBy: { sortOrder: "asc" },
      },
      product: {
        include: {
          breeder: true,
          bloodline: true,
        }
      },
      certificates: {
        orderBy: { issueDate: "desc" }
      },
    },
  });

  if (!fish || fish.status !== "AVAILABLE") {
    notFound();
  }

  const fishProps = {
    id: fish.id,
    code: fish.code,
    name: fish.name || fish.code,
    price: fish.price,
    stock: fish.stock,
    description: fish.description || fish.product.description,
    productName: fish.product.name,
    productCategory: fish.product.name,
    bloodline: fish.product.bloodline?.name || null,
    bloodlineObj: fish.product.bloodline,
    breederObj: fish.product.breeder,
    origin: fish.product.origin,
    gender: fish.gender,
    size: fish.size,
    age: fish.age,
    images: fish.images.map((img) => img.url),
    certificates: fish.certificates,
  };

  const session = await auth();

  return <ProductDetailClient fish={fishProps} userId={session?.user?.id} />;
}
