import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { blogs as initialBlogs, type Blog } from "../data/products";

interface BlogState {
  blogPosts: Blog[];
  searchQuery: string;
  setSearchQuery: (s: string) => void;
  selectedCategory: string | null;
  setSelectedCategory: (c: string | null) => void;
  selectedTag: string | null;
  setSelectedTag: (t: string | null) => void;
  filteredBlogs: Blog[];
}

const BlogContext = createContext<BlogState | null>(null);

export function BlogProvider({ children }: { children: ReactNode }) {
  const [blogPosts] = useState<Blog[]>(initialBlogs);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const filteredBlogs = useMemo<Blog[]>(() => {
    const q = searchQuery.trim().toLowerCase();
    return blogPosts.filter((b) => {
      const matchesSearch =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.excerpt?.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.tags.some((t) => t.toLowerCase().includes(q));
      const matchesCategory =
        !selectedCategory || selectedCategory === "All" || b.category === selectedCategory;
      const matchesTag = !selectedTag || b.tags.includes(selectedTag);
      return matchesSearch && matchesCategory && matchesTag;
    });
  }, [blogPosts, searchQuery, selectedCategory, selectedTag]);

  return (
    <BlogContext.Provider
      value={{
        blogPosts,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        selectedTag,
        setSelectedTag,
        filteredBlogs,
      }}
    >
      {children}
    </BlogContext.Provider>
  );
}

export function useBlog() {
  const ctx = useContext(BlogContext);
  if (!ctx) throw new Error("useBlog must be used within BlogProvider");
  return ctx;
}
