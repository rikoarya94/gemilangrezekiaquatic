import { Metadata } from "next";
import { CompareClient } from "./compare-client";

export const metadata: Metadata = {
  title: "Compare Specimens — Gemilang Rezeki Aquatic",
  description: "Side-by-side specimen analysis for our collector vault.",
};

export default function ComparePage() {
  return <CompareClient />;
}
