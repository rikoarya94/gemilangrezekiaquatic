"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Loader2 } from "lucide-react"
import { useMutation, useQueryClient } from "@tanstack/react-query"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { BloodlineSchema, BloodlineValues } from "@/schemas/bloodline"
import { createBloodline, updateBloodline } from "@/app/actions/bloodline"

interface BloodlineFormProps {
  initialData?: BloodlineValues & { id: string }
}

export function BloodlineForm({ initialData }: BloodlineFormProps) {
  const router = useRouter()
  const queryClient = useQueryClient()

  const form = useForm<BloodlineValues>({
    resolver: zodResolver(BloodlineSchema),
    defaultValues: initialData || {
      name: "",
      country: "",
      description: "",
    },
  })

  const mutation = useMutation({
    mutationFn: async (values: BloodlineValues) => {
      if (initialData) {
        return await updateBloodline(initialData.id, values)
      }
      return await createBloodline(values)
    },
    onSuccess: async (result) => {
      if (result.success) {
        toast.success(result.success)
        await queryClient.invalidateQueries({ queryKey: ["bloodlines"] })
        router.refresh()
        router.push("/dashboard/bloodlines")
      } else {
        toast.error(result.error)
      }
    },
    onError: () => {
      toast.error("Something went wrong")
    },
  })

  const onSubmit = (values: BloodlineValues) => {
    mutation.mutate(values)
  }

  const isLoading = mutation.isPending

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 max-w-2xl">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Bloodline Name</FormLabel>
              <FormControl>
                <Input placeholder="E.g., Dainichi Showa, Sakai Sanke" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="country"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Country of Origin</FormLabel>
              <FormControl>
                <Input placeholder="E.g., Japan" {...field} value={field.value || ""} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="Write bloodline description or characteristics..." 
                  rows={6} 
                  {...field} 
                  value={field.value || ""} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex gap-4">
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {initialData ? "Update Bloodline" : "Create Bloodline"}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push("/dashboard/bloodlines")}
          >
            Cancel
          </Button>
        </div>
      </form>
    </Form>
  )
}
