import React from "react";
import Link from "next/link";
import ClientLayout from "@/components/layout/ClientLayout";
import { Button } from "@/components/ui/button";
import { Utensils, Truck, ShoppingBag, PartyPopper, Building2, TreePalm, ChevronRight } from "lucide-react";

export const metadata = { title: "Services | Eat More Restaurant", description: "Explore our premium dining, delivery, takeaway, catering, and event hosting services." };

const services = [
  { icon: Utensils, title: "Signature Dine-In", description: "Experience our award-winning dishes in an elegant, luxurious atmosphere with attentive, personalized table service. Our sommeliers pair wines and cocktails with each course.", image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800", link: "/reservation", action: "Book Table" },
  { icon: Truck, title: "Home Delivery", description: "Restaurant-quality meals delivered in thermal-insulated packaging to preserve freshness. Available across Lagos and Abuja with real-time tracking.", image: "https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&q=80&w=800", link: "/menu", action: "Order Now" },
  { icon: ShoppingBag, title: "Express Takeaway", description: "Order ahead online and pick up your freshly prepared meals at any of our branches. Skip the queue with priority express pickup counters.", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800", link: "/menu", action: "Order Pickup" },
  { icon: PartyPopper, title: "Private Events & Parties", description: "Host your birthday, anniversary, or celebratory dinner in our exclusive private dining rooms. Bespoke menus, dedicated staff, and elegant décor included.", image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=800", link: "/catering", action: "Plan Event" },
  { icon: Building2, title: "Corporate Catering", description: "Professional catering solutions for board meetings, conferences, and corporate retreats. Hot buffets, packed lunches, and cocktail reception packages available.", image: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=800", link: "/catering", action: "Get Quote" },
  { icon: TreePalm, title: "Outdoor Catering", description: "From garden weddings to beach parties—our outdoor catering team brings the full Eat More kitchen experience to any open-air venue with live cooking stations.", image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=800", link: "/catering", action: "Inquire" },
];

export default function ServicesPage() {
  return (
    <ClientLayout>
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=1600" alt="Service" className="h-full w-full object-cover brightness-[0.2]" />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/60" />
        </div>
        <div className="relative z-10 text-center space-y-4 px-4">
          <span className="text-xs text-amber-500 uppercase tracking-[0.3em] font-semibold">What We Offer</span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-neutral-100">Our Services</h1>
        </div>
      </section>

      <section className="py-24 bg-neutral-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {services.map((srv, idx) => (
            <div key={idx} className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${idx % 2 === 1 ? "lg:direction-rtl" : ""}`}>
              <div className={`h-80 rounded-lg overflow-hidden border border-neutral-900 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <img src={srv.image} alt={srv.title} className="h-full w-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
              <div className={`space-y-4 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="h-12 w-12 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                  <srv.icon className="h-6 w-6 text-amber-500" />
                </div>
                <h2 className="text-2xl font-serif font-bold text-neutral-100">{srv.title}</h2>
                <p className="text-sm text-neutral-400 leading-relaxed">{srv.description}</p>
                <Link href={srv.link}>
                  <Button variant="outline" className="border-amber-500/30 text-amber-500 gap-1">
                    {srv.action} <ChevronRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </ClientLayout>
  );
}
