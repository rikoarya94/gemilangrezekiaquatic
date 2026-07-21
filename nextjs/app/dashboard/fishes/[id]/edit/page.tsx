import { Metadata } from "next"
import { notFound } from "next/navigation"
import { prisma } from "@/lib/db"
import EditFishClient from "./edit-fish-client"

interface EditFishPageProps {
  params: Promise<{
    id: string
  }>
}

export const metadata: Metadata = {
  title: "Edit Fish",
  description: "Edit fish details, media, and certificates",
}

export default async function EditFishPage({ params }: EditFishPageProps) {
  const { id } = await params

  const fish = await prisma.fish.findUnique({
    where: { id },
    include: {
      images: {
        orderBy: { sortOrder: "asc" }
      },
      videos: true,
      certificates: true,
    }
  })

  if (!fish) {
    notFound()
  }

  const products = await prisma.product.findMany({
    select: {
      id: true,
      name: true,
    },
    orderBy: {
      name: "asc",
    },
  })

  const bloodlines = await prisma.bloodline.findMany({
    select: {
      id: true,
      name: true,
    },
    orderBy: {
      name: "asc",
    },
  })

  return (
    <EditFishClient 
      fish={fish} 
      products={products} 
      bloodlines={bloodlines} 
    />
  )
}
