import React from "react";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export default async function OrdersPage() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    include: {
      items: {
        include: {
          fish: {
            include: {
              images: true,
            }
          }
        }
      }
    }
  });

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-md p-6 border border-zinc-100 dark:border-border mt-10">
      <h1 className="text-xl font-bold text-zinc-900 dark:text-foreground mb-6">Pesanan Saya</h1>
      
      {orders.length === 0 ? (
        <div className="text-center py-10 bg-zinc-50 dark:bg-background rounded-lg border border-zinc-200 dark:border-border">
          <p className="text-zinc-500 dark:text-zinc-400 mb-4">Anda belum memiliki pesanan.</p>
          <Link href="/products" className="text-primary hover:text-primary text-sm font-medium">Mulai Belanja &rarr;</Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map(order => (
            <div key={order.id} className="border border-zinc-200 dark:border-border rounded-lg overflow-hidden">
              <div className="bg-zinc-50 dark:bg-background px-4 py-3 flex flex-wrap justify-between items-center gap-4 border-b border-zinc-200 dark:border-border">
                <div>
                  <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Order ID</p>
                  <p className="text-sm font-medium text-zinc-900 dark:text-foreground font-mono">{order.id.split('-')[0]}</p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Tanggal</p>
                  <p className="text-sm font-medium text-zinc-900 dark:text-foreground">
                    {new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium' }).format(order.createdAt)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Total</p>
                  <p className="text-sm font-medium text-primary dark:text-primary">
                    Rp {order.totalAmount.toLocaleString('id-ID')}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Status</p>
                  <span className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${
                    order.status === 'COMPLETED' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                    order.status === 'PROCESSING' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                    order.status === 'CANCELLED' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                    'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>
              
              <div className="p-4 bg-white dark:bg-zinc-900">
                <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
                  {order.items.map(item => (
                    <li key={item.id} className="py-3 flex items-center gap-4">
                      {item.fish.images[0] ? (
                        <div className="w-16 h-16 rounded-md overflow-hidden bg-zinc-100 dark:bg-zinc-800 flex-shrink-0 relative">
                          <Image 
                            src={item.fish.images[0].url} 
                            alt={item.fish.images[0].alt || item.fish.code}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-16 h-16 rounded-md bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center flex-shrink-0">
                          <span className="text-xs text-zinc-400">No Image</span>
                        </div>
                      )}
                      <div className="flex-1">
                        <Link href={`/products/${item.fish.code}`} className="font-medium text-sm text-zinc-900 dark:text-foreground hover:text-primary transition-colors">
                          {item.fish.name || item.fish.code}
                        </Link>
                        <p className="text-xs text-zinc-500 mt-1">Kode: {item.fish.code}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-zinc-900 dark:text-foreground">Rp {item.price.toLocaleString('id-ID')}</p>
                        <p className="text-xs text-zinc-500 mt-1">Qty: {item.quantity}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
