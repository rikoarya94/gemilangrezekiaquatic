import * as z from "zod"

export const BreederSchema = z.object({
  name: z.string().min(1, {
    message: "Name is required",
  }),
  country: z.string().optional().or(z.literal("")).nullable(),
  website: z.string().optional().or(z.literal("")).nullable().refine((val) => {
    if (!val) return true
    try {
      new URL(val)
      return true
    } catch {
      return false
    }
  }, {
    message: "Invalid URL format. Website must start with http:// or https://",
  }),
  logo: z.string().optional().or(z.literal("")).nullable(),
  description: z.string().optional().or(z.literal("")).nullable(),
})

export type BreederValues = z.infer<typeof BreederSchema>
