import { Metadata } from "next"
import { Suspense } from "react"
import BreedersClient from "./breeders-client"

export const metadata: Metadata = {
  title: "Breeders",
  description: "Manage your koi breeders and farms here.",
}

export default function BreedersPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center p-8">Loading...</div>}>
      <BreedersClient />
    </Suspense>
  )
}
