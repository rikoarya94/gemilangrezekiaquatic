"use client"

import { useState, useEffect } from "react"
import { useRouter, usePathname, useSearchParams } from "next/navigation"
import { DataTable } from "@/components/data-table"
import { getColumns, OrderColumn } from "./columns"

interface OrdersClientProps {
  data: OrderColumn[]
  pageCount: number
}

export const OrdersClient = ({ data, pageCount }: OrdersClientProps) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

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
      router.push(`${pathname}?${newQueryString}`, { scroll: false })
    }
  }, [pagination.pageIndex, pagination.pageSize, search, pathname, router, searchParams])

  return (
    <DataTable 
      columns={getColumns()} 
      data={data} 
      searchKey="customerEmail"
      manualPagination={true}
      pageCount={pageCount}
      pagination={pagination}
      onPaginationChange={setPagination}
      onSearchChange={setSearch}
    />
  )
}
