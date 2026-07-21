"use server"

import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { OrderUpdateSchema, OrderUpdateValues } from "@/schemas/order";

export async function updateOrderStatus(id: string, values: OrderUpdateValues) {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    return { error: "Akses ditolak" };
  }

  const validatedFields = OrderUpdateSchema.safeParse(values);
  if (!validatedFields.success) return { error: "Status tidak valid" };

  try {
    await prisma.order.update({
      where: { id },
      data: {
        status: validatedFields.data.status,
      },
    });

    revalidatePath("/dashboard/orders");
    return { success: "Status pesanan berhasil diperbarui!" };
  } catch (error) {
    return { error: "Gagal memperbarui status pesanan" };
  }
}

export async function deleteOrder(id: string) {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    return { error: "Akses ditolak" };
  }

  try {
    // Delete order (OrderItems should cascade delete based on Prisma schema)
    await prisma.order.delete({
      where: { id }
    });
    
    revalidatePath("/dashboard/orders");
    return { success: "Pesanan berhasil dihapus!" };
  } catch (error) {
    return { error: "Gagal menghapus pesanan" };
  }
}
