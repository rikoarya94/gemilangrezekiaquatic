import { Metadata } from "next"
import { prisma } from "@/lib/db"
import { FishForm } from "../fish-form"

export const metadata: Metadata = {
  title: "Create Fish",
  description: "Add a new fish record to your catalog.",
}

export default async function NewFishPage() {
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
    <div className="flex flex-1 flex-col gap-4 py-4 md:gap-6 md:py-6">
      <div className="px-4 lg:px-6">
        <h1 className="text-2xl font-bold tracking-tight">Create Fish</h1>
        <p className="text-muted-foreground">
          Enter basic details to create a fish listing. Media and certificates can be uploaded afterwards.
        </p>
      </div>
      <div className="px-4 lg:px-6">
        <FishForm products={products} bloodlines={bloodlines} />
      </div>
    </div>
  )
}
