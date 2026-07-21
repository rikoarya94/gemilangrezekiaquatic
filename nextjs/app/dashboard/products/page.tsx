import { Metadata } from "next"
import { Suspense } from "react"
import ProductsClient from "./products-client"

export const metadata: Metadata = {
  title: "Products",
  description: "Manage your inventory, catalog, and product listings.",
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center p-8">Loading...</div>}>
      <ProductsClient />
    </Suspense>
  )
}
