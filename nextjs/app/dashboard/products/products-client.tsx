"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter, usePathname, useSearchParams } from "next/navigation"
import { PlusIcon, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"

import { Button } from "@/components/ui/button"
import { getProducts, deleteProduct } from "@/app/actions/product"
import { DataTable } from "@/components/data-table"
import { getProductColumns, Product } from "@/components/columns/product"

export default function ProductsClient() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const queryClient = useQueryClient()

  const initialPageIndex = Number(searchParams.get("page")) > 0 ? Number(searchParams.get("page")) - 1 : 0
  const initialPageSize = Number(searchParams.get("size")) > 0 ? Number(searchParams.get("size")) : 10
  const initialSearch = searchParams.get("search") || ""

  const [pagination, setPagination] = useState({ pageIndex: initialPageIndex, pageSize: initialPageSize })
  const [search, setSearch] = useState(initialSearch)

  useEffect(() => {
    const params = new URLSearchParams()
    if (pagination.pageIndex > 0) {
      params.set("page", (pagination.pageIndex + 1).toString())
    }
    if (pagination.pageSize !== 10) {
      params.set("size", pagination.pageSize.toString())
    }
    if (search) {
      params.set("search", search)
    }
    const newQueryString = params.toString()
    if (newQueryString !== searchParams.toString()) {
      router.replace(`${pathname}?${newQueryString}`, { scroll: false })
    }
  }, [pagination.pageIndex, pagination.pageSize, search, pathname, router, searchParams])

  const { data: productsData, isLoading } = useQuery({
    queryKey: ["products", pagination.pageIndex, pagination.pageSize, search],
    queryFn: async () => {
      const data = await getProducts({
        pageIndex: pagination.pageIndex,
        pageSize: pagination.pageSize,
        search,
      })
      return data
    },
  })

  const products = (productsData?.data as Product[]) || []
  const pageCount = productsData?.pageCount || 0

  const deleteMutation = useMutation({
    mutationFn: deleteProduct,
    onSuccess: async (result) => {
      if (result.success) {
        toast.success(result.success)
        await queryClient.invalidateQueries({ queryKey: ["products"] })
        router.refresh()
      } else {
        toast.error(result.error)
      }
    },
    onError: () => {
      toast.error("Something went wrong")
    },
  })

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id)
  }

  const columns = getProductColumns(handleDelete)

  return (
    <div className="flex flex-1 flex-col gap-4 py-4 md:gap-6 md:py-6">
      <div className="flex items-center justify-between px-4 lg:px-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Categories</h1>
          <p className="text-muted-foreground">
            Manage your category inventory, pricing, and stock items.
          </p>
        </div>
        <Link href="/dashboard/products/create">
          <Button size="sm">
            <PlusIcon className="mr-2 h-4 w-4" />
            Create Category
          </Button>
        </Link>
      </div>
      
      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      ) : (
        <DataTable 
          data={products} 
          columns={columns} 
          enableTabs={false} 
          searchKey="name"
          manualPagination={true}
          pageCount={pageCount}
          pagination={pagination}
          onPaginationChange={setPagination}
          onSearchChange={setSearch}
        />
      )}
    </div>
  )
}
