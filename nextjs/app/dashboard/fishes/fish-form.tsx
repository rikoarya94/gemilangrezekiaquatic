"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Loader2 } from "lucide-react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { FishGender, FishStatus } from "@prisma/client"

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
import { FishSchema, FishValues } from "@/schemas/fish"
import { createFish, updateFish } from "@/app/actions/fish"
import * as z from "zod"

interface FishFormProps {
  initialData?: any /* eslint-disable-line @typescript-eslint/no-explicit-any */
  products: { id: string; name: string }[]
  bloodlines: { id: string; name: string }[]
}

export function FishForm({ initialData, products, bloodlines }: FishFormProps) {
  const router = useRouter()
  const queryClient = useQueryClient()

  const form = useForm<z.infer<typeof FishSchema>>({
    resolver: zodResolver(FishSchema) as any /* eslint-disable-line @typescript-eslint/no-explicit-any */,
    defaultValues: initialData
      ? {
          productId: initialData.productId,
          bloodlineId: initialData.bloodlineId || "",
          code: initialData.code,
          name: initialData.name || "",
          gender: initialData.gender,
          size: initialData.size || 0,
          age: initialData.age || 0,
          price: initialData.price,
          stock: initialData.stock ?? 1,
          status: initialData.status,
          featured: initialData.featured ?? false,
          description: initialData.description || "",
        }
      : {
          productId: "",
          bloodlineId: "",
          code: "",
          name: "",
          gender: FishGender.UNKNOWN,
          size: 0,
          age: 0,
          price: 0,
          stock: 1,
          status: FishStatus.AVAILABLE,
          featured: false,
          description: "",
        },
  })

  const mutation = useMutation({
    mutationFn: async (values: FishValues) => {
      if (initialData) {
        return await updateFish(initialData.id, values)
      }
      return await createFish(values)
    },
    onSuccess: async (result) => {
      if (result.success) {
        toast.success(result.success)
        await queryClient.invalidateQueries({ queryKey: ["fishes"] })
        router.refresh()
        // If it's a create, let's redirect to the edit page so they can upload media and certs!
        if (!initialData && (result as any /* eslint-disable-line @typescript-eslint/no-explicit-any */).data?.id) {
          router.push(`/dashboard/fishes/${(result as any /* eslint-disable-line @typescript-eslint/no-explicit-any */).data.id}/edit`)
        } else {
          router.push("/dashboard/fishes")
        }
      } else {
        toast.error(result.error)
      }
    },
    onError: () => {
      toast.error("Something went wrong")
    },
  })

  const onSubmit = (values: FishValues) => {
    mutation.mutate(values)
  }

  const isLoading = mutation.isPending

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 max-w-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="code"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Fish Code (Unique)</FormLabel>
                <FormControl>
                  <Input placeholder="E.g., KOI-001" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Fish Name (Optional)</FormLabel>
                <FormControl>
                  <Input placeholder="E.g., Dainichi Dainamik" {...field} value={field.value || ""} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="productId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Product Catalog</FormLabel>
                <Select 
                  onValueChange={field.onChange} 
                  value={field.value}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a product" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {products.map((product) => (
                      <SelectItem key={product.id} value={product.id}>
                        {product.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="bloodlineId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Bloodline (Optional)</FormLabel>
                <Select 
                  onValueChange={field.onChange} 
                  value={field.value || ""}
                  defaultValue={field.value || ""}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a bloodline" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="none_selected">None</SelectItem>
                    {bloodlines.map((bloodline) => (
                      <SelectItem key={bloodline.id} value={bloodline.id}>
                        {bloodline.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FormField
            control={form.control}
            name="gender"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Gender</FormLabel>
                <Select 
                  onValueChange={field.onChange} 
                  value={field.value}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value={FishGender.MALE}>Male</SelectItem>
                    <SelectItem value={FishGender.FEMALE}>Female</SelectItem>
                    <SelectItem value={FishGender.UNKNOWN}>Unknown</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="size"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Size (cm)</FormLabel>
                <FormControl>
                  <Input 
                    type="number" 
                    step="0.1" 
                    placeholder="E.g., 45.5" 
                    value={field.value === 0 || isNaN(field.value!) ? "" : field.value!}
                    onChange={(e) => field.onChange(isNaN(e.target.valueAsNumber) ? 0 : e.target.valueAsNumber)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="age"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Age (Months/Years)</FormLabel>
                <FormControl>
                  <Input 
                    type="number" 
                    step="1" 
                    placeholder="E.g., 18" 
                    value={field.value === 0 || isNaN(field.value!) ? "" : field.value!}
                    onChange={(e) => field.onChange(isNaN(e.target.valueAsNumber) ? 0 : e.target.valueAsNumber)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FormField
            control={form.control}
            name="price"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Price (IDR)</FormLabel>
                <FormControl>
                  <Input 
                    type="number" 
                    placeholder="E.g., 15000000" 
                    value={field.value === 0 || isNaN(field.value) ? "" : field.value}
                    onChange={(e) => field.onChange(isNaN(e.target.valueAsNumber) ? 0 : e.target.valueAsNumber)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="stock"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Stock</FormLabel>
                <FormControl>
                  <Input 
                    type="number" 
                    placeholder="1" 
                    value={field.value === 0 || isNaN(field.value) ? "" : field.value}
                    onChange={(e) => field.onChange(isNaN(e.target.valueAsNumber) ? 0 : e.target.valueAsNumber)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="status"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Status</FormLabel>
                <Select 
                  onValueChange={field.onChange} 
                  value={field.value}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value={FishStatus.AVAILABLE}>Available</SelectItem>
                    <SelectItem value={FishStatus.RESERVED}>Reserved</SelectItem>
                    <SelectItem value={FishStatus.SOLD}>Sold</SelectItem>
                  </SelectContent>
                </Select>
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
                  placeholder="Describe fish quality, body shape, pattern details..." 
                  rows={6} 
                  {...field} 
                  value={field.value || ""} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="featured"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <FormLabel className="text-base">Featured Fish</FormLabel>
                <FormDescription>
                  Display this fish prominently on the homepage/slider.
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

        <div className="flex gap-4">
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {initialData ? "Update Details" : "Create Fish & Continue to Media"}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push("/dashboard/fishes")}
          >
            Cancel
          </Button>
        </div>
      </form>
    </Form>
  )
}
