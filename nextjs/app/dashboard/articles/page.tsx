import { Metadata } from "next"
import { Suspense } from "react"
import ArticlesClient from "./articles-client"

export const metadata: Metadata = {
  title: "Articles",
  description: "Manage your articles and content here.",
}

export default function ArticlesPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center p-8">Loading...</div>}>
      <ArticlesClient />
    </Suspense>
  )
}
