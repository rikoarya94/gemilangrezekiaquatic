import { Metadata } from "next"
import { notFound } from "next/navigation"
import { prisma } from "@/lib/db"
import { UserForm } from "../../user-form"

interface EditUserPageProps {
  params: Promise<{
    id: string
  }>
}

export const metadata: Metadata = {
  title: "Edit User",
  description: "Edit user profile and role settings",
}

export default async function EditUserPage({ params }: EditUserPageProps) {
  const { id } = await params

  const user = await prisma.user.findUnique({
    where: {
      id,
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  })

  if (!user) {
    notFound()
  }

  return (
    <div className="flex flex-1 flex-col gap-4 py-4 md:gap-6 md:py-6">
      <div className="px-4 lg:px-6">
        <h1 className="text-2xl font-bold tracking-tight">Edit User</h1>
        <p className="text-muted-foreground">
          Update the profile details and permission level for this user.
        </p>
      </div>
      <div className="px-4 lg:px-6">
        <UserForm initialData={user} />
      </div>
    </div>
  )
}
