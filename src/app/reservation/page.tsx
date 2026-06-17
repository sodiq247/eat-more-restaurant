"use client";

import React, { useState } from "react";
import ClientLayout from "@/components/layout/ClientLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createReservation } from "@/app/actions/reservation";
import { Calendar, Clock, Users, CheckCircle2, AlertCircle } from "lucide-react";
import { useSession } from "next-auth/react";

const timeSlots = ["11:00", "11:30", "12:00", "12:30", "13:00", "13:30", "14:00", "17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"];

export default function ReservationPage() {
  const { data: session } = useSession();
  const [form, setForm] = useState({
    name: session?.user?.name || "",
    email: session?.user?.email || "",
    phone: "",
    date: "",
    time: "",
    guestCount: "2",
    specialRequests: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await createReservation({
      userId: session?.user?.id,
      name: form.name,
      email: form.email,
      phone: form.phone,
      date: form.date,
      time: form.time,
      guestCount: parseInt(form.guestCount),
      specialRequests: form.specialRequests || undefined,
    });

    setLoading(false);
    if (result.success) {
      setSubmitted(true);
    } else {
      setError(result.error || "Booking failed.");
    }
  };

  return (
    <ClientLayout>
      {/* Hero */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1600" alt="Restaurant Table" className="h-full w-full object-cover brightness-[0.2]" />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/60" />
        </div>
        <div className="relative z-10 text-center space-y-4 px-4">
          <span className="text-xs text-amber-500 uppercase tracking-[0.3em] font-semibold">Fine Dining Awaits</span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-neutral-100">Reserve A Table</h1>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-24 bg-neutral-950">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          {submitted ? (
            <div className="text-center space-y-6 bg-neutral-900/30 border border-neutral-900 rounded-lg p-12">
              <CheckCircle2 className="h-16 w-16 text-emerald-500 mx-auto" />
              <h2 className="text-2xl font-serif font-bold text-neutral-100">Reservation Confirmed!</h2>
              <p className="text-sm text-neutral-400">
                Your table for <span className="text-amber-500 font-semibold">{form.guestCount} guests</span> on{" "}
                <span className="text-amber-500 font-semibold">{form.date}</span> at{" "}
                <span className="text-amber-500 font-semibold">{form.time}</span> has been received.
              </p>
              <p className="text-xs text-neutral-500">A confirmation email will be sent to {form.email}.</p>
              <Button onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", date: "", time: "", guestCount: "2", specialRequests: "" }); }} variant="outline" className="border-amber-500/30 text-amber-500">
                Make Another Booking
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 bg-neutral-900/30 border border-neutral-900 rounded-lg p-8">
              <h2 className="text-xl font-serif font-bold text-neutral-100 text-center">Booking Details</h2>

              {error && (
                <div className="flex items-center gap-2 p-3 rounded bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="res-name">Full Name</Label>
                  <Input id="res-name" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="res-email">Email</Label>
                  <Input id="res-email" type="email" placeholder="you@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="res-phone">Phone Number</Label>
                  <Input id="res-phone" type="tel" placeholder="+234 812 345 6789" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="res-guests">Number of Guests</Label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
                    <Input id="res-guests" type="number" min="1" max="20" value={form.guestCount} onChange={(e) => setForm({ ...form, guestCount: e.target.value })} required className="pl-10" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="res-date">Preferred Date</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
                  <Input id="res-date" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required className="pl-10" />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Preferred Time</Label>
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                  {timeSlots.map((slot) => (
                    <button key={slot} type="button" onClick={() => setForm({ ...form, time: slot })} className={`py-2 text-xs font-semibold rounded border transition-all cursor-pointer ${form.time === slot ? "border-amber-500 bg-amber-500/10 text-amber-500" : "border-neutral-800 text-neutral-400 hover:border-neutral-700"}`}>
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="res-special">Special Requests (optional)</Label>
                <textarea
                  id="res-special"
                  rows={3}
                  placeholder="Birthday celebrations, dietary needs, wheelchair access..."
                  value={form.specialRequests}
                  onChange={(e) => setForm({ ...form, specialRequests: e.target.value })}
                  className="flex w-full rounded-md border border-neutral-800 bg-neutral-950 px-3 py-2 text-sm text-neutral-100 placeholder:text-neutral-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 transition-all duration-200 resize-none"
                />
              </div>

              <Button type="submit" className="w-full" disabled={loading || !form.time}>
                {loading ? "Booking..." : "Confirm Reservation"}
              </Button>
            </form>
          )}
        </div>
      </section>
    </ClientLayout>
  );
}
