// lib/upload.ts
import { writeFile, mkdir, unlink } from "fs/promises"
import { join } from "path"
import { existsSync } from "fs"

/**
 * Uploads a base64 encoded image to the local filesystem.
 * 
 * @param base64 The base64 encoded image string.
 * @param userId The ID of the user (used for file naming).
 * @param oldPath Optional relative path of the old image to delete.
 * @param uploadDirName The directory name within public/ to upload to (default: "uploads").
 * @returns The relative path of the uploaded image.
 */
export async function uploadImage(
  base64: string, 
  userId: string, 
  oldPath?: string | null,
  uploadDirName: string = "uploads"
): Promise<string> {
  // Jika input bukan format base64 data URL, kembalikan langsung path yang ada
  if (!base64.startsWith("data:")) {
    return base64
  }

  try {
    const base64Data = base64.split(",")[1]
    const buffer = Buffer.from(base64Data, "base64")

    // Menentukan ekstensi file secara dinamis dari MIME Type
    const mimeType = base64.split(";")[0].split(":")[1]
    const extension = mimeType.split("/")[1] || "png"

    const fileName = `${userId}-${Date.now()}.${extension}`
    const uploadDir = join(process.cwd(), "public", uploadDirName)
    const filePath = join(uploadDir, fileName)

    // Membuat folder tujuan jika belum ada
    if (!existsSync(uploadDir)) {
      await mkdir(uploadDir, { recursive: true })
    }

    // Menghapus file lama jika parameter oldPath dikirimkan
    if (oldPath) {
      await deleteImage(oldPath)
    }

    await writeFile(filePath, buffer)
    return `/${uploadDirName}/${fileName}`
  } catch {
    throw new Error("Failed to upload image")
  }
}

/**
 * Uploads a File object (from FormData) to the local filesystem.
 */
export async function uploadFile(
  file: File,
  userId: string,
  oldPath?: string | null,
  uploadDirName: string = "uploads"
): Promise<string> {
  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    
    // Extract extension from file name or mime type
    const originalName = file.name;
    const extension = originalName.includes(".") ? originalName.split(".").pop() : (file.type.split("/")[1] || "png");

    const fileName = `${userId}-${Date.now()}.${extension}`;
    const uploadDir = join(process.cwd(), "public", uploadDirName);
    const filePath = join(uploadDir, fileName);

    if (!existsSync(uploadDir)) {
      await mkdir(uploadDir, { recursive: true });
    }

    if (oldPath) {
      await deleteImage(oldPath);
    }

    await writeFile(filePath, buffer);
    return `/${uploadDirName}/${fileName}`;
  } catch {
    throw new Error("Failed to upload file");
  }
}

/**
 * Deletes an image from the local filesystem.
 * 
 * @param path The relative path of the image (starting with /).
 */
export async function deleteImage(path: string) {
  if (!path || !path.startsWith("/")) return

  try {
    const fullPath = join(process.cwd(), "public", path)
    if (existsSync(fullPath)) {
      await unlink(fullPath)
    }
  } catch {
    // Kita tidak melemparkan error di sini agar proses penghapusan file yang gagal
    // tidak menggagalkan seluruh transaksi database utama
  }
}