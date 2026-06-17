"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import ClientLayout from "@/components/layout/ClientLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCart } from "@/context/CartContext";
import { useSession } from "next-auth/react";
import { createOrder } from "@/app/actions/order";
import { ShoppingBag, Truck, Store, CreditCard, Banknote, Trash2, Minus, Plus, AlertCircle } from "lucide-react";

export default function OrderPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const { cart, updateQuantity, removeFromCart, clearCart, deliveryMethod, setDeliveryMethod, subtotal, tax, deliveryFee, total } = useCart();
  const [form, setForm] = useState({
    name: session?.user?.name || "",
    email: session?.user?.email || "",
    phone: "",
    address: "",
    notes: "",
    paymentMethod: "STRIPE" as "STRIPE" | "PAYSTACK" | "CASH",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    if (deliveryMethod === "DELIVERY" && !form.address.trim()) {
      setError("Please enter a delivery address.");
      return;
    }
    setError("");
    setLoading(true);

    const result = await createOrder({
      userId: session?.user?.id,
      customerName: form.name,
      customerEmail: form.email,
      customerPhone: form.phone,
      deliveryMethod,
      address: deliveryMethod === "DELIVERY" ? form.address : undefined,
      paymentMethod: form.paymentMethod,
      notes: form.notes || undefined,
      items: cart.map((ci) => ({
        menuItemId: ci.menuItem.id,
        quantity: ci.quantity,
        price: ci.menuItem.price,
      })),
    });

    setLoading(false);
    if (result.success) {
      clearCart();
      router.push(`/order/confirmation/${result.orderId}`);
    } else {
      setError(result.error || "Order failed. Please try again.");
    }
  };

  if (cart.length === 0) {
    return (
      <ClientLayout>
        <section className="flex-1 flex items-center justify-center py-24 px-4">
          <div className="text-center space-y-6">
            <ShoppingBag className="h-20 w-20 text-neutral-700 mx-auto stroke-1" />
            <h1 className="text-2xl font-serif font-bold text-neutral-100">Your Cart is Empty</h1>
            <p className="text-sm text-neutral-500">Browse our menu and add items to start your order.</p>
            <Button onClick={() => router.push("/menu")}>Browse Menu</Button>
          </div>
        </section>
      </ClientLayout>
    );
  }

  return (
    <ClientLayout>
      <section className="py-16 bg-neutral-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-serif font-bold text-neutral-100 mb-10">Checkout</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Left Column - Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} id="checkout-form" className="space-y-8">
                {error && (
                  <div className="flex items-center gap-2 p-3 rounded bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                    <AlertCircle className="h-4 w-4 shrink-0" />{error}
                  </div>
                )}

                {/* Contact Info */}
                <div className="bg-neutral-900/30 border border-neutral-900 rounded-lg p-6 space-y-4">
                  <h2 className="font-serif font-bold text-lg text-neutral-100">Contact Information</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Full Name</Label>
                      <Input placeholder="John Doe" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                    </div>
                    <div className="space-y-2">
                      <Label>Email</Label>
                      <Input type="email" placeholder="you@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Phone Number</Label>
                    <Input type="tel" placeholder="+234 812 345 6789" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
                  </div>
                </div>

                {/* Delivery Method */}
                <div className="bg-neutral-900/30 border border-neutral-900 rounded-lg p-6 space-y-4">
                  <h2 className="font-serif font-bold text-lg text-neutral-100">Delivery Method</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <button type="button" onClick={() => setDeliveryMethod("DELIVERY")} className={`p-4 rounded-lg border text-center transition-all cursor-pointer ${deliveryMethod === "DELIVERY" ? "border-amber-500 bg-amber-500/5" : "border-neutral-800 hover:border-neutral-700"}`}>
                      <Truck className={`h-6 w-6 mx-auto mb-2 ${deliveryMethod === "DELIVERY" ? "text-amber-500" : "text-neutral-500"}`} />
                      <span className={`text-sm font-semibold ${deliveryMethod === "DELIVERY" ? "text-amber-500" : "text-neutral-400"}`}>Delivery</span>
                      <p className="text-[10px] text-neutral-500 mt-1">₦5.99 fee</p>
                    </button>
                    <button type="button" onClick={() => setDeliveryMethod("PICKUP")} className={`p-4 rounded-lg border text-center transition-all cursor-pointer ${deliveryMethod === "PICKUP" ? "border-amber-500 bg-amber-500/5" : "border-neutral-800 hover:border-neutral-700"}`}>
                      <Store className={`h-6 w-6 mx-auto mb-2 ${deliveryMethod === "PICKUP" ? "text-amber-500" : "text-neutral-500"}`} />
                      <span className={`text-sm font-semibold ${deliveryMethod === "PICKUP" ? "text-amber-500" : "text-neutral-400"}`}>Pickup</span>
                      <p className="text-[10px] text-neutral-500 mt-1">Free</p>
                    </button>
                  </div>
                  {deliveryMethod === "DELIVERY" && (
                    <div className="space-y-2">
                      <Label>Delivery Address</Label>
                      <Input placeholder="123 Your Street, City" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required />
                    </div>
                  )}
                </div>

                {/* Payment */}
                <div className="bg-neutral-900/30 border border-neutral-900 rounded-lg p-6 space-y-4">
                  <h2 className="font-serif font-bold text-lg text-neutral-100">Payment Method</h2>
                  <div className="grid grid-cols-3 gap-3">
                    {(["STRIPE", "PAYSTACK", "CASH"] as const).map((method) => (
                      <button key={method} type="button" onClick={() => setForm({ ...form, paymentMethod: method })} className={`p-3 rounded-lg border text-center transition-all cursor-pointer ${form.paymentMethod === method ? "border-amber-500 bg-amber-500/5" : "border-neutral-800 hover:border-neutral-700"}`}>
                        {method === "CASH" ? <Banknote className={`h-5 w-5 mx-auto mb-1 ${form.paymentMethod === method ? "text-amber-500" : "text-neutral-500"}`} /> : <CreditCard className={`h-5 w-5 mx-auto mb-1 ${form.paymentMethod === method ? "text-amber-500" : "text-neutral-500"}`} />}
                        <span className={`text-xs font-semibold ${form.paymentMethod === method ? "text-amber-500" : "text-neutral-400"}`}>{method === "CASH" ? "Cash" : method === "STRIPE" ? "Stripe" : "Paystack"}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <div className="bg-neutral-900/30 border border-neutral-900 rounded-lg p-6 space-y-4">
                  <Label>Order Notes (optional)</Label>
                  <textarea rows={2} placeholder="Special instructions..." value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="flex w-full rounded-md border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-neutral-100 placeholder:text-neutral-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 transition-all duration-200 resize-none" />
                </div>
              </form>
            </div>

            {/* Right Column - Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-neutral-900/30 border border-neutral-900 rounded-lg p-6 space-y-6">
                <h2 className="font-serif font-bold text-lg text-neutral-100">Order Summary</h2>

                <div className="space-y-3 max-h-72 overflow-y-auto">
                  {cart.map((ci) => (
                    <div key={ci.menuItem.id} className="flex items-center gap-3 p-2 rounded bg-neutral-900/40 border border-neutral-900/60">
                      <img src={ci.menuItem.imageUrl} alt={ci.menuItem.name} className="h-12 w-12 rounded object-cover bg-neutral-800" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-neutral-200 truncate">{ci.menuItem.name}</p>
                        <p className="text-[10px] text-amber-500">₦{ci.menuItem.price.toFixed(2)} × {ci.quantity}</p>
                      </div>
                      <div className="flex items-center gap-1 border border-neutral-800 rounded p-0.5">
                        <button onClick={() => updateQuantity(ci.menuItem.id, ci.quantity - 1)} className="p-1 text-neutral-500 hover:text-amber-500"><Minus className="h-3 w-3" /></button>
                        <span className="text-xs font-bold w-4 text-center">{ci.quantity}</span>
                        <button onClick={() => updateQuantity(ci.menuItem.id, ci.quantity + 1)} className="p-1 text-neutral-500 hover:text-amber-500"><Plus className="h-3 w-3" /></button>
                      </div>
                      <button onClick={() => removeFromCart(ci.menuItem.id)} className="p-1 text-neutral-600 hover:text-red-500"><Trash2 className="h-3.5 w-3.5" /></button>
                    </div>
                  ))}
                </div>

                <hr className="border-neutral-800" />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-neutral-400"><span>Subtotal</span><span>₦{subtotal.toFixed(2)}</span></div>
                  <div className="flex justify-between text-neutral-400"><span>VAT (7.5%)</span><span>₦{tax.toFixed(2)}</span></div>
                  <div className="flex justify-between text-neutral-400"><span>Delivery</span><span>{deliveryFee > 0 ? `₦${deliveryFee.toFixed(2)}` : "Free"}</span></div>
                  <hr className="border-neutral-800" />
                  <div className="flex justify-between font-bold text-lg"><span className="text-neutral-100">Total</span><span className="text-amber-500">₦{total.toFixed(2)}</span></div>
                </div>

                <Button type="submit" form="checkout-form" className="w-full" disabled={loading}>
                  {loading ? "Processing..." : `Place Order — ₦{total.toFixed(2)}`}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </ClientLayout>
  );
}
