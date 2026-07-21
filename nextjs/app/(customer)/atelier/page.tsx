import { Metadata } from "next";
import { AtelierClient } from "./atelier-client";

export const metadata: Metadata = {
  title: "The Atelier — Gemilang Rezeki Aquatic",
  description: "Designed for living masterpieces. Private bespoke aquatic ecosystems.",
};

export default function AtelierPage() {
  return <AtelierClient />;
}
