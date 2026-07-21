import * as z from "zod"
import { UserRole } from "@prisma/client"

export const UserSchema = z.object({
  name: z.string().min(1, {
    message: "Name is required",
  }),
  email: z.string().email({
    message: "Invalid email address",
  }),
  password: z.string().min(6, {
    message: "Password must be at least 6 characters",
  }).optional().or(z.literal("")),
  role: z.nativeEnum(UserRole),
})

export type UserValues = z.infer<typeof UserSchema>
