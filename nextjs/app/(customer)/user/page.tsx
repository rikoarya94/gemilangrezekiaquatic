import React from "react";
import { auth } from "@/lib/auth";

export default async function UserPage() {
  const session = await auth();

  return (
    <div className="max-w-md mx-auto bg-white dark:bg-zinc-900 rounded-xl shadow-md p-6 border border-zinc-100 dark:border-border mt-10">
      <h1 className="text-xl font-bold text-zinc-900 dark:text-foreground mb-2">Selamat Datang!</h1>
      <p className="text-zinc-600 dark:text-zinc-400 mb-4">
        Anda masuk sebagai Customer. Anda tidak memiliki akses ke dashboard Admin.
      </p>
      <div className="bg-zinc-50 dark:bg-background p-4 rounded-lg border border-zinc-200 dark:border-border text-sm">
        <div className="flex justify-between py-1">
          <span className="text-zinc-500">Nama:</span>
          <span className="font-medium text-zinc-950 dark:text-foreground">{session?.user?.name}</span>
        </div>
        <div className="flex justify-between py-1">
          <span className="text-zinc-500">Email:</span>
          <span className="font-medium text-zinc-950 dark:text-foreground">{session?.user?.email}</span>
        </div>
        <div className="flex justify-between py-1">
          <span className="text-zinc-500">Role:</span>
          <span className="font-medium text-violet-600 dark:text-violet-400 capitalize">
            {session?.user?.role}
          </span>
        </div>
      </div>
    </div>
  );
}