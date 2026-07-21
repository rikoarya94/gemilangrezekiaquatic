import { ArrowRight } from "lucide-react";

const cols = [
  {
    title: "Jakarta Showroom",
    lines: ["By appointment only", "Jl. Senopati Private Lane", "—6.2244° S · 106.8101° E"],
  },
  {
    title: "Bali Atelier",
    lines: ["By appointment only", "Berawa Coastal Estate", "—8.6500° S · 115.1372° E"],
  },
  {
    title: "Concierge",
    lines: ["concierge@gemilangrezeki.id", "+62 21 555 0142", "24/7 collector hotline"],
  },
  {
    title: "Provenance",
    lines: ["Vault registry", "DNA verification ledger", "Specimen lineage archive"],
  },
];

export function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/[0.05] pt-24 pb-10">
      <div className="max-w-[1500px] mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-12 gap-12 mb-20 pb-20 border-b border-white/[0.05]">
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="flex items-center gap-3">
              <span className="text-[10px] tracking-[0.35em] uppercase text-amber-200/80">GEMILANG</span>
              <span className="text-[10px] tracking-[0.35em] uppercase text-white/80">REZEKI AQUATIC</span>
            </div>
            <h3 className="font-display text-3xl md:text-4xl font-light text-white leading-[1.15] tracking-tight max-w-md">
              Quiet dispatches from the vault, delivered four times a year.
            </h3>
            <form className="flex items-end gap-4 border-b border-white/10 focus-within:border-amber-300/40 transition-colors duration-500 pb-3 max-w-md">
              <input
                type="email"
                placeholder="your private inbox"
                className="flex-1 bg-transparent text-sm text-white placeholder-white/30 focus:outline-none font-light"
              />
              <button
                type="submit"
                className="flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-amber-200/90 hover:text-amber-100"
              >
                Subscribe <ArrowRight size={12} strokeWidth={1.2} />
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-4 gap-8">
            {cols.map((c) => (
              <div key={c.title} className="flex flex-col gap-4">
                <h4 className="text-[10px] tracking-[0.3em] uppercase text-amber-200/70">
                  {c.title}
                </h4>
                <ul className="flex flex-col gap-2">
                  {c.lines.map((l) => (
                    <li key={l} className="text-xs text-white/50 font-light leading-relaxed">
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between gap-4 text-[10px] tracking-[0.3em] uppercase text-white/30">
          <span>© 2026 Gemilang Rezeki Aquatic — Collector Vault Edition</span>
          <div className="flex gap-6">
            <a href="#">Privacy</a>
            <a href="#">Provenance Charter</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
