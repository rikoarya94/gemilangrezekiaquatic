"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { UserSchema, UserValues } from "@/schemas/user"
import { revalidatePath } from "next/cache"
import { Prisma } from "@prisma/client"
import * as bcrypt from "bcryptjs"

export interface GetUsersParams {
  pageIndex?: number
  pageSize?: number
  search?: string
}

export const getUsers = async (params?: GetUsersParams) => {
  const session = await auth()

  if (!session?.user || session.user.role !== "ADMIN") {
    return { data: [], total: 0, pageCount: 0 }
  }

  const pageIndex = params?.pageIndex ?? 0
  const pageSize = params?.pageSize ?? 10
  const search = params?.search ?? ""

  try {
    const where = search
      ? {
          OR: [
            { name: { contains: search } },
            { email: { contains: search } },
          ],
        }
      : {}

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        orderBy: {
          email: "asc",
        },
        skip: pageIndex * pageSize,
        take: pageSize,
      }),
      prisma.user.count({ where }),
    ])

    return { 
      data: users, 
      total, 
      pageCount: Math.ceil(total / pageSize) 
    }
  } catch (error) {
    console.error(error)
    return { data: [], total: 0, pageCount: 0 }
  }
}

export const createUser = async (values: UserValues) => {
  const session = await auth()

  if (!session?.user) {
    return { error: "Unauthorized" }
  }

  if (session.user.role !== "ADMIN") {
    return { error: "Forbidden: Admin access required" }
  }

  const validatedFields = UserSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: "Invalid fields!" }
  }

  const { name, email, password, role } = validatedFields.data

  if (!password || password.trim().length < 6) {
    return { error: "Password must be at least 6 characters long for new users" }
  }

  try {
    const existingUser = await prisma.user.findUnique({
      where: { email },
    })

    if (existingUser) {
      return { error: "Email already in use" }
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role,
      },
    })

    revalidatePath("/dashboard/users")
    return { success: "User created successfully!" }
  } catch {
    return { error: "Something went wrong!" }
  }
}

export const updateUser = async (id: string, values: UserValues) => {
  const session = await auth()

  if (!session?.user) {
    return { error: "Unauthorized" }
  }

  if (session.user.role !== "ADMIN") {
    return { error: "Forbidden: Admin access required" }
  }

  const validatedFields = UserSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: "Invalid fields!" }
  }

  const { name, email, password, role } = validatedFields.data

  try {
    const existingUser = await prisma.user.findUnique({
      where: { email },
    })

    if (existingUser && existingUser.id !== id) {
      return { error: "Email already in use" }
    }

    const updateData: Prisma.UserUpdateInput = {
      name,
      email,
      role,
    }

    if (password && password.trim().length >= 6) {
      updateData.password = await bcrypt.hash(password, 10)
    }

    await prisma.user.update({
      where: { id },
      data: updateData,
    })

    revalidatePath("/dashboard/users")
    return { success: "User updated successfully!" }
  } catch (error) {
    return { error: "Something went wrong!" }
  }
}

export const deleteUser = async (id: string) => {
  const session = await auth()

  if (!session?.user) {
    return { error: "Unauthorized" }
  }

  if (session.user.role !== "ADMIN") {
    return { error: "Forbidden: Admin access required" }
  }

  if (session.user.id === id) {
    return { error: "You cannot delete your own admin account!" }
  }

  try {
    await prisma.user.delete({
      where: { id },
    })

    revalidatePath("/dashboard/users")
    return { success: "User deleted successfully!" }
  } catch {
    return { error: "Something went wrong!" }
  }
}
