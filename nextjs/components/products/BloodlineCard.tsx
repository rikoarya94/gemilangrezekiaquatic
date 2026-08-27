import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface BloodlineData {
  [key: string]: any;
}

export function BloodlineCard({ data }: { data: BloodlineData }) {
  if (!data || Object.keys(data).length === 0) return null;

  // Filter out system fields or empty values
  const ignoreKeys = ["id", "createdAt", "updatedAt", "breederId"];
  
  const entries = Object.entries(data).filter(
    ([key, value]) => !ignoreKeys.includes(key) && value !== null && value !== ""
  );

  if (entries.length === 0) return null;

  return (
    <Card className="mt-8 bg-background border border-primary/20 hover:border-primary/50 transition-colors duration-500 rounded-none shadow-none">
      <CardContent className="p-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="w-6 h-px bg-primary/40" />
          <span className="text-[10px] tracking-[0.35em] uppercase text-primary/80">Bloodline Heritage</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
          {entries.map(([key, value]) => {
            const label = key.replace(/([A-Z])/g, " $1").trim(); // e.g. 'countryOfOrigin' -> 'country Of Origin'
            return (
              <div key={key} className="flex flex-col gap-1">
                <span className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground/70">{label}</span>
                <span className="text-xs text-foreground/90 font-light leading-relaxed">{String(value)}</span>
              </div>
            );
          })}
        </div>

      </CardContent>
    </Card>
  );
}
