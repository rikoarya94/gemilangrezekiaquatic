"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { ProductSchema, ProductValues } from "@/schemas/product"
import { revalidatePath } from "next/cache"
import { Prisma } from "@prisma/client"

export interface GetProductsParams {
  pageIndex?: number
  pageSize?: number
  search?: string
}

export const getProducts = async (params?: GetProductsParams) => {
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

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: {
          breeder: {
            select: { name: true }
          },
          _count: {
            select: { fishes: true }
          }
        },
        orderBy: {
          createdAt: "desc",
        },
        skip: pageIndex * pageSize,
        take: pageSize,
      }),
      prisma.product.count({ where }),
    ])

    return { 
      data: products, 
      total, 
      pageCount: Math.ceil(total / pageSize) 
    }
  } catch (error) {
    console.error(error)
    return { data: [], total: 0, pageCount: 0 }
  }
}

export const createProduct = async (values: ProductValues) => {
  const session = await auth()

  if (!session?.user) {
    return { error: "Unauthorized" }
  }

  const validatedFields = ProductSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: "Invalid fields!" }
  }

  const { name, slug, breederId, description, scientificName, origin, featured, published } = validatedFields.data

  const normalizedBreederId = breederId === "none_selected" || !breederId ? null : breederId

  try {
    const existingSlug = await prisma.product.findUnique({
      where: { slug },
    })
    if (existingSlug) {
      return { error: "Slug already exists!" }
    }

    await prisma.product.create({
      data: {
        name,
        slug,
        breederId: normalizedBreederId,
        description: description || null,
        scientificName: scientificName || null,
        origin: origin || null,
        featured,
        published,
      },
    })

    revalidatePath("/dashboard/products")
    return { success: "Product created!" }
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { error: "Slug already exists!" }
    }
    return { error: "Something went wrong!" }
  }
}

export const updateProduct = async (id: string, values: ProductValues) => {
  const session = await auth()

  if (!session?.user) {
    return { error: "Unauthorized" }
  }

  const validatedFields = ProductSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: "Invalid fields!" }
  }

  const { name, slug, breederId, description, scientificName, origin, featured, published } = validatedFields.data

  const normalizedBreederId = breederId === "none_selected" || !breederId ? null : breederId

  try {
    const existingSlug = await prisma.product.findUnique({
      where: { slug },
    })
    if (existingSlug && existingSlug.id !== id) {
      return { error: "Slug already exists on another product!" }
    }

    await prisma.product.update({
      where: { id },
      data: {
        name,
        slug,
        breederId: normalizedBreederId,
        description: description || null,
        scientificName: scientificName || null,
        origin: origin || null,
        featured,
        published,
      },
    })

    revalidatePath("/dashboard/products")
    return { success: "Product updated!" }
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { error: "Slug already exists!" }
    }
    return { error: "Something went wrong!" }
  }
}

export const deleteProduct = async (id: string) => {
  const session = await auth()

  if (!session?.user) {
    return { error: "Unauthorized" }
  }

  try {
    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        _count: {
          select: { fishes: true }
        }
      }
    })

    if (!product) {
      return { error: "Product not found!" }
    }

    if (product._count.fishes > 0) {
      return { error: "Cannot delete product with associated fishes!" }
    }

    await prisma.product.delete({
      where: { id },
    })

    revalidatePath("/dashboard/products")
    return { success: "Product deleted!" }
  } catch {
    return { error: "Something went wrong!" }
  }
}
