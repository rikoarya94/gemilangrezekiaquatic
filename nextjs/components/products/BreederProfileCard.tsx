import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface BreederData {
  [key: string]: any;
}

export function BreederProfileCard({ data }: { data: BreederData }) {
  if (!data || Object.keys(data).length === 0) return null;

  // Filter out system fields or empty values
  const ignoreKeys = ["id", "createdAt", "updatedAt", "logo", "coverImage"];
  
  const entries = Object.entries(data).filter(
    ([key, value]) => !ignoreKeys.includes(key) && value !== null && value !== ""
  );

  if (entries.length === 0 && !data.logo) return null;

  return (
    <Card className="mt-8 bg-background border border-primary/20 hover:border-primary/50 transition-colors duration-500 rounded-none shadow-none">
      <CardContent className="p-8">
        <div className="flex items-center gap-3 mb-8">
          <span className="w-6 h-px bg-primary/40" />
          <span className="text-[10px] tracking-[0.35em] uppercase text-primary/80">Breeder Profile</span>
        </div>
        
        <div className="flex flex-col md:flex-row gap-12">
          {data.logo && (
            <div className="shrink-0 w-32 h-32 md:w-40 md:h-40 border border-border p-4 bg-white">
              <img src={data.logo} alt={data.name || "Breeder Logo"} className="w-full h-full object-contain" />
            </div>
          )}
          
          <div className="flex-1 flex flex-col justify-center">
            {data.name && (
              <h3 className="font-display text-3xl font-light mb-6 text-foreground">{data.name}</h3>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
              {entries.map(([key, value]) => {
                if (key === "name") return null; // Already displayed above
                const label = key.replace(/([A-Z])/g, " $1").trim(); // e.g. 'foundedYear' -> 'founded Year'
                
                // If value is URL (e.g., website), format it
                const isUrl = String(value).startsWith("http");
                
                return (
                  <div key={key} className="flex flex-col gap-1">
                    <span className="text-[9px] tracking-[0.3em] uppercase text-muted-foreground/70">{label}</span>
                    {isUrl ? (
                      <a href={String(value)} target="_blank" rel="noreferrer" className="text-xs text-primary hover:text-primary-hover font-light leading-relaxed truncate">
                        {String(value)}
                      </a>
                    ) : (
                      <span className="text-xs text-foreground/90 font-light leading-relaxed">{String(value)}</span>
                    )}
                  </div>
                );
              })}
            </div>
            
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
