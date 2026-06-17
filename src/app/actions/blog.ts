"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function getBlogPosts() {
  try {
    return await db.blogPost.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
  } catch (error) {
    console.error("Failed to fetch blog posts:", error);
    return [];
  }
}

export async function getBlogPostBySlug(slug: string) {
  try {
    return await db.blogPost.findUnique({
      where: { slug },
    });
  } catch (error) {
    console.error(`Failed to fetch blog post by slug ${slug}:`, error);
    return null;
  }
}

// Admin Operations
export async function upsertBlogPost(data: {
  id?: string;
  title: string;
  slug: string;
  summary: string;
  content: string;
  imageUrl: string;
  author: string;
  tags: string;
}) {
  try {
    const blogData = {
      title: data.title,
      slug: data.slug,
      summary: data.summary,
      content: data.content,
      imageUrl: data.imageUrl,
      author: data.author,
      tags: data.tags,
    };

    let post;
    if (data.id) {
      post = await db.blogPost.update({
        where: { id: data.id },
        data: blogData,
      });
    } else {
      post = await db.blogPost.create({
        data: blogData,
      });
    }

    revalidatePath("/blog");
    revalidatePath("/admin/content");
    return { success: true, post };
  } catch (error: any) {
    console.error("Failed to save blog post:", error);
    return { success: false, error: error.message || "Database write failed" };
  }
}

export async function deleteBlogPost(id: string) {
  try {
    await db.blogPost.delete({
      where: { id },
    });
    revalidatePath("/blog");
    revalidatePath("/admin/content");
    return { success: true };
  } catch (error: any) {
    console.error("Failed to delete blog post:", error);
    return { success: false, error: error.message || "Database delete failed" };
  }
}
