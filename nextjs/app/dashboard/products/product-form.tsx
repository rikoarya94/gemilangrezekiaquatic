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
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ProductSchema, ProductValues } from "@/schemas/product"
import { createProduct, updateProduct } from "@/app/actions/product"
import { SlugInput } from "@/components/slug-input"

interface ProductFormProps {
  initialData?: any /* eslint-disable-line @typescript-eslint/no-explicit-any */
  breeders: { id: string; name: string }[]
}

import * as z from "zod"

export function ProductForm({ initialData, breeders }: ProductFormProps) {
  const router = useRouter()
  const queryClient = useQueryClient()

  const form = useForm<z.infer<typeof ProductSchema>>({
    resolver: zodResolver(ProductSchema) as any /* eslint-disable-line @typescript-eslint/no-explicit-any */,
    defaultValues: initialData
      ? {
          name: initialData.name,
          slug: initialData.slug,
          breederId: initialData.breederId || "",
          description: initialData.description || "",
          scientificName: initialData.scientificName || "",
          origin: initialData.origin || "",
          featured: initialData.featured ?? false,
          published: initialData.published ?? false,
        }
      : {
          name: "",
          slug: "",
          breederId: "",
          description: "",
          scientificName: "",
          origin: "",
          featured: false,
          published: false,
        },
  })

  const mutation = useMutation({
    mutationFn: async (values: ProductValues) => {
      if (initialData) {
        return await updateProduct(initialData.id, values)
      }
      return await createProduct(values)
    },
    onSuccess: async (result) => {
      if (result.success) {
        toast.success(result.success)
        await queryClient.invalidateQueries({ queryKey: ["products"] })
        router.refresh()
        router.push("/dashboard/products")
      } else {
        toast.error(result.error)
      }
    },
    onError: () => {
      toast.error("Something went wrong")
    },
  })

  const onSubmit = (values: ProductValues) => {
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
              <FormLabel>Product Name</FormLabel>
              <FormControl>
                <Input placeholder="E.g., Dainichi Showa Super" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="slug"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Slug</FormLabel>
              <FormControl>
                <SlugInput 
                  placeholder="dainichi-showa-super" 
                  sourceName="name"
                  {...field} 
                />
              </FormControl>
              <FormDescription>
                The URL-friendly version of the product name.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="breederId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Breeder (Optional)</FormLabel>
                <Select 
                  onValueChange={field.onChange} 
                  value={field.value || ""}
                  defaultValue={field.value || ""}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a breeder" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="none_selected">None</SelectItem>
                    {breeders.map((breeder) => (
                      <SelectItem key={breeder.id} value={breeder.id}>
                        {breeder.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="scientificName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Scientific Name</FormLabel>
                <FormControl>
                  <Input placeholder="E.g., Cyprinus rubrofuscus" {...field} value={field.value || ""} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="origin"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Origin</FormLabel>
                <FormControl>
                  <Input placeholder="E.g., Niigata, Japan" {...field} value={field.value || ""} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="Write product specifications and details..." 
                  rows={6} 
                  {...field} 
                  value={field.value || ""} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="featured"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                <div className="space-y-0.5">
                  <FormLabel className="text-base">Featured</FormLabel>
                  <FormDescription>
                    Feature this product on homepage.
                  </FormDescription>
                </div>
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="published"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                <div className="space-y-0.5">
                  <FormLabel className="text-base">Published</FormLabel>
                  <FormDescription>
                    Make this product visible in catalog.
                  </FormDescription>
                </div>
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
              </FormItem>
            )}
          />
        </div>

        <div className="flex gap-4">
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {initialData ? "Update Product" : "Create Product"}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push("/dashboard/products")}
          >
            Cancel
          </Button>
        </div>
      </form>
    </Form>
  )
}
