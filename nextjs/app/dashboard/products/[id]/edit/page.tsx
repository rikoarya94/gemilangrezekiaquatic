import { Metadata } from "next"
import { notFound } from "next/navigation"
import { prisma } from "@/lib/db"
import { ProductForm } from "../../product-form"

interface EditProductPageProps {
  params: Promise<{
    id: string
  }>
}

export const metadata: Metadata = {
  title: "Edit Category",
  description: "Update category specifications, breeder, and status",
}

export default async function EditProductPage({ params }: EditProductPageProps) {
  const { id } = await params

  const product = await prisma.product.findUnique({
    where: {
      id,
    },
  })

  if (!product) {
    notFound()
  }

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
        <h1 className="text-2xl font-bold tracking-tight">Edit Category</h1>
        <p className="text-muted-foreground">
          Modify the specifications, breeder, and status of this catalog item.
        </p>
      </div>
      <div className="px-4 lg:px-6">
        <ProductForm initialData={product} breeders={breeders} />
      </div>
    </div>
  )
}
