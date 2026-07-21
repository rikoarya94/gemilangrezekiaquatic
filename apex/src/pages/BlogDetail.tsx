import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { Share2, Link2, MessageCircle, ArrowLeft } from "lucide-react";
import { blogs } from "../data/products";
import { useTheme } from "../store/theme";

export default function BlogDetail() {
  const { id } = useParams();
  const { theme } = useTheme();
  const isLight = theme === "light";
  const isEmerald = theme === "emerald";
  const blog = blogs.find((b) => String(b.id) === String(id));

  useEffect(() => {
    document.title = blog
      ? `${blog.title} — Gemilang Rezeki Aquatic`
      : "Blog — Gemilang Rezeki Aquatic";
  }, [blog]);

  const bg = isLight
    ? "bg-stone-50 text-stone-900"
    : isEmerald
      ? "bg-emerald-950 text-emerald-50"
      : "bg-neutral-950 text-white";
  const label = isLight ? "text-amber-800/80" : isEmerald ? "text-emerald-300/90" : "text-amber-200/80";
  const muted = isLight ? "text-stone-600" : isEmerald ? "text-emerald-100/60" : "text-white/55";
  const border = isLight ? "border-stone-900/[0.08]" : isEmerald ? "border-emerald-300/[0.1]" : "border-white/[0.08]";
  const pill = isLight
    ? "border-stone-900/10 text-stone-700 hover:border-amber-700/40"
    : isEmerald
      ? "border-emerald-300/15 text-emerald-100/80 hover:border-emerald-300/40"
      : "border-white/10 text-white/70 hover:border-amber-300/40";

  if (!blog) {
    return (
      <main className={`${bg} min-h-screen pt-32 pb-32`}>
        <div className="max-w-3xl mx-auto px-6 text-center flex flex-col gap-6">
          <h1 className="font-display text-4xl font-light">Article not found</h1>
          <Link to="/blog" className={`text-[11px] tracking-[0.3em] uppercase ${label}`}>
            ← Return to Blog
          </Link>
        </div>
      </main>
    );
  }

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";
  const shareTitle = encodeURIComponent(blog.title);
  const shareEnc = encodeURIComponent(shareUrl);

  return (
    <main className={`${bg} min-h-screen pt-32 pb-32 transition-colors duration-700`}>
      <article className="max-w-4xl mx-auto px-6 md:px-12 flex flex-col gap-12">
        {/* Breadcrumbs */}
        <nav className={`flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase ${muted}`}>
          <Link to="/" className="hover:opacity-80">Home</Link>
          <span>/</span>
          <Link to="/blog" className="hover:opacity-80">Blog</Link>
          <span>/</span>
          <span className="truncate max-w-[50%]">{blog.title}</span>
        </nav>

        <header className="flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <span className={`inline-flex items-center px-3 h-7 text-[10px] tracking-[0.25em] uppercase rounded-full border ${border} ${label}`}>
              {blog.category}
            </span>
            <span className={`text-[10px] tracking-[0.3em] uppercase ${muted}`}>{blog.date}</span>
            <span className={`text-[10px] tracking-[0.3em] uppercase ${muted}`}>— {blog.author}</span>
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-light leading-[1.05] tracking-tight">
            {blog.title}
          </h1>
          <p className={`text-lg leading-[1.8] font-light ${muted}`}>{blog.excerpt}</p>
        </header>

        <div className={`relative aspect-[16/9] overflow-hidden border ${border}`}>
          <img src={blog.imageUrl} alt={blog.title} className="absolute inset-0 w-full h-full object-cover" />
        </div>

        <div className={`prose prose-lg max-w-none font-light leading-[1.9] ${isLight ? "prose-stone" : "prose-invert"}`}>
          {blog.content.split("\n\n").map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <span className={`text-[10px] tracking-[0.35em] uppercase ${label}`}>Tags</span>
          <div className="flex flex-wrap gap-2">
            {blog.tags.map((t) => (
              <span
                key={t}
                className={`px-3 h-7 inline-flex items-center text-[10px] tracking-[0.2em] rounded-full border ${pill}`}
              >
                #{t}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <span className={`text-[10px] tracking-[0.35em] uppercase ${label}`}>Share</span>
          <div className="flex items-center gap-3">
            {[
              { Icon: Share2, href: `https://www.facebook.com/sharer/sharer.php?u=${shareEnc}` },
              { Icon: Share2, href: `https://twitter.com/intent/tweet?url=${shareEnc}&text=${shareTitle}` },
              { Icon: MessageCircle, href: `https://wa.me/?text=${shareTitle}%20${shareEnc}` },
              { Icon: Link2, href: `https://www.linkedin.com/sharing/share-offsite/?url=${shareEnc}` },
            ].map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noreferrer"
                className={`w-10 h-10 inline-flex items-center justify-center border rounded-full transition-all duration-500 ${pill}`}
              >
                <Icon size={13} strokeWidth={1.2} />
              </a>
            ))}
          </div>
        </div>

        <div className={`pt-12 mt-4 border-t ${border}`}>
          <Link to="/blog" className={`inline-flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase ${label}`}>
            <ArrowLeft size={13} strokeWidth={1.2} />
            Back to Blog
          </Link>
        </div>
      </article>
    </main>
  );
}
