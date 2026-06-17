"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function submitCateringInquiry(data: {
  name: string;
  email: string;
  phone: string;
  eventDate: string;
  guestCount: number;
  eventType: string;
  packageType: string;
  notes?: string;
}) {
  try {
    const inquiry = await db.cateringInquiry.create({
      data: {
        name: data.name,
        email: data.email,
        phone: data.phone,
        eventDate: data.eventDate,
        guestCount: Number(data.guestCount),
        eventType: data.eventType,
        packageType: data.packageType,
        notes: data.notes || null,
        status: "PENDING",
      },
    });

    console.log(`Catering inquiry received from ${data.name} for event on ${data.eventDate}. Confirmation email dispatched (logged to console).`);
    revalidatePath("/admin/content");
    return { success: true, inquiry };
  } catch (error: any) {
    console.error("Failed to submit catering inquiry:", error);
    return { success: false, error: error.message || "Failed to submit inquiry" };
  }
}

export async function getAllCateringInquiries() {
  try {
    return await db.cateringInquiry.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
  } catch (error) {
    console.error("Failed to fetch catering inquiries:", error);
    return [];
  }
}

export async function updateCateringInquiryStatus(id: string, status: string) {
  try {
    const updated = await db.cateringInquiry.update({
      where: { id },
      data: { status },
    });
    revalidatePath("/admin/content");
    return { success: true, inquiry: updated };
  } catch (error: any) {
    console.error("Failed to update catering status:", error);
    return { success: false, error: error.message };
  }
}
