"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { BloodlineSchema, BloodlineValues } from "@/schemas/bloodline"
import { revalidatePath } from "next/cache"

export interface GetBloodlinesParams {
  pageIndex?: number
  pageSize?: number
  search?: string
}

export const getBloodlines = async (params?: GetBloodlinesParams) => {
  const pageIndex = params?.pageIndex ?? 0
  const pageSize = params?.pageSize ?? 10
  const search = params?.search ?? ""

  try {
    const where = search
      ? {
          name: {
            contains: search,
          },
        }
      : {}

    const [bloodlines, total] = await Promise.all([
      prisma.bloodline.findMany({
        where,
        include: {
          _count: {
            select: { products: true }
          }
        },
        orderBy: {
          createdAt: "desc",
        },
        skip: pageIndex * pageSize,
        take: pageSize,
      }),
      prisma.bloodline.count({ where }),
    ])

    return { 
      data: bloodlines, 
      total, 
      pageCount: Math.ceil(total / pageSize) 
    }
  } catch (error) {
    console.error(error)
    return { data: [], total: 0, pageCount: 0 }
  }
}

export const getBloodlineById = async (id: string) => {
  try {
    const bloodline = await prisma.bloodline.findUnique({
      where: { id },
    })
    return bloodline
  } catch {
    return null
  }
}

export const createBloodline = async (values: BloodlineValues) => {
  const session = await auth()

  if (!session?.user) {
    return { error: "Unauthorized" }
  }

  const validatedFields = BloodlineSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: "Invalid fields!" }
  }

  const { name, country, description } = validatedFields.data

  try {
    await prisma.bloodline.create({
      data: {
        name,
        country: country || null,
        description: description || null,
      },
    })

    revalidatePath("/dashboard/bloodlines")
    return { success: "Bloodline created!" }
  } catch (error) {
    return { error: "Something went wrong!" }
  }
}

export const updateBloodline = async (id: string, values: BloodlineValues) => {
  const session = await auth()

  if (!session?.user) {
    return { error: "Unauthorized" }
  }

  const validatedFields = BloodlineSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: "Invalid fields!" }
  }

  const { name, country, description } = validatedFields.data

  try {
    await prisma.bloodline.update({
      where: { id },
      data: {
        name,
        country: country || null,
        description: description || null,
      },
    })

    revalidatePath("/dashboard/bloodlines")
    return { success: "Bloodline updated!" }
  } catch (error) {
    return { error: "Something went wrong!" }
  }
}

export const deleteBloodline = async (id: string) => {
  const session = await auth()

  if (!session?.user) {
    return { error: "Unauthorized" }
  }

  try {
    const bloodline = await prisma.bloodline.findUnique({
      where: { id },
      include: {
        _count: {
          select: { products: true }
        }
      }
    })

    if (!bloodline) {
      return { error: "Bloodline not found!" }
    }

    if (bloodline._count.products > 0) {
      return { error: "Cannot delete bloodline with associated products!" }
    }

    await prisma.bloodline.delete({
      where: { id },
    })

    revalidatePath("/dashboard/bloodlines")
    return { success: "Bloodline deleted!" }
  } catch {
    return { error: "Something went wrong!" }
  }
}
