import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const [items, categories] = await Promise.all([
      db.menuItem.findMany({
        where: { isAvailable: true },
        include: { category: true, reviews: { where: { approved: true }, select: { rating: true } } },
        orderBy: { name: "asc" },
      }),
      db.category.findMany({ orderBy: { name: "asc" } }),
    ]);
    return NextResponse.json({ items, categories });
  } catch (error) {
    console.error("Menu API error:", error);
    return NextResponse.json({ items: [], categories: [] }, { status: 500 });
  }
}
