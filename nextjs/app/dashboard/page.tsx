import { Metadata } from "next";
import { prisma } from "@/lib/db";
import Link from "next/link";
import { 
  Package, Fish, ShoppingCart, 
  MapPin,  Image as ImageIcon, LucideIcon
} from "lucide-react";
import { formatIDR } from "@/data/static-content";
import { SalesChart, ChartData } from "@/components/dashboard/sales-chart";
import { format, startOfWeek, subDays, subWeeks, subMonths, subYears } from "date-fns";

export const metadata: Metadata = {
  title: "Admin Dashboard | Gemilang Rezeki Aquatic",
};

function MetricCard({ title, icon: Icon, metrics }: { title: string, icon: LucideIcon, metrics: { label: string, value: number | string }[] }) {
  return (
    <div className="bg-background border border-border/30 p-6 flex flex-col gap-6 hover:border-primary/40 transition-colors duration-500">
      <div className="flex items-center justify-between">
        <h3 className="font-display tracking-widest uppercase text-xs text-muted-foreground">{title}</h3>
        <Icon strokeWidth={1} size={16} className="text-primary/70" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        {metrics.map((m, i) => (
          <div key={i} className="flex flex-col gap-1">
            <span className="text-[9px] tracking-[0.2em] uppercase text-muted-foreground/60">{m.label}</span>
            <span className="font-display text-2xl font-light text-foreground">{m.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="w-6 h-px bg-primary/40" />
      <span className="text-[10px] tracking-[0.35em] uppercase text-primary/80">{title}</span>
    </div>
  );
}

export default async function DashboardPage() {
  const [
    totalProducts, publishedProducts, draftProducts,
    totalFishes, availableFishes, reservedFishes, soldFishes,
    totalBreeders,
    totalBloodlines,
    pendingOrders, processingOrders, completedOrders, cancelledOrders,
    totalUsers,
    publishedArticles, draftArticles,
    latestFishes,
    latestOrders,
    latestUsers,
    latestArticles,
    topBreeders,
    topBloodlines,
    allProcessingOrders
  ] = await Promise.all([
    prisma.product.count(),
    prisma.product.count({ where: { published: true } }),
    prisma.product.count({ where: { published: false } }),

    prisma.fish.count(),
    prisma.fish.count({ where: { status: "AVAILABLE" } }),
    prisma.fish.count({ where: { status: "RESERVED" } }),
    prisma.fish.count({ where: { status: "SOLD" } }),

    prisma.breeder.count(),
    prisma.bloodline.count(),

    prisma.order.count({ where: { status: "PENDING" } }),
    prisma.order.count({ where: { status: "PROCESSING" } }),
    prisma.order.count({ where: { status: "COMPLETED" } }),
    prisma.order.count({ where: { status: "CANCELLED" } }),

    prisma.user.count(),

    prisma.article.count({ where: { published: true } }),
    prisma.article.count({ where: { published: false } }),

    prisma.fish.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { product: true, images: { take: 1, orderBy: { sortOrder: "asc" } } }
    }),
    
    prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { user: true }
    }),

    prisma.user.findMany({
      take: 5,
      orderBy: { id: "desc" }
    }),

    prisma.article.findMany({
      take: 5,
      orderBy: { createdAt: "desc" }
    }),

    prisma.breeder.findMany({
      take: 5,
      orderBy: { products: { _count: "desc" } },
      include: { _count: { select: { products: true } } }
    }),

    prisma.bloodline.findMany({
      take: 5,
      orderBy: { products: { _count: "desc" } },
      include: { _count: { select: { products: true } } }
    }),

    prisma.order.findMany({
      where: { status: "PROCESSING" },
      select: { createdAt: true, totalAmount: true }
    })
  ]);

  // Aggregate Sales Data
  const now = new Date();
  
  const last30Days = Array.from({ length: 30 }).map((_, i) => {
    const d = subDays(now, 29 - i);
    return { name: format(d, "MMM dd"), dateStr: format(d, "yyyy-MM-dd"), total: 0, count: 0 };
  });

  const last12Weeks = Array.from({ length: 12 }).map((_, i) => {
    const d = subWeeks(now, 11 - i);
    return { name: `Week ${format(d, "w")}`, weekStr: `${format(startOfWeek(d), "yyyy-MM-dd")}`, total: 0, count: 0 };
  });

  const last12Months = Array.from({ length: 12 }).map((_, i) => {
    const d = subMonths(now, 11 - i);
    return { name: format(d, "MMM yyyy"), monthStr: format(d, "yyyy-MM"), total: 0, count: 0 };
  });

  const last5Years = Array.from({ length: 5 }).map((_, i) => {
    const d = subYears(now, 4 - i);
    return { name: format(d, "yyyy"), yearStr: format(d, "yyyy"), total: 0, count: 0 };
  });

  allProcessingOrders.forEach(order => {
    const d = new Date(order.createdAt);
    const dayKey = format(d, "yyyy-MM-dd");
    const weekKey = format(startOfWeek(d), "yyyy-MM-dd");
    const monthKey = format(d, "yyyy-MM");
    const yearKey = format(d, "yyyy");

    const dayEntry = last30Days.find(x => x.dateStr === dayKey);
    if (dayEntry) {
      dayEntry.total += order.totalAmount;
      dayEntry.count++;
    }

    const weekEntry = last12Weeks.find(x => x.weekStr === weekKey);
    if (weekEntry) {
      weekEntry.total += order.totalAmount;
      weekEntry.count++;
    }

    const monthEntry = last12Months.find(x => x.monthStr === monthKey);
    if (monthEntry) {
      monthEntry.total += order.totalAmount;
      monthEntry.count++;
    }

    const yearEntry = last5Years.find(x => x.yearStr === yearKey);
    if (yearEntry) {
      yearEntry.total += order.totalAmount;
      yearEntry.count++;
    }
  });

  const chartData: ChartData = {
    day: last30Days.map(({ name, total, count }) => ({ name, total, count })),
    week: last12Weeks.map(({ name, total, count }) => ({ name, total, count })),
    month: last12Months.map(({ name, total, count }) => ({ name, total, count })),
    year: last5Years.map(({ name, total, count }) => ({ name, total, count }))
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-6 md:p-12 font-sans selection:bg-primary/20 selection:text-primary">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div>
          <h1 className="font-display text-4xl md:text-5xl font-light tracking-tight text-foreground">
            Headquarters
          </h1>
          <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mt-4">
            Gemilang Rezeki Aquatic
          </p>
        </div>
      </div>

      {/* Top Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
        <MetricCard 
          title="Categories" 
          icon={Package}
          metrics={[
            { label: "Total", value: totalProducts },
            { label: "Published", value: publishedProducts },
            { label: "Draft", value: draftProducts }
          ]} 
        />
        <MetricCard 
          title="Fishes" 
          icon={Fish}
          metrics={[
            { label: "Total", value: totalFishes },
            { label: "Available", value: availableFishes },
            { label: "Reserved", value: reservedFishes },
            { label: "Sold", value: soldFishes }
          ]} 
        />
        <MetricCard 
          title="Orders" 
          icon={ShoppingCart}
          metrics={[
            { label: "Pending", value: pendingOrders },
            { label: "Processing", value: processingOrders },
            { label: "Completed", value: completedOrders },
            { label: "Cancelled", value: cancelledOrders }
          ]} 
        />
        <MetricCard 
          title="Network" 
          icon={MapPin}
          metrics={[
            { label: "Breeders", value: totalBreeders },
            { label: "Bloodlines", value: totalBloodlines },
            { label: "Users", value: totalUsers },
            { label: "New (Month)", value: "N/A" }
          ]} 
        />
      </div>

      {/* Sales Chart Section */}
      <div className="mb-16">
        <SalesChart data={chartData} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column - Recent Activity */}
        <div className="lg:col-span-8 flex flex-col gap-16">
          
          {/* Latest Fishes */}
          <section>
            <SectionHeader title="Latest Specimens" />
            <div className="bg-background border border-border/20 flex flex-col">
              {latestFishes.length === 0 ? (
                <div className="p-8 text-center text-[10px] tracking-widest uppercase text-muted-foreground">No specimens found</div>
              ) : (
                latestFishes.map((fish, i) => (
                  <div key={fish.id} className={`flex items-center gap-4 p-4 ${i !== latestFishes.length - 1 ? 'border-b border-border/20' : ''} hover:bg-foreground/5 transition-colors`}>
                    <div className="w-12 h-12 bg-zinc-950 flex items-center justify-center border border-border/30 shrink-0">
                      {fish.images[0]?.url ? (
                        <img src={fish.images[0].url} alt="" className="w-full h-full object-contain" />
                      ) : (
                        <ImageIcon size={12} className="text-muted-foreground/30" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col gap-1">
                      <div className="flex items-center justify-between">
                        <Link href={`/dashboard/fishes/${fish.id}`} className="font-display text-base font-light truncate hover:text-primary transition-colors">
                          {fish.name || fish.code}
                        </Link>
                        <span className="text-[9px] tracking-[0.2em] uppercase text-primary/80 border border-primary/20 bg-primary/5 px-2 py-0.5">{fish.status}</span>
                      </div>
                      <div className="flex items-center gap-3 text-[10px] tracking-[0.1em] text-muted-foreground">
                        <span className="uppercase">{fish.code}</span>
                        <span>·</span>
                        <span>{fish.product.name}</span>
                        <span>·</span>
                        <span>{new Date(fish.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Latest Orders */}
          <section>
            <SectionHeader title="Latest Orders" />
            <div className="bg-background border border-border/20 flex flex-col">
              {latestOrders.length === 0 ? (
                <div className="p-8 text-center text-[10px] tracking-widest uppercase text-muted-foreground">No orders found</div>
              ) : (
                latestOrders.map((order, i) => (
                  <div key={order.id} className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 ${i !== latestOrders.length - 1 ? 'border-b border-border/20' : ''} hover:bg-foreground/5 transition-colors`}>
                    <div className="flex flex-col gap-1.5">
                      <Link href={`/dashboard/orders/${order.id}`} className="font-display text-base font-light hover:text-primary transition-colors">
                        {order.id.slice(0,8).toUpperCase()}
                      </Link>
                      <span className="text-[10px] tracking-[0.1em] text-muted-foreground">
                        {order.user.name || order.user.email}
                      </span>
                    </div>
                    <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-1.5">
                      <span className="text-sm font-light text-foreground">{formatIDR(order.totalAmount)}</span>
                      <span className="text-[9px] tracking-[0.2em] uppercase text-muted-foreground">{order.status}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
          
        </div>

        {/* Right Column - Overviews */}
        <div className="lg:col-span-4 flex flex-col gap-16">
          
          {/* Status Breakdown */}
          <section>
            <SectionHeader title="Status Breakdown" />
            <div className="bg-background border border-border/20 p-6 flex flex-col gap-6">
              {[
                { label: "Available Fishes", count: availableFishes, total: totalFishes, color: "bg-primary" },
                { label: "Reserved Fishes", count: reservedFishes, total: totalFishes, color: "bg-amber-500" },
                { label: "Sold Fishes", count: soldFishes, total: totalFishes, color: "bg-red-500" },
                { label: "Draft Products", count: draftProducts, total: totalProducts, color: "bg-muted-foreground" },
              ].map(stat => (
                <div key={stat.label} className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-[9px] tracking-[0.2em] uppercase">
                    <span className="text-muted-foreground">{stat.label}</span>
                    <span className="text-foreground">{stat.count}</span>
                  </div>
                  <div className="w-full h-1 bg-border/30 overflow-hidden">
                    <div 
                      className={`h-full ${stat.color} transition-all duration-1000`} 
                      style={{ width: `${stat.total > 0 ? (stat.count / stat.total) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Top Breeders */}
          <section>
            <SectionHeader title="Breeder Overview" />
            <div className="bg-background border border-border/20 flex flex-col">
              {topBreeders.length === 0 ? (
                <div className="p-8 text-center text-[10px] tracking-widest uppercase text-muted-foreground">No breeders found</div>
              ) : (
                topBreeders.map((breeder, i) => (
                  <div key={breeder.id} className={`flex items-center justify-between p-4 ${i !== topBreeders.length - 1 ? 'border-b border-border/20' : ''}`}>
                    <div className="flex flex-col gap-1">
                      <span className="font-display text-sm font-light text-foreground truncate">{breeder.name}</span>
                      <span className="text-[9px] tracking-[0.1em] uppercase text-muted-foreground">{breeder.country || "Unknown"}</span>
                    </div>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-primary/80 bg-primary/5 px-2 py-1 border border-primary/20">
                      {breeder._count.products} Categories
                    </span>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Top Bloodlines */}
          <section>
            <SectionHeader title="Bloodline Overview" />
            <div className="bg-background border border-border/20 flex flex-col">
              {topBloodlines.length === 0 ? (
                <div className="p-8 text-center text-[10px] tracking-widest uppercase text-muted-foreground">No bloodlines found</div>
              ) : (
                topBloodlines.map((bloodline, i) => (
                  <div key={bloodline.id} className={`flex items-center justify-between p-4 ${i !== topBloodlines.length - 1 ? 'border-b border-border/20' : ''}`}>
                    <div className="flex flex-col gap-1">
                      <span className="font-display text-sm font-light text-foreground truncate">{bloodline.name}</span>
                      <span className="text-[9px] tracking-[0.1em] uppercase text-muted-foreground">{bloodline.country || "Global"}</span>
                    </div>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground/80">
                      {bloodline._count.products} Categories
                    </span>
                  </div>
                ))
              )}
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
