import * as z from "zod"
import { FishGender, FishStatus } from "@prisma/client"

export const FishSchema = z.object({
  productId: z.string().min(1, {
    message: "Product is required",
  }),
  bloodlineId: z.string().optional().or(z.literal("")).nullable(),
  code: z.string().min(1, {
    message: "Fish code is required",
  }),
  name: z.string().optional().or(z.literal("")).nullable(),
  gender: z.nativeEnum(FishGender).default(FishGender.UNKNOWN),
  size: z.number().min(0, { message: "Size must be positive" }).optional().or(z.literal(0)).nullable(),
  age: z.number().int().min(0, { message: "Age must be a positive integer" }).optional().or(z.literal(0)).nullable(),
  price: z.number().min(0, {
    message: "Price must be a positive number",
  }),
  stock: z.number().int().min(0, {
    message: "Stock must be a non-negative integer",
  }).default(1),
  status: z.nativeEnum(FishStatus).default(FishStatus.AVAILABLE),
  featured: z.boolean().default(false),
  description: z.string().optional().or(z.literal("")).nullable(),
})

export type FishValues = z.infer<typeof FishSchema>
