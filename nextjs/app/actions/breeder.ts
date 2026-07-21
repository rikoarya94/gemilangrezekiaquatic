"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { BreederSchema, BreederValues } from "@/schemas/breeder"
import { revalidatePath } from "next/cache"
import { uploadImage, deleteImage } from "@/lib/upload"

export interface GetBreedersParams {
  pageIndex?: number
  pageSize?: number
  search?: string
}

export const getBreeders = async (params?: GetBreedersParams) => {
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

    const [breeders, total] = await Promise.all([
      prisma.breeder.findMany({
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
      prisma.breeder.count({ where }),
    ])

    return { 
      data: breeders, 
      total, 
      pageCount: Math.ceil(total / pageSize) 
    }
  } catch (error) {
    console.error(error)
    return { data: [], total: 0, pageCount: 0 }
  }
}

export const getBreederById = async (id: string) => {
  try {
    const breeder = await prisma.breeder.findUnique({
      where: { id },
    })
    return breeder
  } catch {
    return null
  }
}

export const createBreeder = async (values: BreederValues) => {
  const session = await auth()

  if (!session?.user) {
    return { error: "Unauthorized" }
  }

  const validatedFields = BreederSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: "Invalid fields!" }
  }

  const { name, country, website, logo, description } = validatedFields.data

  let logoPath: string | null = null
  if (logo) {
    try {
      logoPath = await uploadImage(logo, session.user.id!, null, "breeders")
    } catch {
      return { error: "Failed to upload logo!" }
    }
  }

  try {
    await prisma.breeder.create({
      data: {
        name,
        country: country || null,
        website: website || null,
        logo: logoPath,
        description: description || null,
      },
    })

    revalidatePath("/dashboard/breeders")
    return { success: "Breeder created!" }
  } catch (error) {
    if (logoPath) await deleteImage(logoPath)
    return { error: "Something went wrong!" }
  }
}

export const updateBreeder = async (id: string, values: BreederValues) => {
  const session = await auth()

  if (!session?.user) {
    return { error: "Unauthorized" }
  }

  const validatedFields = BreederSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: "Invalid fields!" }
  }

  const { name, country, website, logo, description } = validatedFields.data

  try {
    const existingBreeder = await prisma.breeder.findUnique({
      where: { id }
    })

    if (!existingBreeder) {
      return { error: "Breeder not found!" }
    }

    let logoPath = existingBreeder.logo
    if (logo !== undefined) {
      if (logo) {
        logoPath = await uploadImage(logo, session.user.id!, existingBreeder.logo, "breeders")
      } else {
        if (existingBreeder.logo) {
          await deleteImage(existingBreeder.logo)
        }
        logoPath = null
      }
    }

    await prisma.breeder.update({
      where: { id },
      data: {
        name,
        country: country || null,
        website: website || null,
        logo: logoPath,
        description: description || null,
      },
    })

    revalidatePath("/dashboard/breeders")
    return { success: "Breeder updated!" }
  } catch (error) {
    return { error: "Something went wrong!" }
  }
}

export const deleteBreeder = async (id: string) => {
  const session = await auth()

  if (!session?.user) {
    return { error: "Unauthorized" }
  }

  try {
    const breeder = await prisma.breeder.findUnique({
      where: { id },
      include: {
        _count: {
          select: { products: true }
        }
      }
    })

    if (!breeder) {
      return { error: "Breeder not found!" }
    }

    if (breeder._count.products > 0) {
      return { error: "Cannot delete breeder with associated products!" }
    }

    if (breeder.logo) {
      await deleteImage(breeder.logo)
    }

    await prisma.breeder.delete({
      where: { id },
    })

    revalidatePath("/dashboard/breeders")
    return { success: "Breeder deleted!" }
  } catch {
    return { error: "Something went wrong!" }
  }
}
