import { Metadata } from "next"
import { notFound } from "next/navigation"
import { prisma } from "@/lib/db"
import { BreederForm } from "../../breeder-form"

interface EditBreederPageProps {
  params: Promise<{
    id: string
  }>
}

export const metadata: Metadata = {
  title: "Edit Breeder",
  description: "Edit breeder details",
}

export default async function EditBreederPage({ params }: EditBreederPageProps) {
  const { id } = await params

  const breeder = await prisma.breeder.findUnique({
    where: {
      id,
    },
  })

  if (!breeder) {
    notFound()
  }

  return (
    <div className="flex flex-1 flex-col gap-4 py-4 md:gap-6 md:py-6">
      <div className="px-4 lg:px-6">
        <h1 className="text-2xl font-bold tracking-tight">Edit Breeder</h1>
        <p className="text-muted-foreground">
          Update breeder profile details.
        </p>
      </div>
      <div className="px-4 lg:px-6">
        <BreederForm initialData={breeder} />
      </div>
    </div>
  )
}
