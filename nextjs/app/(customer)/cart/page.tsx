import { Metadata } from "next";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { CartClient } from "@/components/CartClient";

export const metadata: Metadata = {
  title: "Keranjang Belanja",
  description: "Keranjang belanja Anda di Gemilang Rezeki.",
};

export default async function CartPage() {
  const session = await auth();
  const userId = session?.user?.id;
  
  let serverItems: any[] = [];
  
  if (userId) {
    const cart = await prisma.cart.findUnique({
      where: { userId },
      include: {
        items: {
          include: {
            fish: {
              include: {
                images: {
                  orderBy: { sortOrder: "asc" },
                  take: 1
                }
              }
            }
          },
          orderBy: { createdAt: "desc" }
        }
      }
    });
    
    if (cart) {
      serverItems = cart.items;
    }
  }

  return <CartClient userId={userId} serverItems={serverItems} />;
}
