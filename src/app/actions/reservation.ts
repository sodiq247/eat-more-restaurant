"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function createReservation(data: {
  userId?: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guestCount: number;
  specialRequests?: string;
}) {
  try {
    const reservation = await db.reservation.create({
      data: {
        userId: data.userId || null,
        name: data.name,
        email: data.email,
        phone: data.phone,
        date: data.date,
        time: data.time,
        guestCount: Number(data.guestCount),
        specialRequests: data.specialRequests || null,
        status: "PENDING",
      },
    });

    console.log(`Reservation confirmed for ${data.name} on ${data.date} at ${data.time}. Notification sent to ${data.email} (logged to console).`);
    revalidatePath("/admin/reservations");
    return { success: true, reservation };
  } catch (error: any) {
    console.error("Failed to book reservation:", error);
    return { success: false, error: error.message || "Failed to submit booking" };
  }
}

export async function getUserReservations(email: string) {
  try {
    return await db.reservation.findMany({
      where: {
        email,
      },
      orderBy: {
        date: "asc",
      },
    });
  } catch (error) {
    console.error("Failed to fetch user reservations:", error);
    return [];
  }
}

// Admin Commands
export async function getAllReservations() {
  try {
    return await db.reservation.findMany({
      orderBy: [
        { date: "desc" },
        { time: "desc" },
      ],
    });
  } catch (error) {
    console.error("Failed to fetch all reservations:", error);
    return [];
  }
}

export async function updateReservationStatus(id: string, status: string) {
  try {
    const updated = await db.reservation.update({
      where: { id },
      data: { status },
    });
    revalidatePath("/admin/reservations");
    return { success: true, reservation: updated };
  } catch (error: any) {
    console.error("Failed to update reservation:", error);
    return { success: false, error: error.message };
  }
}

export async function assignTable(id: string, tableNumber: number) {
  try {
    const updated = await db.reservation.update({
      where: { id },
      data: { tableNumber: Number(tableNumber) },
    });
    revalidatePath("/admin/reservations");
    return { success: true, reservation: updated };
  } catch (error: any) {
    console.error("Failed to assign table:", error);
    return { success: false, error: error.message };
  }
}
