"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, ArrowUpRight } from "lucide-react";

const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };

export interface BlogArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string; // We'll compute this or use content
  imageUrl: string;
  category: string;
  date: string;
  tags: string[];
}

export function BlogClient({ articles }: { articles: BlogArticle[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const categories = useMemo(() => {
    const set = new Set(articles.map((b) => b.category));
    return ["All", ...Array.from(set)];
  }, [articles]);

  const tags = useMemo(() => {
    const set = new Set<string>();
    articles.forEach((b) => b.tags.forEach((t) => set.add(t)));
    return Array.from(set);
  }, [articles]);

  const filteredBlogs = useMemo(() => {
    return articles.filter((b) => {
      const matchSearch =
        b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      const matchCategory = selectedCategory ? b.category === selectedCategory : true;
      const matchTag = selectedTag ? b.tags.includes(selectedTag) : true;
      return matchSearch && matchCategory && matchTag;
    });
  }, [articles, searchQuery, selectedCategory, selectedTag]);

  return (
    <main className="bg-background text-foreground min-h-screen pt-32 pb-32">
      <div className="max-w-375 mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Sidebar */}
          <aside className="lg:col-span-1 flex flex-col gap-12">
            <div className="flex flex-col gap-3">
              <span className="text-[10px] tracking-[0.35em] uppercase text-primary/80">Search</span>
              <div className="relative flex items-center gap-3 px-4 h-12 rounded-full border border-border bg-white/2 backdrop-blur-xl focus-within:border-primary/50 transition-all duration-500">
                <Search size={14} strokeWidth={1.2} className="text-foreground/55" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search collector insights..."
                  className="flex-1 bg-transparent outline-none text-sm font-light placeholder:opacity-50"
                />
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <span className="text-[10px] tracking-[0.35em] uppercase text-primary/80">Categories</span>
              <div className="flex flex-wrap gap-2">
                {categories.map((c) => {
                  const active = (c === "All" && !selectedCategory) || selectedCategory === c;
                  return (
                    <button
                      key={c}
                      onClick={() => setSelectedCategory(c === "All" ? null : c)}
                      className={`px-4 h-8 text-[10px] tracking-[0.25em] uppercase rounded-full border transition-all duration-500 ${
                        active
                          ? "border-primary/70 text-primary bg-primary/6"
                          : "border-border text-muted-foreground hover:border-primary/40"
                      }`}
                    >
                      {c}
                    </button>
                  );
                })}
              </div>
            </div>

            {tags.length > 0 && (
              <div className="flex flex-col gap-4">
                <span className="text-[10px] tracking-[0.35em] uppercase text-primary/80">Tags</span>
                <div className="flex flex-wrap gap-2">
                  {tags.map((t) => {
                    const active = selectedTag === t;
                    return (
                      <button
                        key={t}
                        onClick={() => setSelectedTag(active ? null : t)}
                        className={`px-3 h-7 text-[10px] tracking-[0.2em] rounded-full border transition-all duration-500 ${
                          active
                            ? "border-primary/70 text-primary bg-primary/6"
                            : "border-border text-muted-foreground hover:border-primary/40"
                        }`}
                      >
                        #{t}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </aside>

          {/* Main grid */}
          <section className="lg:col-span-3 flex flex-col gap-16">
            <header className="flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <span className="w-8 h-px bg-primary/40" />
                <span className="text-[10px] tracking-[0.35em] uppercase text-primary/80">
                  Collector Insights
                </span>
              </div>
              <h1 className="font-display text-4xl md:text-6xl font-light leading-[1.05] tracking-tight">
                Luxury Aquatic <em className="text-primary/90 not-italic">Blog</em>.
              </h1>
              <p className="max-w-2xl text-base md:text-lg leading-[1.8] font-light text-foreground/55">
                Stories, rare specimen knowledge, ecosystem mastery, and collector perspectives — curated from the atelier.
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              {filteredBlogs.map((b, i) => (
                <motion.article
                  key={b.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ ...spring, delay: i * 0.08 }}
                  className="group flex flex-col gap-6"
                >
                  <Link href={`/article/${b.slug}`} className="relative aspect-4/3 overflow-hidden border border-border">
                    {b.imageUrl ? (
                      <img
                        src={b.imageUrl}
                        alt={b.title}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-1400 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-zinc-900" />
                    )}
                    <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent opacity-80" />
                  </Link>
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-4">
                      <span className="text-[9px] tracking-[0.3em] uppercase text-primary/80">{b.category}</span>
                      <span className="text-[9px] tracking-[0.3em] uppercase text-foreground/55">{b.date}</span>
                    </div>
                    <Link href={`/article/${b.slug}`}>
                      <h2 className="font-display text-2xl md:text-[26px] font-light leading-snug group-hover:opacity-80 transition-opacity duration-500">
                        {b.title}
                      </h2>
                    </Link>
                    <p className="text-sm leading-[1.8] font-light text-foreground/55 line-clamp-3">{b.excerpt}</p>
                    <Link
                      href={`/article/${b.slug}`}
                      className="mt-2 inline-flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-primary/80 group/link"
                    >
                      Read Article
                      <ArrowUpRight
                        size={13}
                        strokeWidth={1.2}
                        className="transition-transform duration-500 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                      />
                    </Link>
                  </div>
                </motion.article>
              ))}

              {filteredBlogs.length === 0 && (
                <div className="col-span-2 py-20 text-center border border-border">
                  <p className="text-foreground/55 font-light">No articles found matching your criteria.</p>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
