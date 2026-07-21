import { Metadata } from "next"
import { Suspense } from "react"
import UsersClient from "./users-client"

export const metadata: Metadata = {
  title: "Users",
  description: "Manage your platform users and their roles.",
}

export default function UsersPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center p-8">Loading...</div>}>
      <UsersClient />
    </Suspense>
  )
}
