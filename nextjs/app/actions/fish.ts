"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { FishSchema, FishValues } from "@/schemas/fish"
import { revalidatePath } from "next/cache"
import { uploadImage, deleteImage } from "@/lib/upload"
import { Prisma } from "@prisma/client"

export const getFishes = async () => {
  try {
    const fishes = await prisma.fish.findMany({
      include: {
        product: {
          select: { 
            name: true,
            bloodline: { select: { name: true } }
          }
        },
        images: {
          orderBy: { sortOrder: "asc" }
        }
      },
      orderBy: {
        createdAt: "desc",
      },
    })
    return fishes
  } catch {
    return []
  }
}

export const getFishById = async (id: string) => {
  try {
    const fish = await prisma.fish.findUnique({
      where: { id },
      include: {
        product: {
          include: {
            bloodline: true,
            breeder: true
          }
        },
        images: {
          orderBy: { sortOrder: "asc" }
        },
        videos: true,
        certificates: true,
      }
    })
    return fish
  } catch {
    return null
  }
}

export const createFish = async (values: FishValues) => {
  const session = await auth()

  if (!session?.user) {
    return { error: "Unauthorized" }
  }

  const validatedFields = FishSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: "Invalid fields!" }
  }

  const { productId, code, name, gender, size, age, price, stock, status, featured, description } = validatedFields.data

  try {
    const existingCode = await prisma.fish.findUnique({
      where: { code },
    })
    if (existingCode) {
      return { error: "Fish code already exists!" }
    }

    const fish = await prisma.fish.create({
      data: {
        productId,
        code,
        name: name || null,
        gender,
        size: size || null,
        age: age || null,
        price,
        stock,
        status,
        featured,
        description: description || null,
      },
    })

    revalidatePath("/dashboard/fishes")
    return { success: "Fish created!", data: fish }
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { error: "Fish code already exists!" }
    }
    return { error: "Something went wrong!" }
  }
}

export const updateFish = async (id: string, values: FishValues) => {
  const session = await auth()

  if (!session?.user) {
    return { error: "Unauthorized" }
  }

  const validatedFields = FishSchema.safeParse(values)

  if (!validatedFields.success) {
    return { error: "Invalid fields!" }
  }

  const { productId, code, name, gender, size, age, price, stock, status, featured, description } = validatedFields.data

  try {
    const existingCode = await prisma.fish.findUnique({
      where: { code },
    })
    if (existingCode && existingCode.id !== id) {
      return { error: "Fish code already exists on another fish!" }
    }

    await prisma.fish.update({
      where: { id },
      data: {
        productId,
        code,
        name: name || null,
        gender,
        size: size || null,
        age: age || null,
        price,
        stock,
        status,
        featured,
        description: description || null,
      },
    })

    revalidatePath("/dashboard/fishes")
    return { success: "Fish updated!" }
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { error: "Fish code already exists!" }
    }
    return { error: "Something went wrong!" }
  }
}

export const deleteFish = async (id: string) => {
  const session = await auth()

  if (!session?.user) {
    return { error: "Unauthorized" }
  }

  try {
    const fish = await prisma.fish.findUnique({
      where: { id },
      include: {
        images: true,
        certificates: true,
      }
    })

    if (!fish) {
      return { error: "Fish not found!" }
    }

    // Clean up local files
    for (const image of fish.images) {
      if (image.url) await deleteImage(image.url)
    }

    for (const cert of fish.certificates) {
      if (cert.fileUrl) await deleteImage(cert.fileUrl)
    }

    await prisma.fish.delete({
      where: { id },
    })

    revalidatePath("/dashboard/fishes")
    return { success: "Fish deleted!" }
  } catch {
    return { error: "Something went wrong!" }
  }
}

// Sub-actions: Media & Certificates management

export const addFishImage = async (fishId: string, base64: string, featured: boolean = false, sortOrder: number = 0) => {
  const session = await auth()

  if (!session?.user) {
    return { error: "Unauthorized" }
  }

  try {
    const imagePath = await uploadImage(base64, session.user.id!, null, "fishes")

    const newImage = await prisma.fishImage.create({
      data: {
        fishId,
        url: imagePath,
        featured,
        sortOrder,
      }
    })

    revalidatePath(`/dashboard/fishes/${fishId}/edit`)
    return { success: "Image uploaded successfully!", data: newImage }
  } catch {
    return { error: "Failed to upload image!" }
  }
}

import { uploadFile } from "@/lib/upload"

export const addFishImageFile = async (formData: FormData) => {
  const session = await auth()

  if (!session?.user) {
    return { error: "Unauthorized" }
  }

  const file = formData.get("file") as File | null
  const fishId = formData.get("fishId") as string | null
  const featured = formData.get("featured") === "true"
  const sortOrder = parseInt((formData.get("sortOrder") as string) || "0", 10)

  if (!file || !fishId) {
    return { error: "Missing required fields!" }
  }

  try {
    const imagePath = await uploadFile(file, session.user.id!, null, "fishes")

    const newImage = await prisma.fishImage.create({
      data: {
        fishId,
        url: imagePath,
        featured,
        sortOrder,
      }
    })

    revalidatePath(`/dashboard/fishes/${fishId}/edit`)
    return { success: "Image uploaded successfully!", data: newImage }
  } catch {
    return { error: "Failed to upload image!" }
  }
}

export const deleteFishImage = async (id: string, fishId: string) => {
  const session = await auth()

  if (!session?.user) {
    return { error: "Unauthorized" }
  }

  try {
    const image = await prisma.fishImage.findUnique({
      where: { id }
    })

    if (!image) {
      return { error: "Image not found!" }
    }

    if (image.url) {
      await deleteImage(image.url)
    }

    await prisma.fishImage.delete({
      where: { id }
    })

    revalidatePath(`/dashboard/fishes/${fishId}/edit`)
    return { success: "Image deleted successfully!" }
  } catch {
    return { error: "Something went wrong!" }
  }
}

export const addFishVideo = async (fishId: string, url: string, thumbnailBase64?: string) => {
  const session = await auth()

  if (!session?.user) {
    return { error: "Unauthorized" }
  }

  try {
    let thumbnailPath: string | null = null
    if (thumbnailBase64) {
      thumbnailPath = await uploadImage(thumbnailBase64, session.user.id!, null, "fishes")
    }

    const newVideo = await prisma.fishVideo.create({
      data: {
        fishId,
        url,
        thumbnail: thumbnailPath,
      }
    })

    revalidatePath(`/dashboard/fishes/${fishId}/edit`)
    return { success: "Video added successfully!", data: newVideo }
  } catch {
    return { error: "Failed to add video!" }
  }
}

export const deleteFishVideo = async (id: string, fishId: string) => {
  const session = await auth()

  if (!session?.user) {
    return { error: "Unauthorized" }
  }

  try {
    const video = await prisma.fishVideo.findUnique({
      where: { id }
    })

    if (!video) {
      return { error: "Video not found!" }
    }

    if (video.thumbnail) {
      await deleteImage(video.thumbnail)
    }

    await prisma.fishVideo.delete({
      where: { id }
    })

    revalidatePath(`/dashboard/fishes/${fishId}/edit`)
    return { success: "Video deleted successfully!" }
  } catch {
    return { error: "Something went wrong!" }
  }
}

export const addCertificate = async (
  fishId: string,
  certificateNumber?: string,
  issuer?: string,
  issueDate?: string,
  fileBase64?: string
) => {
  const session = await auth()

  if (!session?.user) {
    return { error: "Unauthorized" }
  }

  try {
    let filePath: string | null = null
    if (fileBase64) {
      filePath = await uploadImage(fileBase64, session.user.id!, null, "certificates")
    }

    const newCert = await prisma.certificate.create({
      data: {
        fishId,
        certificateNumber: certificateNumber || null,
        issuer: issuer || null,
        issueDate: issueDate ? new Date(issueDate) : null,
        fileUrl: filePath,
      }
    })

    revalidatePath(`/dashboard/fishes/${fishId}/edit`)
    return { success: "Certificate added successfully!", data: newCert }
  } catch (err) {
    console.error("[addCertificate] Error:", err)
    return { error: "Failed to add certificate!" }
  }
}

export const deleteCertificate = async (id: string, fishId: string) => {
  const session = await auth()

  if (!session?.user) {
    return { error: "Unauthorized" }
  }

  try {
    const cert = await prisma.certificate.findUnique({
      where: { id }
    })

    if (!cert) {
      return { error: "Certificate not found!" }
    }

    if (cert.fileUrl) {
      await deleteImage(cert.fileUrl)
    }

    await prisma.certificate.delete({
      where: { id }
    })

    revalidatePath(`/dashboard/fishes/${fishId}/edit`)
    return { success: "Certificate deleted successfully!" }
  } catch {
    return { error: "Something went wrong!" }
  }
}
