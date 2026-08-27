"use client"

import Link from "next/link"
import Image from "next/image"
import { MoreHorizontal, Edit, Trash, Globe } from "lucide-react"
import { ColumnDef } from "@tanstack/react-table"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export interface Breeder {
  id: string
  name: string
  country: string | null
  website: string | null
  logo: string | null
  description: string | null
  createdAt: Date
  _count: {
    products: number
  }
}

export const getBreederColumns = (onDelete: (id: string) => void): ColumnDef<Breeder, unknown>[] => [
  {
    accessorKey: "logo",
    header: "Logo",
    cell: ({ row }) => {
      const logo = row.original.logo
      return (
        <div className="relative h-10 w-10 overflow-hidden rounded-full border bg-muted flex items-center justify-center">
          {logo ? (
            <Image
              src={logo}
              alt={row.original.name}
              className="h-full w-full object-cover"
              width={40}
              height={40}
            />
          ) : (
            <span className="text-xs font-bold uppercase text-muted-foreground">
              {row.original.name.substring(0, 2)}
            </span>
          )}
        </div>
      )
    },
  },
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => (
      <span className="font-medium text-zinc-900 dark:text-foreground transition-colors duration-500">
        {row.original.name}
      </span>
    ),
  },
  {
    accessorKey: "country",
    header: "Country",
    cell: ({ row }) => row.original.country || "-",
  },
  {
    accessorKey: "website",
    header: "Website",
    cell: ({ row }) => {
      const website = row.original.website
      if (!website) return "-"
      return (
        <a 
          href={website} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="inline-flex items-center text-xs text-blue-600 hover:underline gap-1"
        >
          <Globe className="h-3 w-3" />
          Visit Site
        </a>
      )
    },
  },
  {
    accessorKey: "_count.products",
    header: "Categories Count",
    cell: ({ row }) => row.original._count?.products ?? 0,
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const breeder = row.original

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
                  <Link href={`/dashboard/breeders/${breeder.id}/edit`}>
                    <Edit className="mr-2 h-4 w-4" />
                    Edit
                  </Link>
                }
              />
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive"
                onClick={() => onDelete(breeder.id)}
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
