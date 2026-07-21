// app/actions/payment.ts
"use server"

import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { createXenditInvoice } from "@/lib/xendit"
import { revalidatePath } from "next/cache"

export interface PaymentLinkResult {
  success?: string
  error?: string
  url?: string
}

/**
 * Server Action untuk membuat link pembayaran Xendit dari order id.
 */
export async function createPaymentLink(orderId: string): Promise<PaymentLinkResult> {
  try {
    const session = await auth()
    if (!session?.user) {
      return { error: "Akses ditolak. Silakan login terlebih dahulu." }
    }

    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: {
        user: {
          select: {
            id: true,
            email: true,
          },
        },
      },
    })

    if (!order) {
      return { error: "Pesanan tidak ditemukan." }
    }

    // Validasi kepemilikan pesanan: hanya pemilik atau ADMIN yang boleh melakukan pembayaran
    if (order.userId !== session.user.id && session.user.role !== "ADMIN") {
      return { error: "Akses ditolak. Kredensial tidak sesuai dengan pemilik pesanan." }
    }

    if (order.status !== "PENDING") {
      return { error: `Pembayaran tidak valid. Status pesanan saat ini adalah ${order.status.toLowerCase()}.` }
    }

    const appUrl = process.env.NEXTAUTH_URL || "http://localhost:3000"
    const redirectUrl = `${appUrl}/dashboard/orders/${order.id}`

    const amount = Number(order.totalAmount)
    const invoice = await createXenditInvoice({
      externalId: order.id,
      amount,
      payerEmail: order.user.email || "customer@example.com",
      description: `Pembayaran Pesanan #${order.id.substring(0, 8).toUpperCase()}`,
      successRedirectUrl: redirectUrl,
      failureRedirectUrl: redirectUrl,
    })

    return {
      success: "Link pembayaran berhasil dibuat!",
      url: invoice.invoice_url,
    }
  } catch (error) {
    console.error("Error pada Server Action createPaymentLink:", error)
    return { error: "Gagal membuat link pembayaran. Silakan coba beberapa saat lagi." }
  }
}

export async function checkoutCart(): Promise<PaymentLinkResult> {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { error: "Akses ditolak. Silakan login terlebih dahulu." }
    }

    const userId = session.user.id

    // 1. Ambil data keranjang belanja beserta item dan produknya dari database
    const cart = await prisma.cart.findUnique({
      where: { userId },
      include: {
        items: {
          include: {
            fish: true,
          },
        },
      },
    })

    if (!cart || cart.items.length === 0) {
      return { error: "Keranjang belanja Anda kosong." }
    }

    // 2. Hitung total amount dan lakukan pengecekan stok
    let totalAmount = 0
    const orderItemsData: { fishId: string, quantity: number, price: number }[] = []

    for (const item of cart.items) {
      if (!item.fish) continue;
      const price = item.fish.price
      const stock = item.fish.stock

      if (stock < item.quantity) {
        return { error: `Stok ikan ${item.fish.name || item.fish.code} tidak mencukupi.` }
      }

      totalAmount += price * item.quantity
      orderItemsData.push({
        fishId: item.fishId,
        quantity: item.quantity,
        price: price,
      })
    }

    const SHIPPING = 2_500_000;
    const QUARANTINE = 1_500_000;
    const TAX = totalAmount * 0.1;
    totalAmount = totalAmount + SHIPPING + QUARANTINE + TAX;

    if (orderItemsData.length === 0) {
      return { error: "Tidak ada item valid di keranjang." };
    }

    // 3. Simpan pesanan baru (Order) dan detail barang (OrderItem) dalam satu transaksi database
    const newOrder = await prisma.$transaction(async (tx) => {
      // Buat data Order
      const order = await tx.order.create({
        data: {
          userId,
          totalAmount,
          status: "PENDING",
          items: {
            create: orderItemsData.map((item) => ({
              fishId: item.fishId,
              quantity: item.quantity,
              price: item.price,
            })),
          },
        },
      })

      // Kurangi stok ikan
      for (const item of cart.items) {
        await tx.fish.update({
          where: { id: item.fishId },
          data: { stock: { decrement: item.quantity } },
        })
      }

      // Bersihkan keranjang belanja
      await tx.cartItem.deleteMany({
        where: { cartId: cart.id },
      })

      return order
    })

    // 4. Generate URL pembayaran Xendit Invoice
    const appUrl = process.env.NEXTAUTH_URL || "http://localhost:3000"
    const redirectUrl = `${appUrl}/dashboard/orders/${newOrder.id}`

    const invoice = await createXenditInvoice({
      externalId: newOrder.id,
      amount: totalAmount,
      payerEmail: session.user.email || "customer@example.com",
      description: `Pembayaran Pesanan #${newOrder.id.substring(0, 8).toUpperCase()}`,
      successRedirectUrl: redirectUrl,
      failureRedirectUrl: redirectUrl,
    })

    // 5. Simpan ID Invoice Xendit ke dalam pesanan untuk audit log
    await prisma.order.update({
      where: { id: newOrder.id },
      data: { xenditInvoiceId: invoice.id },
    })

    revalidatePath("/cart")
    revalidatePath("/dashboard/orders")

    return {
      success: "Pesanan berhasil dibuat!",
      url: invoice.invoice_url,
    }
  } catch (error) {
    console.error("Error pada checkoutCart:", error)
    return { error: "Terjadi kesalahan saat memproses checkout." }
  }
}