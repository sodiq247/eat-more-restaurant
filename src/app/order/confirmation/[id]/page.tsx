import React from "react";
import ClientLayout from "@/components/layout/ClientLayout";
import { getOrderById } from "@/app/actions/order";
import { CheckCircle2, Package, Clock } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function OrderConfirmationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const order = await getOrderById(id);

  if (!order) {
    return (
      <ClientLayout>
        <section className="flex-1 flex items-center justify-center py-24">
          <div className="text-center space-y-4">
            <h1 className="text-2xl font-serif font-bold text-neutral-100">Order Not Found</h1>
            <Link href="/menu"><Button variant="outline">Back to Menu</Button></Link>
          </div>
        </section>
      </ClientLayout>
    );
  }

  const statusColors: Record<string, string> = {
    PENDING: "text-yellow-500 border-yellow-500/20 bg-yellow-500/5",
    CONFIRMED: "text-blue-500 border-blue-500/20 bg-blue-500/5",
    PREPARING: "text-orange-500 border-orange-500/20 bg-orange-500/5",
    EN_ROUTE: "text-cyan-500 border-cyan-500/20 bg-cyan-500/5",
    DELIVERED: "text-emerald-500 border-emerald-500/20 bg-emerald-500/5",
    CANCELLED: "text-red-500 border-red-500/20 bg-red-500/5",
  };

  return (
    <ClientLayout>
      <section className="py-24 bg-neutral-950">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-4">
            <CheckCircle2 className="h-16 w-16 text-emerald-500 mx-auto" />
            <h1 className="text-3xl font-serif font-bold text-neutral-100">Order Placed!</h1>
            <p className="text-sm text-neutral-400">Thank you, {order.customerName}. Your order has been received.</p>
          </div>

          <div className="bg-neutral-900/30 border border-neutral-900 rounded-lg p-6 space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-xs text-neutral-500">Order ID</p>
                <p className="text-sm font-mono text-neutral-300">{order.id.slice(0, 8)}...</p>
              </div>
              <span className={`px-3 py-1 text-xs font-bold rounded border ${statusColors[order.status] || "text-neutral-400"}`}>
                {order.status}
              </span>
            </div>

            <hr className="border-neutral-800" />

            <div className="space-y-3">
              {order.orderItems.map((oi) => (
                <div key={oi.id} className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-3">
                    <img src={oi.menuItem.imageUrl} alt={oi.menuItem.name} className="h-10 w-10 rounded object-cover bg-neutral-800" />
                    <div>
                      <p className="text-neutral-200 font-semibold">{oi.menuItem.name}</p>
                      <p className="text-xs text-neutral-500">Qty: {oi.quantity}</p>
                    </div>
                  </div>
                  <span className="text-neutral-300">₦{(oi.price * oi.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <hr className="border-neutral-800" />

            <div className="space-y-1 text-sm">
              <div className="flex justify-between text-neutral-400"><span>Subtotal</span><span>₦{order.subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between text-neutral-400"><span>Tax</span><span>₦{order.tax.toFixed(2)}</span></div>
              <div className="flex justify-between text-neutral-400"><span>Delivery</span><span>{order.deliveryFee > 0 ? `₦${order.deliveryFee.toFixed(2)}` : "Free"}</span></div>
              <div className="flex justify-between font-bold text-lg pt-2 border-t border-neutral-800"><span className="text-neutral-100">Total</span><span className="text-amber-500">₦{order.total.toFixed(2)}</span></div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs text-neutral-400 pt-4 border-t border-neutral-800">
              <div><span className="text-neutral-500">Method:</span> {order.deliveryMethod}</div>
              <div><span className="text-neutral-500">Payment:</span> {order.paymentMethod} ({order.paymentStatus})</div>
            </div>
          </div>

          <div className="flex gap-4 justify-center">
            <Link href="/menu"><Button variant="outline" className="border-amber-500/30 text-amber-500">Order More</Button></Link>
            <Link href="/dashboard"><Button variant="secondary">View Dashboard</Button></Link>
          </div>
        </div>
      </section>
    </ClientLayout>
  );
}
