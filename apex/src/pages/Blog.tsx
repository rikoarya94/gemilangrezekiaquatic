import { useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, ArrowUpRight } from "lucide-react";
import { useTheme } from "../store/theme";
import { useBlog } from "../context/BlogContext";

const spring = { type: "spring" as const, mass: 1, stiffness: 50, damping: 20 };

export default function Blog() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const isEmerald = theme === "emerald";
  const {
    blogPosts,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedTag,
    setSelectedTag,
    filteredBlogs,
  } = useBlog();

  useEffect(() => {
    document.title = "Blog — Gemilang Rezeki Aquatic";
  }, []);

  const categories = useMemo(() => {
    const set = new Set(blogPosts.map((b) => b.category));
    return ["All", ...Array.from(set)];
  }, [blogPosts]);

  const tags = useMemo(() => {
    const set = new Set<string>();
    blogPosts.forEach((b) => b.tags.forEach((t) => set.add(t)));
    return Array.from(set);
  }, [blogPosts]);

  const bg = isLight
    ? "bg-stone-50 text-stone-900"
    : isEmerald
      ? "bg-emerald-950 text-emerald-50"
      : "bg-neutral-950 text-white";
  const label = isLight
    ? "text-amber-800/80"
    : isEmerald
      ? "text-emerald-300/90"
      : "text-amber-200/80";
  const muted = isLight
    ? "text-stone-600"
    : isEmerald
      ? "text-emerald-100/60"
      : "text-white/55";
  const border = isLight
    ? "border-stone-900/[0.08]"
    : isEmerald
      ? "border-emerald-300/[0.1]"
      : "border-white/[0.06]";
  const surface = isLight
    ? "bg-white/70"
    : isEmerald
      ? "bg-emerald-900/30"
      : "bg-white/[0.02]";
  const pillIdle = isLight
    ? "border-stone-900/10 text-stone-700 hover:border-amber-700/40"
    : isEmerald
      ? "border-emerald-300/15 text-emerald-100/80 hover:border-emerald-300/40"
      : "border-white/10 text-white/70 hover:border-amber-300/40";
  const pillActive = isLight
    ? "border-amber-700/70 text-amber-800 bg-amber-700/[0.06]"
    : isEmerald
      ? "border-emerald-300/70 text-emerald-100 bg-emerald-300/[0.08]"
      : "border-amber-300/70 text-amber-100 bg-amber-300/[0.06]";

  return (
    <main className={`${bg} min-h-screen pt-32 pb-32 transition-colors duration-700`}>
      <div className="max-w-[1500px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Sidebar */}
          <aside className="lg:col-span-1 flex flex-col gap-12">
            <div className="flex flex-col gap-3">
              <span className={`text-[10px] tracking-[0.35em] uppercase ${label}`}>
                Search
              </span>
              <div
                className={`relative flex items-center gap-3 px-4 h-12 rounded-full border ${border} ${surface} backdrop-blur-xl focus-within:border-amber-300/50 transition-all duration-500`}
              >
                <Search size={14} strokeWidth={1.2} className={muted} />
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
              <span className={`text-[10px] tracking-[0.35em] uppercase ${label}`}>
                Categories
              </span>
              <div className="flex flex-wrap gap-2">
                {categories.map((c) => {
                  const active =
                    (c === "All" && !selectedCategory) || selectedCategory === c;
                  return (
                    <button
                      key={c}
                      onClick={() => setSelectedCategory(c === "All" ? null : c)}
                      className={`px-4 h-8 text-[10px] tracking-[0.25em] uppercase rounded-full border transition-all duration-500 ${
                        active ? pillActive : pillIdle
                      }`}
                    >
                      {c}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <span className={`text-[10px] tracking-[0.35em] uppercase ${label}`}>
                Tags
              </span>
              <div className="flex flex-wrap gap-2">
                {tags.map((t) => {
                  const active = selectedTag === t;
                  return (
                    <button
                      key={t}
                      onClick={() => setSelectedTag(active ? null : t)}
                      className={`px-3 h-7 text-[10px] tracking-[0.2em] rounded-full border transition-all duration-500 ${
                        active ? pillActive : pillIdle
                      }`}
                    >
                      #{t}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Main grid */}
          <section className="lg:col-span-3 flex flex-col gap-16">
            <header className="flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <span className={`w-8 h-px ${isLight ? "bg-amber-800/40" : isEmerald ? "bg-emerald-300/40" : "bg-amber-300/40"}`} />
                <span className={`text-[10px] tracking-[0.35em] uppercase ${label}`}>
                  Collector Insights
                </span>
              </div>
              <h1 className="font-display text-4xl md:text-6xl font-light leading-[1.05] tracking-tight">
                Luxury Aquatic <em className={isLight ? "text-amber-800/90 not-italic" : isEmerald ? "text-emerald-200/90 not-italic" : "text-amber-200/90 not-italic"}>Blog</em>.
              </h1>
              <p className={`max-w-2xl text-base md:text-lg leading-[1.8] font-light ${muted}`}>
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
                  <Link to={`/blog/${b.id}`} className={`relative aspect-[4/3] overflow-hidden border ${border}`}>
                    <img
                      src={b.imageUrl}
                      alt={b.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-80" />
                  </Link>
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-4">
                      <span className={`text-[9px] tracking-[0.3em] uppercase ${label}`}>{b.category}</span>
                      <span className={`text-[9px] tracking-[0.3em] uppercase ${muted}`}>{b.date}</span>
                    </div>
                    <Link to={`/blog/${b.id}`}>
                      <h2 className="font-display text-2xl md:text-[26px] font-light leading-snug group-hover:opacity-80 transition-opacity duration-500">
                        {b.title}
                      </h2>
                    </Link>
                    <p className={`text-sm leading-[1.8] font-light ${muted}`}>{b.excerpt}</p>
                    <Link
                      to={`/blog/${b.id}`}
                      className={`mt-2 inline-flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase ${label} group/link`}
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
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
