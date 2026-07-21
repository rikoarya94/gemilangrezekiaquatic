import * as z from "zod"

export const ProductSchema = z.object({
  name: z.string().min(1, {
    message: "Name is required",
  }),
  slug: z.string().min(1, {
    message: "Slug is required",
  }).regex(/^[a-z0-9-]+$/, {
    message: "Slug must only contain lowercase letters, numbers, and hyphens",
  }),
  breederId: z.string().optional().or(z.literal("")).nullable(),
  description: z.string().optional().or(z.literal("")).nullable(),
  scientificName: z.string().optional().or(z.literal("")).nullable(),
  origin: z.string().optional().or(z.literal("")).nullable(),
  featured: z.boolean().default(false),
  published: z.boolean().default(false),
})

export type ProductValues = z.infer<typeof ProductSchema>
