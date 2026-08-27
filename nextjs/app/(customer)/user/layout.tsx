import React from "react";
import { auth, signOut } from "@/lib/auth";
import Link from "next/link";

export default async function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-background flex flex-col font-sans">
      <header className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-border py-4 px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="font-semibold text-zinc-950 dark:text-foreground hover:text-primary transition-colors">
            Portal Customer
          </Link>
          <span className="text-zinc-300 dark:text-zinc-700">|</span>
          <nav className="flex items-center gap-4">
            <Link href="/user" className="text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-primary">Profil</Link>
            <Link href="/user/orders" className="text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-primary">Pesanan Saya</Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-zinc-600 dark:text-zinc-400">{session?.user?.name}</span>
          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/login" });
            }}
          >
            <button
              type="submit"
              className="text-xs text-red-600 hover:text-red-500 font-medium"
            >
              Log out
            </button>
          </form>
        </div>
      </header>
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
