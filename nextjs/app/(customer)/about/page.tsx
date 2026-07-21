import { Metadata } from "next";
import { AboutClient } from "./about-client";

export const metadata: Metadata = {
  title: "About — Gemilang Rezeki Aquatic",
  description: "A private aquatic institution built from obsession, rarity, and living masterpieces.",
};

export default function AboutPage() {
  return <AboutClient />;
}
