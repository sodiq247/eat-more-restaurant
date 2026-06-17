"use client";

import React, { useState } from "react";
import ClientLayout from "@/components/layout/ClientLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { submitCateringInquiry } from "@/app/actions/catering";
import { CheckCircle2, AlertCircle, Star } from "lucide-react";

const packages = [
  { name: "Bronze", price: "From ₦500,000", guests: "Up to 30 guests", features: ["Buffet Setup", "2 Main Courses", "Beverages", "Basic Décor"] },
  { name: "Silver", price: "From ₦1,200,000", guests: "Up to 80 guests", features: ["Full Buffet", "4 Main Courses", "Cocktails & Drinks", "Premium Décor", "Service Staff"] },
  { name: "Gold", price: "From ₦3,000,000", guests: "Up to 200 guests", features: ["Live Cooking Stations", "6 Main Courses", "Open Bar", "Luxury Décor", "MC & Entertainment", "Dedicated Coordinator"] },
  { name: "Platinum", price: "Custom", guests: "Unlimited guests", features: ["Everything in Gold", "Multi-Venue Support", "Celebrity Chef Appearance", "Custom Branding", "VIP Concierge"] },
];

const eventTypes = ["Wedding", "Corporate", "Birthday", "Anniversary", "Graduation", "Funeral Reception", "Product Launch", "Other"];

export default function CateringPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", eventDate: "", guestCount: "", eventType: "Wedding", packageType: "Silver", notes: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const result = await submitCateringInquiry({ ...form, guestCount: parseInt(form.guestCount) });
    setLoading(false);
    if (result.success) setSubmitted(true);
    else setError(result.error || "Submission failed.");
  };

  return (
    <ClientLayout>
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=1600" alt="Catering" className="h-full w-full object-cover brightness-[0.2]" />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/60" />
        </div>
        <div className="relative z-10 text-center space-y-4 px-4">
          <span className="text-xs text-amber-500 uppercase tracking-[0.3em] font-semibold">Premium Events</span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-neutral-100">Catering & Events</h1>
        </div>
      </section>

      {/* Packages */}
      <section className="py-24 bg-neutral-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4">
            <span className="text-xs text-amber-500 uppercase tracking-[0.25em] font-semibold">Choose Your Package</span>
            <h2 className="text-3xl font-serif font-bold text-neutral-100">Event Packages</h2>
            <div className="h-0.5 w-16 bg-amber-500 mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {packages.map((pkg) => (
              <div key={pkg.name} className={`border rounded-lg p-6 space-y-4 flex flex-col ${pkg.name === "Gold" ? "border-amber-500 bg-amber-500/5 relative" : "border-neutral-900 bg-neutral-900/10"}`}>
                {pkg.name === "Gold" && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 text-neutral-950 text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1"><Star className="h-3 w-3 fill-neutral-950" />Most Popular</span>}
                <h3 className="text-lg font-serif font-bold text-neutral-100">{pkg.name}</h3>
                <p className="text-2xl font-bold text-amber-500">{pkg.price}</p>
                <p className="text-xs text-neutral-500">{pkg.guests}</p>
                <ul className="flex-1 space-y-2">
                  {pkg.features.map((f) => (
                    <li key={f} className="text-xs text-neutral-400 flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-amber-500 shrink-0" />{f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section className="py-24 bg-neutral-900/20 border-t border-neutral-900">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          {submitted ? (
            <div className="text-center space-y-6 bg-neutral-950 border border-neutral-900 rounded-lg p-12">
              <CheckCircle2 className="h-16 w-16 text-emerald-500 mx-auto" />
              <h2 className="text-2xl font-serif font-bold text-neutral-100">Inquiry Received!</h2>
              <p className="text-sm text-neutral-400">Our catering team will contact you within 24 hours.</p>
              <Button onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", eventDate: "", guestCount: "", eventType: "Wedding", packageType: "Silver", notes: "" }); }} variant="outline" className="border-amber-500/30 text-amber-500">New Inquiry</Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 bg-neutral-950 border border-neutral-900 rounded-lg p-8">
              <h2 className="text-xl font-serif font-bold text-neutral-100 text-center">Request A Quote</h2>
              {error && <div className="flex items-center gap-2 p-3 rounded bg-red-500/10 border border-red-500/20 text-red-400 text-sm"><AlertCircle className="h-4 w-4 shrink-0" />{error}</div>}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2"><Label>Full Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
                <div className="space-y-2"><Label>Email</Label><Input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2"><Label>Phone</Label><Input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required /></div>
                <div className="space-y-2"><Label>Event Date</Label><Input type="date" value={form.eventDate} onChange={(e) => setForm({ ...form, eventDate: e.target.value })} required /></div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-2"><Label>Guest Count</Label><Input type="number" min="10" value={form.guestCount} onChange={(e) => setForm({ ...form, guestCount: e.target.value })} required /></div>
                <div className="space-y-2">
                  <Label>Event Type</Label>
                  <select value={form.eventType} onChange={(e) => setForm({ ...form, eventType: e.target.value })} className="flex h-10 w-full rounded-md border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 cursor-pointer">
                    {eventTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>Package</Label>
                  <select value={form.packageType} onChange={(e) => setForm({ ...form, packageType: e.target.value })} className="flex h-10 w-full rounded-md border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 cursor-pointer">
                    {packages.map((p) => <option key={p.name} value={p.name}>{p.name}</option>)}
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Additional Notes</Label>
                <textarea rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Theme, dietary restrictions, venue details..." className="flex w-full rounded-md border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-neutral-100 placeholder:text-neutral-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 resize-none" />
              </div>
              <Button type="submit" className="w-full" disabled={loading}>{loading ? "Submitting..." : "Submit Inquiry"}</Button>
            </form>
          )}
        </div>
      </section>
    </ClientLayout>
  );
}
