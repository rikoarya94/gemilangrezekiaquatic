"use client"

import { useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { CameraIcon, Loader2, Trash2Icon } from "lucide-react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useRef } from "react"
import Image from "next/image"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
// eslint-disable-next-line @typescript-eslint/no-unused-vars
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { BreederSchema, BreederValues } from "@/schemas/breeder"
import { createBreeder, updateBreeder } from "@/app/actions/breeder"

interface BreederFormProps {
  initialData?: BreederValues & { id: string }
}

export function BreederForm({ initialData }: BreederFormProps) {
  const router = useRouter()
  const queryClient = useQueryClient()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const form = useForm<BreederValues>({
    resolver: zodResolver(BreederSchema),
    defaultValues: initialData || {
      name: "",
      country: "",
      website: "",
      description: "",
      logo: "",
    },
  })

  const watchedLogo = useWatch({
    control: form.control,
    name: "logo",
  })

  const mutation = useMutation({
    mutationFn: async (values: BreederValues) => {
      if (initialData) {
        return await updateBreeder(initialData.id, values)
      }
      return await createBreeder(values)
    },
    onSuccess: async (result) => {
      if (result.success) {
        toast.success(result.success)
        await queryClient.invalidateQueries({ queryKey: ["breeders"] })
        router.refresh()
        router.push("/dashboard/breeders")
      } else {
        toast.error(result.error)
      }
    },
    onError: () => {
      toast.error("Something went wrong")
    },
  })

  const onSubmit = (values: BreederValues) => {
    mutation.mutate(values)
  }

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 1024 * 1024 * 2) {
        form.setError("logo", {
          type: "manual",
          message: "Logo size must be less than 2MB",
        })
        form.setValue("logo", "", { shouldDirty: true })
        if (fileInputRef.current) {
          fileInputRef.current.value = ""
        }
        return
      }

      form.clearErrors("logo")

      const reader = new FileReader()
      reader.onloadend = () => {
        form.setValue("logo", reader.result as string, { shouldDirty: true })
      }
      reader.readAsDataURL(file)
    }
  }

  const removeLogo = () => {
    form.setValue("logo", "", { shouldDirty: true })
    form.clearErrors("logo")
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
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
              <FormLabel>Breeder Name</FormLabel>
              <FormControl>
                <Input placeholder="E.g., Dainichi Koi Farm" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="country"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Country</FormLabel>
                <FormControl>
                  <Input placeholder="E.g., Japan, Indonesia" {...field} value={field.value || ""} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="website"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Website URL</FormLabel>
                <FormControl>
                  <Input placeholder="https://dainichikoifarm.com" {...field} value={field.value || ""} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="logo"
          render={() => (
            <FormItem className="space-y-4">
              <FormLabel>Breeder Logo</FormLabel>
              <div className="flex items-center gap-6">
                <div className="relative h-24 w-24 overflow-hidden rounded-full border bg-muted flex items-center justify-center">
                  {watchedLogo ? (
                    <Image
                      src={watchedLogo}
                      alt="Logo Preview"
                      className="h-full w-full object-cover"
                      width={100}
                      height={100}
                    />
                  ) : (
                    <span className="text-xs text-muted-foreground">No logo</span>
                  )}
                </div>
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <CameraIcon className="mr-2 h-4 w-4" />
                      Choose Logo
                    </Button>
                    {watchedLogo && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:bg-destructive/10"
                        onClick={removeLogo}
                      >
                        <Trash2Icon className="mr-2 h-4 w-4" />
                        Remove
                      </Button>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    JPG, PNG or WebP. Max 2MB.
                  </p>
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    ref={fileInputRef}
                    onChange={handleLogoChange}
                  />
                </div>
              </div>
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
                  placeholder="Write breeder background or achievements..." 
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
            {initialData ? "Update Breeder" : "Create Breeder"}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push("/dashboard/breeders")}
          >
            Cancel
          </Button>
        </div>
      </form>
    </Form>
  )
}
