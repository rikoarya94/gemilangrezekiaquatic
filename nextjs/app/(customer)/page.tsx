import { prisma } from "@/lib/db";
import { Hero } from "@/components/customer/Hero";
import { Trust } from "@/components/customer/Trust";
import { FeaturedArchive } from "@/components/customer/FeaturedArchive";
import { HeritageBanner } from "@/components/customer/HeritageBanner";
import { Ecosystems } from "@/components/customer/Ecosystems";
import { Categories } from "@/components/customer/Categories";
import { Journal } from "@/components/customer/Journal";
import { Testimonials } from "@/components/customer/Testimonials";
import { Spotlight } from "@/components/customer/Spotlight";

export const metadata = {
  title: "Gemilang Rezeki Aquatic — Living Aquatic Masterpieces",
  description:
    "A private concierge for ultra-rare living masterpieces. DNA-verified Super Red Arowana, show-grade Discus, and apex exotic predators.",
};

export default async function HomePage() {
  // Fetch featured fishes from database
  const featuredFishes = await prisma.fish.findMany({
    where: { featured: true, status: "AVAILABLE" },
    take: 4,
    orderBy: { createdAt: "desc" },
    include: {
      product: true,
      images: { where: { featured: true }, take: 1 },
    },
  });

  const featuredItems = featuredFishes.map((f) => ({
    code: f.code,
    name: f.name,
    price: f.price,
    size: f.size,
    productName: f.product.name,
    imageUrl: f.images[0]?.url || null,
    description: f.description,
  }));

  // Fetch latest published articles
  const articles = await prisma.article.findMany({
    where: { published: true },
    take: 3,
    orderBy: { createdAt: "desc" },
    include: { author: { select: { name: true } } },
  });

  const journalArticles = articles.map((a) => ({
    slug: a.slug,
    title: a.title,
    image: a.image,
    createdAt: a.createdAt.toISOString(),
    author: a.author.name || "GRA Editorial",
  }));

  return (
    <>
      <Spotlight />
      <Hero heroImage={featuredItems[0]?.imageUrl} />
      <Trust />
      <FeaturedArchive items={featuredItems} />
      <HeritageBanner />
      <Ecosystems />
      <Categories />
      <Journal articles={journalArticles} />
      <Testimonials />
    </>
  );
}
