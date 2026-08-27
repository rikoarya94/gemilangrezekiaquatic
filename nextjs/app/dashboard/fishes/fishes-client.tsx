"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { PlusIcon, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"

import { Button } from "@/components/ui/button"
import { getFishes, deleteFish } from "@/app/actions/fish"
import { DataTable } from "@/components/data-table"
import { getFishColumns, Fish } from "@/components/columns/fish"

export default function FishesClient() {
  const router = useRouter()
  const queryClient = useQueryClient()

  const { data: fishes = [], isLoading } = useQuery({
    queryKey: ["fishes"],
    queryFn: async () => {
      const data = await getFishes()
      return data as Fish[]
    },
    refetchOnWindowFocus: false,
  })

  const deleteMutation = useMutation({
    mutationFn: deleteFish,
    onSuccess: async (result) => {
      if (result.success) {
        toast.success(result.success)
        await queryClient.invalidateQueries({ queryKey: ["fishes"] })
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

  const columns = getFishColumns(handleDelete)

  return (
    <div className="flex flex-1 flex-col gap-4 py-4 md:gap-6 md:py-6">
      <div className="flex items-center justify-between px-4 lg:px-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Fishes</h1>
          <p className="text-muted-foreground">
            Manage your individual fish stock items, codes, and pricing.
          </p>
        </div>
        <Link href="/dashboard/fishes/create">
          <Button size="sm">
            <PlusIcon className="mr-2 h-4 w-4" />
            Create Fish
          </Button>
        </Link>
      </div>
      
      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      ) : (
        <DataTable 
          data={fishes} 
          columns={columns} 
          enableTabs={false} 
          searchKey="code"
        />
      )}
    </div>
  )
}
