import React from "react";
import ClientLayout from "@/components/layout/ClientLayout";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata = { title: "Locations | Eat More Restaurant", description: "Find an Eat More Restaurant branch near you with addresses, opening hours, and contact details." };

const branches = [
  { name: "Ikeja Main Outlet (HQ)", address: "24 Allen Avenue, Ikeja, Lagos, Nigeria", phone: "+234 812 345 6789", hours: "Mon - Sun: 8:00 AM - 11:00 PM", mapUrl: "https://maps.google.com/?q=Allen+Avenue+Ikeja+Lagos", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600" },
  { name: "Lekki Premium Lounge", address: "15 Admiralty Way, Lekki Phase 1, Lagos, Nigeria", phone: "+234 812 345 6790", hours: "Mon - Sun: 8:00 AM - Midnight", mapUrl: "https://maps.google.com/?q=Admiralty+Way+Lekki+Lagos", image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=600" },
  { name: "Abuja Capital Branch", address: "72 Aminu Kano Crescent, Wuse II, Abuja, Nigeria", phone: "+234 908 765 4321", hours: "Mon - Sun: 9:00 AM - 10:30 PM", mapUrl: "https://maps.google.com/?q=Aminu+Kano+Crescent+Wuse+Abuja", image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=600" },
];

export default function LocationsPage() {
  return (
    <ClientLayout>
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1600" alt="Locations" className="h-full w-full object-cover brightness-[0.2]" />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/60" />
        </div>
        <div className="relative z-10 text-center space-y-4 px-4">
          <span className="text-xs text-amber-500 uppercase tracking-[0.3em] font-semibold">Find Us</span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-neutral-100">Our Locations</h1>
        </div>
      </section>

      <section className="py-24 bg-neutral-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          {branches.map((branch, idx) => (
            <div key={idx} className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-neutral-900/20 border border-neutral-900 rounded-lg overflow-hidden">
              <div className="h-64 lg:h-80 overflow-hidden">
                <img src={branch.image} alt={branch.name} className="h-full w-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8 space-y-5">
                <h2 className="text-2xl font-serif font-bold text-neutral-100">{branch.name}</h2>
                <div className="space-y-3 text-sm text-neutral-400">
                  <div className="flex items-start gap-3"><MapPin className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" /><span>{branch.address}</span></div>
                  <div className="flex items-center gap-3"><Phone className="h-4 w-4 text-amber-500 shrink-0" /><span>{branch.phone}</span></div>
                  <div className="flex items-center gap-3"><Clock className="h-4 w-4 text-amber-500 shrink-0" /><span>{branch.hours}</span></div>
                </div>
                <div className="flex gap-3 pt-2">
                  <a href={branch.mapUrl} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="border-amber-500/30 text-amber-500 gap-1 text-xs">
                      <Navigation className="h-3.5 w-3.5" />Get Directions
                    </Button>
                  </a>
                  <Link href="/reservation">
                    <Button size="sm" className="text-xs">Reserve Here</Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </ClientLayout>
  );
}
