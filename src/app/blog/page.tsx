"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import ClientLayout from "@/components/layout/ClientLayout";
import { getBlogPosts } from "@/app/actions/blog";
import { Search, Calendar, User, ArrowRight, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  imageUrl: string;
  author: string;
  tags: string;
  createdAt: Date;
  updatedAt: Date;
}

export default function BlogPage() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadBlogs() {
      try {
        const data = await getBlogPosts();
        // Standardize date object mapping
        setBlogs(
          data.map((b) => ({
            ...b,
            createdAt: new Date(b.createdAt),
            updatedAt: new Date(b.updatedAt),
          }))
        );
      } catch (err) {
        console.error("Failed to load blog posts:", err);
      } finally {
        setLoading(false);
      }
    }
    loadBlogs();
  }, []);

  // Extract all unique tags
  const allTags = React.useMemo(() => {
    const tagsSet = new Set<string>();
    blogs.forEach((blog) => {
      if (blog.tags) {
        blog.tags.split(",").forEach((t) => tagsSet.add(t.trim()));
      }
    });
    return ["all", ...Array.from(tagsSet)];
  }, [blogs]);

  // Filter blogs by query and tag
  const filteredBlogs = React.useMemo(() => {
    return blogs.filter((blog) => {
      const matchesSearch =
        blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.content.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesTag =
        selectedTag === "all" ||
        (blog.tags &&
          blog.tags
            .split(",")
            .map((t) => t.trim().toLowerCase())
            .includes(selectedTag.toLowerCase()));

      return matchesSearch && matchesTag;
    });
  }, [blogs, searchQuery, selectedTag]);

  return (
    <ClientLayout>
      {/* Blog Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=1600"
            alt="Culinary Book and Writing"
            className="h-full w-full object-cover brightness-[0.2]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/60" />
        </div>
        <div className="relative z-10 text-center space-y-4 px-4">
          <span className="text-xs text-amber-500 uppercase tracking-[0.3em] font-semibold">Gourmet Chronicles</span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-neutral-100">The Eat More Blog</h1>
          <p className="max-w-xl mx-auto text-neutral-400 text-sm md:text-base">
            Exploring culinary traditions, recipes, food science, and exclusive stories from our master kitchen.
          </p>
        </div>
      </section>

      {/* Filter and Content Section */}
      <section className="py-16 bg-neutral-950 min-h-[50vh]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Search and Category Filter Controls */}
          <div className="flex flex-col md:flex-row gap-6 justify-between items-center bg-neutral-900/10 p-6 rounded-xl border border-neutral-900/60 backdrop-blur-sm">
            {/* Search Input */}
            <div className="relative w-full md:max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-neutral-950 border-neutral-900 focus-visible:ring-amber-500 text-sm text-neutral-200"
              />
            </div>

            {/* Tag Badges */}
            <div className="flex flex-wrap gap-2 justify-center w-full md:w-auto">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`px-4 py-1.5 text-xs font-semibold rounded-full border capitalize transition-all cursor-pointer ${
                    selectedTag === tag
                      ? "border-amber-500 bg-amber-500/10 text-amber-500"
                      : "border-neutral-900 bg-neutral-950 text-neutral-400 hover:border-neutral-800"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Blog Grid */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
              <div className="h-10 w-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
              <p className="text-sm text-neutral-400">Brewing fresh stories...</p>
            </div>
          ) : filteredBlogs.length === 0 ? (
            <div className="text-center py-24 border border-neutral-900 rounded-xl bg-neutral-900/5 space-y-4">
              <BookOpen className="h-12 w-12 text-neutral-600 mx-auto" />
              <h3 className="font-serif text-lg text-neutral-300 font-bold">No articles found</h3>
              <p className="text-xs text-neutral-500 max-w-xs mx-auto">
                We couldn't find any articles matching your search query or selected category.
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedTag("all");
                }}
              >
                Reset Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredBlogs.map((blog) => (
                <article
                  key={blog.id}
                  className="group flex flex-col border border-neutral-900 rounded-xl overflow-hidden bg-neutral-900/10 hover:border-amber-500/20 transition-all duration-300"
                >
                  {/* Article Image */}
                  <div className="relative h-56 overflow-hidden bg-neutral-950">
                    <img
                      src={blog.imageUrl}
                      alt={blog.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4 flex flex-wrap gap-1">
                      {blog.tags &&
                        blog.tags.split(",").slice(0, 2).map((t) => (
                          <span
                            key={t}
                            className="bg-amber-500 text-black text-[9px] font-bold px-2.5 py-0.5 rounded shadow"
                          >
                            {t.trim()}
                          </span>
                        ))}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 flex flex-col flex-grow space-y-4">
                    {/* Meta data */}
                    <div className="flex items-center text-neutral-500 gap-4 text-xs font-medium">
                      <span className="flex items-center gap-1">
                        <User className="h-3.5 w-3.5 text-amber-500/60" />
                        {blog.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-amber-500/60" />
                        {blog.createdAt.toLocaleDateString("en-NG", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>

                    {/* Title & Summary */}
                    <div className="space-y-2 flex-grow">
                      <h3 className="font-serif font-bold text-lg text-neutral-100 group-hover:text-amber-500 transition-colors line-clamp-2 leading-snug">
                        <Link href={`/blog/${blog.slug}`}>{blog.title}</Link>
                      </h3>
                      <p className="text-xs text-neutral-400 leading-relaxed line-clamp-3">
                        {blog.summary}
                      </p>
                    </div>

                    {/* Link */}
                    <div className="pt-2 border-t border-neutral-900/60">
                      <Link
                        href={`/blog/${blog.slug}`}
                        className="text-xs font-bold text-amber-500 hover:text-amber-400 flex items-center gap-1.5 transition-colors group/link"
                      >
                        Read Full Article
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </ClientLayout>
  );
}
