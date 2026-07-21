import { useEffect } from "react";
import { Heritage as HeritageSection } from "../components/Heritage";

export default function Heritage() {
  useEffect(() => {
    document.title = "Heritage — Gemilang Rezeki Aquatic";
  }, []);
  return (
    <main className="bg-black text-white min-h-screen pt-20">
      <HeritageSection />
    </main>
  );
}
