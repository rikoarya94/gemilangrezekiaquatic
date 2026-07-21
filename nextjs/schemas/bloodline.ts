import * as z from "zod"

export const BloodlineSchema = z.object({
  name: z.string().min(1, {
    message: "Name is required",
  }),
  country: z.string().optional().or(z.literal("")).nullable(),
  description: z.string().optional().or(z.literal("")).nullable(),
})

export type BloodlineValues = z.infer<typeof BloodlineSchema>
