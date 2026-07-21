import { Metadata } from "next"
import { Suspense } from "react"
import BloodlinesClient from "./bloodlines-client"

export const metadata: Metadata = {
  title: "Bloodlines",
  description: "Manage your fish bloodlines here.",
}

export default function BloodlinesPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center p-8">Loading...</div>}>
      <BloodlinesClient />
    </Suspense>
  )
}
