import { Metadata } from "next";
import { Suspense } from "react";
import { prisma } from "@/lib/db";
import { OrdersClient } from "./orders-client";

export const metadata: Metadata = {
  title: "Manajemen Pesanan",
  description: "Kelola pesanan pelanggan di dashboard admin.",
};

export default async function OrdersPage(props: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const searchParams = await props.searchParams;
  const page = Number(searchParams.page) > 0 ? Number(searchParams.page) : 1;
  const size = Number(searchParams.size) > 0 ? Number(searchParams.size) : 10;
  const search = typeof searchParams.search === "string" ? searchParams.search : "";

  const where = search ? {
    user: {
      email: { contains: search }
    }
  } : {};

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: {
            email: true,
          },
        },
      },
      skip: (page - 1) * size,
      take: size,
    }),
    prisma.order.count({ where }),
  ]);

  const formattedOrders = orders.map((order) => ({
    id: order.id,
    customerEmail: order.user.email || "Tanpa Email",
    totalAmount: order.totalAmount,
    paymentMethod: order.paymentMethod,
    status: order.status,
    createdAt: order.createdAt,
  }));

  const pageCount = Math.ceil(total / size);

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Daftar Pesanan</h2>
      </div>
      <div className="mt-4">
        <Suspense fallback={<div className="flex items-center justify-center p-8">Loading...</div>}>
          <OrdersClient data={formattedOrders} pageCount={pageCount} />
        </Suspense>
      </div>
    </div>
  );
}
