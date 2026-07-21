// app/actions/article.ts (Potongan Implementasi Upload & Hapus)
"use server"

import * as z from "zod"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { ArticleSchema } from "@/schemas/article"
import { revalidatePath } from "next/cache"
import { Prisma } from "@prisma/client"
import { uploadImage, deleteImage } from "@/lib/upload"

export interface GetArticlesParams {
  pageIndex?: number
  pageSize?: number
  search?: string
}

export const getArticles = async (params?: GetArticlesParams) => {
  const pageIndex = params?.pageIndex ?? 0
  const pageSize = params?.pageSize ?? 10
  const search = params?.search ?? ""

  try {
    const where = search
      ? {
          title: {
            contains: search,
          },
        }
      : {}

    const [articles, total] = await Promise.all([
      prisma.article.findMany({
        where,
        orderBy: {
          createdAt: "desc",
        },
        include: {
          author: {
            select: {
              name: true,
            },
          },
        },
        skip: pageIndex * pageSize,
        take: pageSize,
      }),
      prisma.article.count({ where }),
    ])
    
    return { 
      data: articles, 
      total, 
      pageCount: Math.ceil(total / pageSize) 
    }
  } catch (error) {
    console.error(error)
    return { data: [], total: 0, pageCount: 0 }
  }
}

export const createArticle = async (values: z.infer<typeof ArticleSchema>) => {
  const session = await auth()

  if (!session?.user) {
    return { error: "Unauthorized" }
  }

  const validatedFields = ArticleSchema.safeParse(values)
  if (!validatedFields.success) {
    return { error: "Invalid fields!" }
  }

  const { title, content, slug, published, image } = validatedFields.data

  let imagePath: string | null = null
  if (image) {
    try {
      // Mengubah base64 dan menyimpannya ke folder public/uploads
      imagePath = await uploadImage(image, session.user.id!, null, "articles")
    } catch {
      return { error: "Failed to upload image!" }
    }
  }

  try {
    await prisma.article.create({
      data: {
        title,
        content,
        slug,
        published,
        image: imagePath,
        authorId: session.user.id!,
      },
    })

    revalidatePath("/dashboard/articles")
    return { success: "Article created!" }
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      // Bersihkan file biner di server jika query database gagal
      if (imagePath) await deleteImage(imagePath)
      return { error: "Slug already exists!" }
    }
    if (imagePath) await deleteImage(imagePath)
    return { error: "Something went wrong!" }
  }
}

export const updateArticle = async (id: string, values: z.infer<typeof ArticleSchema>) => {
  const session = await auth()

  if (!session?.user) {
    return { error: "Unauthorized" }
  }

  const validatedFields = ArticleSchema.safeParse(values)
  if (!validatedFields.success) {
    return { error: "Invalid fields!" }
  }

  const { title, content, slug, published, image } = validatedFields.data

  try {
    const existingArticle = await prisma.article.findUnique({
      where: { id }
    })

    if (!existingArticle) {
      return { error: "Article not found!" }
    }

    let imagePath = existingArticle.image
    if (image !== undefined) {
      if (image) {
        // uploadImage akan otomatis menghapus gambar lama (existingArticle.image) saat mengunggah gambar baru
        imagePath = await uploadImage(image, session.user.id!, existingArticle.image, "articles")
      } else {
        // Jika gambar dihapus dari form, hapus file fisiknya dari server
        if (existingArticle.image) {
          await deleteImage(existingArticle.image)
        }
        imagePath = null
      }
    }

    await prisma.article.update({
      where: { id },
      data: {
        title,
        content,
        slug,
        published,
        image: imagePath,
      },
    })

    revalidatePath("/dashboard/articles")
    return { success: "Article updated!" }
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { error: "Slug already exists!" }
    }
    return { error: "Something went wrong!" }
  }
}

export const deleteArticle = async (id: string) => {
  const session = await auth()

  if (!session?.user) {
    return { error: "Unauthorized" }
  }

  try {
    const existingArticle = await prisma.article.findUnique({
      where: { id }
    })

    // Pastikan file gambar terhapus dari file system saat record artikel dihapus
    if (existingArticle?.image) {
      await deleteImage(existingArticle.image)
    }

    await prisma.article.delete({
      where: { id },
    })

    revalidatePath("/dashboard/articles")
    return { success: "Article deleted!" }
  } catch {
    return { error: "Something went wrong!" }
  }
}
