"use client"

import Link from "next/link"
import { MoreHorizontal, Edit, Trash } from "lucide-react"
import { ColumnDef } from "@tanstack/react-table"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export interface Product {
  id: string
  name: string
  slug: string
  breederId: string | null
  description: string | null
  scientificName: string | null
  origin: string | null
  featured: boolean
  published: boolean
  breeder: {
    name: string
  } | null
  _count: {
    fishes: number
  }
}

export const getProductColumns = (onDelete: (id: string) => void): ColumnDef<Product, unknown>[] => [
  {
    accessorKey: "name",
    header: "Category Name",
    cell: ({ row }) => (
      <div className="flex flex-col">
        <span className="font-medium text-zinc-900 dark:text-foreground transition-colors duration-500">
          {row.original.name}
        </span>
        {row.original.scientificName && (
          <span className="text-xs text-muted-foreground italic">
            {row.original.scientificName}
          </span>
        )}
      </div>
    ),
  },
  {
    accessorKey: "slug",
    header: "Slug",
    cell: ({ row }) => <code className="text-xs">{row.original.slug}</code>,
  },
  {
    accessorKey: "breeder.name",
    header: "Breeder",
    cell: ({ row }) => row.original.breeder?.name || "-",
  },
  {
    accessorKey: "origin",
    header: "Origin",
    cell: ({ row }) => row.original.origin || "-",
  },
  {
    accessorKey: "featured",
    header: "Featured",
    cell: ({ row }) => (
      <Badge variant={row.original.featured ? "default" : "secondary"}>
        {row.original.featured ? "Yes" : "No"}
      </Badge>
    ),
  },
  {
    accessorKey: "published",
    header: "Published",
    cell: ({ row }) => (
      <Badge variant={row.original.published ? "default" : "secondary"}>
        {row.original.published ? "Published" : "Draft"}
      </Badge>
    ),
  },
  {
    accessorKey: "_count.fishes",
    header: "Fishes",
    cell: ({ row }) => row.original._count?.fishes ?? 0,
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const product = row.original

      return (
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            }
          />
          <DropdownMenuContent align="end">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem
                render={
                  <Link href={`/dashboard/products/${product.id}/edit`}>
                    <Edit className="mr-2 h-4 w-4" />
                    Edit
                  </Link>
                }
              />
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive"
                onClick={() => onDelete(product.id)}
              >
                <Trash className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]
