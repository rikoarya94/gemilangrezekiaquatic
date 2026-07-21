"use client"

import Link from "next/link"
import Image from "next/image"
import { MoreHorizontal, Edit, Trash } from "lucide-react"
import { ColumnDef } from "@tanstack/react-table"
import { FishGender, FishStatus } from "@prisma/client"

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

export interface Fish {
  id: string
  code: string
  name: string | null
  gender: FishGender
  size: number | null
  age: number | null
  price: number
  stock: number
  status: FishStatus
  featured: boolean
  productId: string
  bloodlineId: string | null
  product: {
    name: string
  }
  bloodline: {
    name: string
  } | null
  images: {
    url: string
    featured: boolean
  }[]
}

const statusVariants: Record<FishStatus, "default" | "secondary" | "destructive" | "outline"> = {
  [FishStatus.AVAILABLE]: "default",
  [FishStatus.RESERVED]: "secondary",
  [FishStatus.SOLD]: "destructive",
}

export const getFishColumns = (onDelete: (id: string) => void): ColumnDef<Fish, unknown>[] => [
  {
    id: "thumbnail",
    header: "Image",
    cell: ({ row }) => {
      const images = row.original.images
      const featuredImage = images.find(img => img.featured) || images[0]
      
      return (
        <div className="relative h-10 w-16 overflow-hidden rounded-md border bg-muted flex items-center justify-center">
          {featuredImage ? (
            <Image
              src={featuredImage.url}
              alt={row.original.code}
              className="h-full w-full object-cover"
              width={64}
              height={40}
            />
          ) : (
            <span className="text-[10px] text-muted-foreground uppercase font-semibold">No Img</span>
          )}
        </div>
      )
    },
  },
  {
    accessorKey: "code",
    header: "Code",
    cell: ({ row }) => <code className="text-xs font-semibold">{row.original.code}</code>,
  },
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => row.original.name || "-",
  },
  {
    accessorKey: "product.name",
    header: "Product",
    cell: ({ row }) => row.original.product?.name || "-",
  },
  {
    accessorKey: "gender",
    header: "Gender",
    cell: ({ row }) => {
      const gender = row.original.gender
      return (
        <Badge variant="outline">
          {gender}
        </Badge>
      )
    },
  },
  {
    accessorKey: "size",
    header: "Size (cm)",
    cell: ({ row }) => row.original.size ? `${row.original.size} cm` : "-",
  },
  {
    accessorKey: "price",
    header: "Price",
    cell: ({ row }) => {
      const price = row.original.price
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(price)
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.original.status
      return (
        <Badge variant={statusVariants[status] || "default"}>
          {status}
        </Badge>
      )
    },
  },
  {
    accessorKey: "stock",
    header: "Stock",
    cell: ({ row }) => row.original.stock,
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
    id: "actions",
    cell: ({ row }) => {
      const fish = row.original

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
                  <Link href={`/dashboard/fishes/${fish.id}/edit`}>
                    <Edit className="mr-2 h-4 w-4" />
                    Edit
                  </Link>
                }
              />
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive"
                onClick={() => onDelete(fish.id)}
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
