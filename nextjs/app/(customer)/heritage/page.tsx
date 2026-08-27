import { Metadata } from "next";
import { HeritageBanner } from "@/components/customer/HeritageBanner";

export const metadata: Metadata = {
  title: "Heritage — Gemilang Rezeki Aquatic",
  description: "The Origin of Gemilang Rezeki Aquatic.",
};

export default function HeritagePage() {
  return (
    <main className="bg-background text-foreground min-h-screen pt-20">
      <HeritageBanner />
    </main>
  );
}
