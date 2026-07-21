import { Metadata } from "next";
import { prisma } from "@/lib/db";
import { BlogClient, BlogArticle } from "./article-client";
import { format } from "date-fns";
import { id } from "date-fns/locale";

export const metadata: Metadata = {
  title: "Collector Insights — Gemilang Rezeki Aquatic",
  description: "Stories, rare specimen knowledge, ecosystem mastery, and collector perspectives.",
};

export default async function BlogPage() {
  const dbArticles = await prisma.article.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
    include: {
      author: {
        select: { name: true }
      }
    }
  });

  const articles: BlogArticle[] = dbArticles.map(a => {
    // Generate a simple excerpt from content if needed
    const plainText = a.content.replace(/<[^>]+>/g, '');
    const excerpt = plainText.length > 150 ? plainText.substring(0, 150) + "..." : plainText;
    
    return {
      id: a.id,
      title: a.title,
      slug: a.slug,
      excerpt: excerpt,
      imageUrl: a.image || "",
      category: "Insight", // Default category since Prisma schema doesn't have it
      date: format(a.createdAt, "dd MMMM yyyy", { locale: id }),
      tags: [], // Default tags since Prisma schema doesn't have it
    };
  });

  return <BlogClient articles={articles} />;
}
