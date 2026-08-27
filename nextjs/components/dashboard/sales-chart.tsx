"use client";

import { useState } from "react";
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer, YAxis } from "recharts";
import { formatIDR } from "@/data/static-content";

export type ChartData = {
  day: { name: string; total: number; count: number }[];
  week: { name: string; total: number; count: number }[];
  month: { name: string; total: number; count: number }[];
  year: { name: string; total: number; count: number }[];
};

export function SalesChart({ data }: { data: ChartData }) {
  const [view, setView] = useState<"day" | "week" | "month" | "year">("day");

  // Ensure data exists for the current view, fallback to empty array
  const currentData = data[view] || [];

  return (
    <div className="bg-background border border-border/20 p-6 flex flex-col gap-8 hover:border-primary/30 transition-colors duration-700">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/20 pb-4">
        <div className="flex items-center gap-3">
          <span className="w-6 h-px bg-primary/40" />
          <span className="text-[10px] tracking-[0.35em] uppercase text-primary/80">Revenue Archive</span>
        </div>
        
        <div className="flex items-center gap-2">
          {(["day", "week", "month", "year"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-3 h-8 text-[9px] tracking-[0.2em] uppercase transition-colors border ${
                view === v 
                  ? "border-primary/40 text-primary bg-primary/5" 
                  : "border-transparent text-muted-foreground hover:text-foreground hover:border-border/30"
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className="h-[340px] w-full">
        {currentData.length === 0 ? (
          <div className="w-full h-full flex items-center justify-center border border-dashed border-border/20">
            <span className="text-[10px] tracking-widest uppercase text-muted-foreground">No data available for this view</span>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={currentData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: "#a1a1aa", fontSize: 9, fontWeight: 300, letterSpacing: "0.1em" }}
                dy={15}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: "#a1a1aa", fontSize: 9, fontWeight: 300, letterSpacing: "0.1em" }}
                tickFormatter={(value) => `Rp${value / 1000000}M`}
                width={80}
              />
              <Tooltip 
                cursor={{ stroke: '#3f3f46', strokeWidth: 1, strokeDasharray: '4 4' }}
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-background/95 backdrop-blur-xl border border-primary/20 p-5 shadow-2xl">
                        <p className="text-[9px] tracking-[0.2em] uppercase text-muted-foreground mb-3">{label}</p>
                        <p className="font-display text-xl font-light text-foreground tracking-tight mb-1">{formatIDR(payload[0].value as number)}</p>
                        <p className="text-[10px] tracking-wide text-muted-foreground/80">{payload[0].payload.count} Orders</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Line 
                type="monotone" 
                dataKey="total" 
                stroke="#cfa861" 
                strokeWidth={1.5} 
                dot={{ r: 2, fill: "#cfa861", strokeWidth: 0 }}
                activeDot={{ r: 4, fill: "#cfa861", stroke: "#000", strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
