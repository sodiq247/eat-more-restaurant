"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function createOrder(data: {
  userId?: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryMethod: "DELIVERY" | "PICKUP";
  address?: string;
  paymentMethod: "STRIPE" | "PAYSTACK" | "CASH";
  notes?: string;
  items: { menuItemId: string; quantity: number; price: number }[];
}) {
  try {
    const subtotal = data.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const tax = subtotal * 0.075;
    const deliveryFee = data.deliveryMethod === "DELIVERY" ? 5.99 : 0;
    const total = subtotal + tax + deliveryFee;

    // Simulate payment resolution
    const paymentStatus = data.paymentMethod === "CASH" ? "PENDING" : "PAID";

    // Create the order inside transaction
    const order = await db.$transaction(async (tx) => {
      // 1. Create order
      const newOrder = await tx.order.create({
        data: {
          userId: data.userId || null,
          customerName: data.customerName,
          customerEmail: data.customerEmail,
          customerPhone: data.customerPhone,
          deliveryMethod: data.deliveryMethod,
          address: data.address || null,
          paymentMethod: data.paymentMethod,
          paymentStatus,
          status: "PENDING",
          subtotal,
          tax,
          deliveryFee,
          total,
          notes: data.notes || null,
          orderItems: {
            create: data.items.map((item) => ({
              menuItemId: item.menuItemId,
              quantity: item.quantity,
              price: item.price,
            })),
          },
        },
      });

      // 2. If user is logged in, calculate and award loyalty points
      if (data.userId) {
        // 1 point per $10 spent
        const pointsEarned = Math.floor(total / 10);
        if (pointsEarned > 0) {
          await tx.user.update({
            where: { id: data.userId },
            data: {
              loyaltyPoints: {
                increment: pointsEarned,
              },
            },
          });
        }
      }

      return newOrder;
    });

    console.log(`Order ${order.id} placed successfully. Email receipt sent to ${data.customerEmail} (logged to console).`);
    revalidatePath("/admin/orders");
    return { success: true, orderId: order.id };
  } catch (error: any) {
    console.error("Order creation failed:", error);
    return { success: false, error: error.message || "Failed to process order" };
  }
}

export async function getOrderById(id: string) {
  try {
    return await db.order.findUnique({
      where: { id },
      include: {
        orderItems: {
          include: {
            menuItem: true,
          },
        },
      },
    });
  } catch (error) {
    console.error(`Failed to fetch order ${id}:`, error);
    return null;
  }
}

export async function getUserOrders(email: string) {
  try {
    return await db.order.findMany({
      where: {
        customerEmail: email,
      },
      include: {
        orderItems: {
          include: {
            menuItem: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  } catch (error) {
    console.error("Failed to fetch user orders:", error);
    return [];
  }
}

// Admin Commands
export async function getAllOrders() {
  try {
    return await db.order.findMany({
      include: {
        orderItems: {
          include: {
            menuItem: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  } catch (error) {
    console.error("Failed to fetch all orders:", error);
    return [];
  }
}

export async function updateOrderStatus(orderId: string, status: string) {
  try {
    const updated = await db.order.update({
      where: { id: orderId },
      data: { status },
    });
    revalidatePath(`/order/confirmation/${orderId}`);
    revalidatePath("/admin/orders");
    return { success: true, order: updated };
  } catch (error: any) {
    console.error("Failed to update order status:", error);
    return { success: false, error: error.message };
  }
}

export async function updateOrderPaymentStatus(orderId: string, paymentStatus: string) {
  try {
    const updated = await db.order.update({
      where: { id: orderId },
      data: { paymentStatus },
    });
    revalidatePath("/admin/orders");
    return { success: true, order: updated };
  } catch (error: any) {
    console.error("Failed to update payment status:", error);
    return { success: false, error: error.message };
  }
}
