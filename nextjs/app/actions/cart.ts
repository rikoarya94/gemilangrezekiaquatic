"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function mergeCartAction(localItems: { fishId: string, quantity: number }[]) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return { error: "Unauthorized" };
    }

    if (!localItems || localItems.length === 0) {
      return { success: true };
    }

    const cart = await prisma.cart.upsert({
      where: { userId: session.user.id },
      update: {},
      create: { userId: session.user.id },
    });

    for (const item of localItems) {
      const existing = await prisma.cartItem.findUnique({
        where: { cartId_fishId: { cartId: cart.id, fishId: item.fishId } }
      });
      if (existing) {
        await prisma.cartItem.update({
          where: { id: existing.id },
          data: { quantity: existing.quantity + item.quantity }
        });
      } else {
        await prisma.cartItem.create({
          data: {
            cartId: cart.id,
            fishId: item.fishId,
            quantity: item.quantity
          }
        });
      }
    }

    return { success: true };
  } catch (error) {
    console.error("Gagal melakukan merge keranjang:", error);
    return { error: "Gagal menyinkronkan keranjang belanja" };
  }
}

import { revalidatePath } from "next/cache";

export async function addToCart(userId: string, fishId: string) {
  try {
    const session = await auth();
    if (!session?.user?.id || session.user.id !== userId) {
      return { error: "Unauthorized" };
    }

    const fish = await prisma.fish.findUnique({ where: { id: fishId } });
    if (!fish) return { error: "Ikan tidak ditemukan" };
    if (fish.stock <= 0) return { error: "Stok ikan habis" };

    const cart = await prisma.cart.upsert({
      where: { userId: session.user.id },
      update: {},
      create: { userId: session.user.id },
    });

    const existing = await prisma.cartItem.findUnique({
      where: {
        cartId_fishId: {
          cartId: cart.id,
          fishId: fishId,
        }
      }
    });

    if (existing) {
      if (existing.quantity >= fish.stock) {
        return { error: "Melebihi stok yang tersedia" };
      }
      await prisma.cartItem.update({
        where: { id: existing.id },
        data: { quantity: existing.quantity + 1 }
      });
    } else {
      await prisma.cartItem.create({
        data: {
          cartId: cart.id,
          fishId: fishId,
          quantity: 1
        }
      });
    }

    revalidatePath("/", "layout");
    return { success: true };
  } catch (error) {
    return { error: "Gagal menambahkan item ke keranjang" };
  }
}

export async function updateCartItemQuantity(cartItemId: string, quantity: number) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return { error: "Unauthorized" };
    }

    const item = await prisma.cartItem.findUnique({
      where: { id: cartItemId },
      include: { cart: true, fish: true }
    });

    if (!item || item.cart.userId !== session.user.id) {
      return { error: "Item not found or unauthorized" };
    }

    if (quantity > item.fish.stock) {
      return { error: "Melebihi stok yang tersedia" };
    }

    if (quantity <= 0) {
      await prisma.cartItem.delete({ where: { id: cartItemId } });
    } else {
      await prisma.cartItem.update({
        where: { id: cartItemId },
        data: { quantity }
      });
    }

    revalidatePath("/", "layout");
    return { success: true };
  } catch (error) {
    return { error: "Gagal mengubah jumlah item" };
  }
}

export async function removeFromCart(cartItemId: string) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return { error: "Unauthorized" };
    }

    const item = await prisma.cartItem.findUnique({
      where: { id: cartItemId },
      include: { cart: true }
    });

    if (!item || item.cart.userId !== session.user.id) {
      return { error: "Item not found or unauthorized" };
    }

    await prisma.cartItem.delete({
      where: { id: cartItemId }
    });

    revalidatePath("/", "layout");
    return { success: true };
  } catch (error) {
    return { error: "Gagal menghapus item dari keranjang" };
  }
}
