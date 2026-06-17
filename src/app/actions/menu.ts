"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function getCategories() {
  try {
    return await db.category.findMany({
      include: {
        items: true,
      },
      orderBy: {
        name: "asc",
      },
    });
  } catch (error) {
    console.error("Failed to fetch categories:", error);
    return [];
  }
}

export async function getMenuItems(filters?: {
  categoryId?: string;
  isFeatured?: boolean;
  isPopular?: boolean;
  search?: string;
}) {
  try {
    const where: any = { isAvailable: true };

    if (filters?.categoryId) {
      where.categoryId = filters.categoryId;
    }
    if (filters?.isFeatured !== undefined) {
      where.isFeatured = filters.isFeatured;
    }
    if (filters?.isPopular !== undefined) {
      where.isPopular = filters.isPopular;
    }
    if (filters?.search) {
      where.OR = [
        { name: { contains: filters.search } },
        { description: { contains: filters.search } },
      ];
    }

    return await db.menuItem.findMany({
      where,
      include: {
        category: true,
        reviews: {
          where: { approved: true },
        },
      },
      orderBy: {
        name: "asc",
      },
    });
  } catch (error) {
    console.error("Failed to fetch menu items:", error);
    return [];
  }
}

export async function getMenuItemById(id: string) {
  try {
    return await db.menuItem.findUnique({
      where: { id },
      include: {
        category: true,
        reviews: {
          orderBy: { createdAt: "desc" },
        },
      },
    });
  } catch (error) {
    console.error(`Failed to fetch menu item ${id}:`, error);
    return null;
  }
}

// Admin CRUD
export async function upsertMenuItem(data: {
  id?: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  categoryId: string;
  dietaryTags: string;
  isFeatured: boolean;
  isPopular: boolean;
  isAvailable: boolean;
  prepTime: number;
}) {
  try {
    const itemData = {
      name: data.name,
      description: data.description,
      price: Number(data.price),
      imageUrl: data.imageUrl,
      categoryId: data.categoryId,
      dietaryTags: data.dietaryTags,
      isFeatured: data.isFeatured,
      isPopular: data.isPopular,
      isAvailable: data.isAvailable,
      prepTime: Number(data.prepTime),
    };

    let item;
    if (data.id) {
      item = await db.menuItem.update({
        where: { id: data.id },
        data: itemData,
      });
    } else {
      item = await db.menuItem.create({
        data: itemData,
      });
    }

    revalidatePath("/menu");
    revalidatePath("/admin/menu");
    return { success: true, item };
  } catch (error: any) {
    console.error("Failed to save menu item:", error);
    return { success: false, error: error.message || "Database write failed" };
  }
}

export async function deleteMenuItem(id: string) {
  try {
    await db.menuItem.delete({
      where: { id },
    });
    revalidatePath("/menu");
    revalidatePath("/admin/menu");
    return { success: true };
  } catch (error: any) {
    console.error("Failed to delete menu item:", error);
    return { success: false, error: error.message || "Database delete failed" };
  }
}

export async function createReview(data: {
  menuItemId: string;
  rating: number;
  name: string;
  comment: string;
}) {
  try {
    const review = await db.review.create({
      data: {
        menuItemId: data.menuItemId,
        rating: Number(data.rating),
        name: data.name,
        comment: data.comment,
        approved: true, // Auto-approve in local environment
      },
    });
    revalidatePath(`/menu/${data.menuItemId}`);
    return { success: true, review };
  } catch (error: any) {
    console.error("Failed to create review:", error);
    return { success: false, error: error.message };
  }
}
