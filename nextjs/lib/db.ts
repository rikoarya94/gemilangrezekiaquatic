import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const globalForPrisma = global as unknown as { prisma: PrismaClient };

const createPrismaClient = () => {
  const url = process.env.DATABASE_URL;

  // During Next.js build or when env is missing, DATABASE_URL might be undefined.
  // We return a recursive dummy proxy to prevent PrismaClient from crashing.
  if (!url) {
    const dummyProxy: unknown = new Proxy(function () {}, {
      get: (target, prop) => {
        if (prop === "then") return undefined;
        return dummyProxy;
      },
      apply: () => Promise.resolve([]),
    });
    return dummyProxy as unknown as PrismaClient;
  }

  if (url.startsWith("mysql://") || url.startsWith("mariadb://")) {
    const connectionString = url.replace("mysql://", "mariadb://");
    const adapter = new PrismaMariaDb(connectionString);
    
    return new PrismaClient({
      adapter,
      log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
    });
  }

  return new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
  });
};

export const prisma = globalForPrisma.prisma || createPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;