import { Metadata } from "next"
import { notFound } from "next/navigation"
import { prisma } from "@/lib/db"
import { BloodlineForm } from "../../bloodline-form"

interface EditBloodlinePageProps {
  params: Promise<{
    id: string
  }>
}

export const metadata: Metadata = {
  title: "Edit Bloodline",
  description: "Edit bloodline details",
}

export default async function EditBloodlinePage({ params }: EditBloodlinePageProps) {
  const { id } = await params

  const bloodline = await prisma.bloodline.findUnique({
    where: {
      id,
    },
  })

  if (!bloodline) {
    notFound()
  }

  return (
    <div className="flex flex-1 flex-col gap-4 py-4 md:gap-6 md:py-6">
      <div className="px-4 lg:px-6">
        <h1 className="text-2xl font-bold tracking-tight">Edit Bloodline</h1>
        <p className="text-muted-foreground">
          Update bloodline details.
        </p>
      </div>
      <div className="px-4 lg:px-6">
        <BloodlineForm initialData={bloodline} />
      </div>
    </div>
  )
}
