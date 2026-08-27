import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { Metadata } from "next";
import Link from "next/link";
import { Share2, Link2, MessageCircle, ArrowLeft } from "lucide-react";
import { format } from "date-fns";
import { id } from "date-fns/locale";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await prisma.article.findUnique({
    where: { slug },
  });

  if (!article) {
    return { title: "Article Not Found" };
  }

  const plainText = article.content.replace(/<[^>]+>/g, "");
  const excerpt = plainText.length > 150 ? plainText.substring(0, 150) + "..." : plainText;

  return {
    title: `${article.title} — Gemilang Rezeki Aquatic`,
    description: excerpt,
  };
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;

  const article = await prisma.article.findUnique({
    where: { slug },
    include: {
      author: {
        select: { name: true },
      },
    },
  });

  if (!article || !article.published) {
    notFound();
  }

  const plainText = article.content.replace(/<[^>]+>/g, "");
  const excerpt = plainText.length > 150 ? plainText.substring(0, 150) + "..." : plainText;
  const date = format(article.createdAt, "dd MMMM yyyy", { locale: id });
  
  // Hardcoded for now since Prisma schema doesn't have these
  const category = "Insight";
  const tags = ["Collector", "Aquatic", "Specimen"];

  const shareTitle = encodeURIComponent(article.title);
  // Using a placeholder domain for sharing, in reality this would use NEXT_PUBLIC_SITE_URL
  const shareEnc = encodeURIComponent(`https://gemilang-rezeki.com/article/${article.slug}`);

  return (
    <main className="bg-background text-foreground transition-colors duration-500 min-h-screen pt-32 pb-32">
      <article className="max-w-4xl mx-auto px-6 md:px-12 flex flex-col gap-12">
        <nav className="flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-foreground/55">
          <Link href="/" className="hover:opacity-80">Home</Link>
          <span>/</span>
          <Link href="/article" className="hover:opacity-80">Article</Link>
          <span>/</span>
          <span className="truncate max-w-[50%]">{article.title}</span>
        </nav>

        <header className="flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center px-3 h-7 text-[10px] tracking-[0.25em] uppercase rounded-full border border-border text-primary/80">
              {category}
            </span>
            <span className="text-[10px] tracking-[0.3em] uppercase text-foreground/55">{date}</span>
            <span className="text-[10px] tracking-[0.3em] uppercase text-foreground/55">— {article.author.name || "Admin"}</span>
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-light leading-[1.05] tracking-tight">
            {article.title}
          </h1>
          <p className="text-lg leading-[1.8] font-light text-foreground/55">{excerpt}</p>
        </header>

        <div className="relative aspect-video overflow-hidden border border-border">
          {article.image ? (
            <img src={article.image} alt={article.title} className="absolute inset-0 w-full h-full object-cover" />
          ) : (
            <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center font-display text-2xl text-foreground/20">
              {article.title}
            </div>
          )}
        </div>

        <div 
          className="prose prose-lg dark:prose-invert max-w-none font-light leading-[1.9] text-foreground/80"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        <div className="flex flex-col gap-4 mt-8">
          <span className="text-[10px] tracking-[0.35em] uppercase text-primary/80">Tags</span>
          <div className="flex flex-wrap gap-2">
            {tags.map((t) => (
              <span
                key={t}
                className="px-3 h-7 inline-flex items-center text-[10px] tracking-[0.2em] rounded-full border border-border text-muted-foreground"
              >
                #{t}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <span className="text-[10px] tracking-[0.35em] uppercase text-primary/80">Share</span>
          <div className="flex items-center gap-3">
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${shareEnc}`}
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 inline-flex items-center justify-center border rounded-full transition-all duration-500 border-border text-muted-foreground hover:border-primary/40"
            >
              <Share2 size={13} strokeWidth={1.2} />
            </a>
            <a
              href={`https://twitter.com/intent/tweet?url=${shareEnc}&text=${shareTitle}`}
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 inline-flex items-center justify-center border rounded-full transition-all duration-500 border-border text-muted-foreground hover:border-primary/40"
            >
              <Share2 size={13} strokeWidth={1.2} />
            </a>
            <a
              href={`https://wa.me/?text=${shareTitle}%20${shareEnc}`}
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 inline-flex items-center justify-center border rounded-full transition-all duration-500 border-border text-muted-foreground hover:border-primary/40"
            >
              <MessageCircle size={13} strokeWidth={1.2} />
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareEnc}`}
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 inline-flex items-center justify-center border rounded-full transition-all duration-500 border-border text-muted-foreground hover:border-primary/40"
            >
              <Link2 size={13} strokeWidth={1.2} />
            </a>
          </div>
        </div>

        <div className="pt-12 mt-4 border-t border-border">
          <Link href="/article" className="inline-flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-primary/80 hover:text-primary transition-colors">
            <ArrowLeft size={13} strokeWidth={1.2} />
            Back to Article
          </Link>
        </div>
      </article>
    </main>
  );
}
