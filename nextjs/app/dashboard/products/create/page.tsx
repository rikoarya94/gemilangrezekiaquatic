import { Metadata } from "next"
import { ProductForm } from "../product-form"
import { prisma } from "@/lib/db"

export const metadata: Metadata = {
  title: "Create Category",
  description: "Add a new category to your inventory catalog",
}

export default async function CreateProductPage() {
  const breeders = await prisma.breeder.findMany({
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
        <h1 className="text-2xl font-bold tracking-tight">Create Category</h1>
        <p className="text-muted-foreground">
          Add a new category with breeders and origin details.
        </p>
      </div>
      <div className="px-4 lg:px-6">
        <ProductForm breeders={breeders} />
      </div>
    </div>
  )
}
