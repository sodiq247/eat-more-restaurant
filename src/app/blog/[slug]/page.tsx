import React from "react";
import Link from "next/link";
import ClientLayout from "@/components/layout/ClientLayout";
import { getBlogPostBySlug } from "@/app/actions/blog";
import { Calendar, User, ChevronLeft, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPostDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    return (
      <ClientLayout>
        <section className="py-24 bg-neutral-950 min-h-[70vh] flex items-center justify-center">
          <div className="text-center space-y-6 max-w-md px-4">
            <h1 className="text-3xl font-serif font-bold text-neutral-100">Post Not Found</h1>
            <p className="text-sm text-neutral-400">
              The culinary article you are looking for does not exist or has been archived.
            </p>
            <Link href="/blog">
              <Button className="font-bold">Back to Blog</Button>
            </Link>
          </div>
        </section>
      </ClientLayout>
    );
  }

  return (
    <ClientLayout>
      <article className="bg-neutral-950 min-h-screen py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Back button */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 text-xs font-bold text-amber-500 hover:text-amber-400 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to Articles
          </Link>

          {/* Heading block */}
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {post.tags &&
                post.tags.split(",").map((t) => (
                  <span
                    key={t}
                    className="bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded"
                  >
                    {t.trim()}
                  </span>
                ))}
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-neutral-100 leading-tight">
              {post.title}
            </h1>
            <p className="text-sm sm:text-base text-neutral-400 font-light italic leading-relaxed">
              {post.summary}
            </p>

            {/* Author/Date meta */}
            <div className="flex flex-wrap gap-6 items-center text-xs text-neutral-500 pt-2 border-y border-neutral-900 py-3">
              <span className="flex items-center gap-1.5 font-medium">
                <User className="h-4 w-4 text-amber-500/60" />
                <span>Written by </span>
                <span className="text-neutral-300 font-bold">{post.author}</span>
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <Calendar className="h-4 w-4 text-amber-500/60" />
                <span>Published </span>
                <span className="text-neutral-300 font-bold">
                  {new Date(post.createdAt).toLocaleDateString("en-NG", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <Clock className="h-4 w-4 text-amber-500/60" />
                <span>5 min read</span>
              </span>
            </div>
          </div>

          {/* Cover image */}
          <div className="aspect-[21/9] w-full rounded-xl overflow-hidden border border-neutral-900 bg-neutral-900">
            <img src={post.imageUrl} alt={post.title} className="h-full w-full object-cover" />
          </div>

          {/* Content block */}
          <div className="prose prose-invert max-w-none text-neutral-300 text-sm sm:text-base space-y-6 leading-relaxed pt-4">
            {post.content.split("\n\n").map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </article>
    </ClientLayout>
  );
}
