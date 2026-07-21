"use client"

import { ColumnDef } from "@tanstack/react-table";
import { MoreHorizontal, Trash } from "lucide-react";
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { OrderStatus } from "@prisma/client";
import { updateOrderStatus, deleteOrder } from "@/app/actions/order";
import { toast } from "sonner";
import { useTransition } from "react";

export type OrderColumn = {
  id: string;
  customerEmail: string;
  totalAmount: number;
  paymentMethod: string | null;
  status: OrderStatus;
  createdAt: Date | string;
};

const StatusCell = ({ order }: { order: OrderColumn }) => {
  const [isPending, startTransition] = useTransition();

  const handleUpdateStatus = (newStatus: OrderStatus) => {
    startTransition(async () => {
      const res = await updateOrderStatus(order.id, { status: newStatus });
      if (res.error) toast.error(res.error);
      if (res.success) toast.success(res.success);
    });
  };

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case "PENDING": return "bg-yellow-100 text-yellow-800";
      case "PROCESSING": return "bg-blue-100 text-blue-800";
      case "COMPLETED": return "bg-green-100 text-green-800";
      case "CANCELLED": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger disabled={isPending} className={`px-2 py-1 text-xs font-medium rounded-full cursor-pointer hover:opacity-80 transition-opacity ${getStatusColor(order.status)}`}>
        {isPending ? "Updating..." : order.status}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuLabel>Ubah Status</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {Object.values(OrderStatus).map((status) => (
          <DropdownMenuItem 
            key={status} 
            onClick={() => handleUpdateStatus(status)}
            className={status === order.status ? "font-bold bg-muted" : ""}
          >
            {status}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export const getColumns = (): ColumnDef<OrderColumn>[] => [
  {
    accessorKey: "id",
    header: "Order ID",
    cell: ({ row }) => <span className="font-mono text-xs">{row.original.id.substring(0, 8)}...</span>,
  },
  {
    accessorKey: "customerEmail",
    header: "Pelanggan (Email)",
  },
  {
    accessorKey: "totalAmount",
    header: "Total Harga",
    cell: ({ row }) => `Rp ${row.original.totalAmount.toLocaleString("id-ID")}`,
  },
  {
    accessorKey: "paymentMethod",
    header: "Metode Pembayaran",
    cell: ({ row }) => row.original.paymentMethod || "Belum Dipilih",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <StatusCell order={row.original} />,
  },
  {
    accessorKey: "createdAt",
    header: "Tanggal Pesanan",
    cell: ({ row }) => new Date(row.original.createdAt).toLocaleDateString("id-ID", {
      day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit"
    }),
  },
  {
    id: "actions",
    cell: ({ row }) => {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      const [isPending, startTransition] = useTransition();

      const handleDelete = () => {
        if (!confirm("Apakah Anda yakin ingin menghapus pesanan ini?")) return;
        startTransition(async () => {
          const res = await deleteOrder(row.original.id);
          if (res.error) toast.error(res.error);
          if (res.success) toast.success(res.success);
        });
      };

      return (
        <DropdownMenu>
          <DropdownMenuTrigger className="h-8 w-8 p-0 inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50">
            <span className="sr-only">Buka menu</span>
            <MoreHorizontal className="h-4 w-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Aksi</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem 
              onClick={handleDelete} 
              disabled={isPending}
              className="text-red-600 focus:text-red-700 focus:bg-red-50"
            >
              <Trash className="mr-2 h-4 w-4" /> 
              {isPending ? "Menghapus..." : "Hapus Pesanan"}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      );
    },
  },
];
