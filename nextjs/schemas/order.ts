import * as z from "zod";
import { OrderStatus } from "@prisma/client";

export const OrderUpdateSchema = z.object({
  status: z.nativeEnum(OrderStatus),
});

export type OrderUpdateValues = z.infer<typeof OrderUpdateSchema>;
