import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { Navbar } from "@/components/customer/Navbar";
import { Footer } from "@/components/customer/Footer";
import { SearchModal } from "@/components/customer/SearchModal";
import { CompareDrawer } from "@/components/customer/CompareDrawer";

export default async function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  let dbCartCount = 0;

  if (session?.user?.id) {
    const cart = await prisma.cart.findUnique({
      where: { userId: session.user.id },
      include: {
        _count: {
          select: { items: true },
        },
      },
    });
    dbCartCount = cart?._count.items || 0;
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans">
      <Navbar
        cartCount={dbCartCount}
        userName={session?.user?.name}
      />
      <main className="flex-1 pt-20">{children}</main>
      <Footer />
      <SearchModal />
      <CompareDrawer />
    </div>
  );
}
