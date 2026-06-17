"use client";

import React, { useState } from "react";
import ClientLayout from "@/components/layout/ClientLayout";

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800", category: "food", alt: "Aged Ribeye Steak" },
  { src: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&q=80&w=800", category: "food", alt: "Jollof Rice" },
  { src: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=800", category: "food", alt: "Lava Cake" },
  { src: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=800", category: "food", alt: "Salmon" },
  { src: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800", category: "food", alt: "Truffle Fries" },
  { src: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800", category: "food", alt: "Chapman Cocktail" },
  { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800", category: "restaurant", alt: "Dining Hall" },
  { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800", category: "restaurant", alt: "Restaurant Interior" },
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=800", category: "restaurant", alt: "Fine Dining Setting" },
  { src: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800", category: "restaurant", alt: "Open Kitchen" },
  { src: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=800", category: "events", alt: "Corporate Event" },
  { src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&q=80&w=800", category: "events", alt: "Private Party" },
  { src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=800", category: "events", alt: "Outdoor Event" },
  { src: "https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&q=80&w=800", category: "food", alt: "Tomahawk Steak" },
];

const categories = ["all", "food", "restaurant", "events"];

export default function GalleryPage() {
  const [active, setActive] = useState("all");
  const filtered = active === "all" ? galleryImages : galleryImages.filter((img) => img.category === active);

  return (
    <ClientLayout>
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=1600" alt="Gallery" className="h-full w-full object-cover brightness-[0.2]" />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/60" />
        </div>
        <div className="relative z-10 text-center space-y-4 px-4">
          <span className="text-xs text-amber-500 uppercase tracking-[0.3em] font-semibold">Visual Journey</span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-neutral-100">Gallery</h1>
        </div>
      </section>

      <section className="py-16 bg-neutral-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex justify-center gap-2">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setActive(cat)} className={`px-4 py-1.5 text-xs font-semibold rounded-full border capitalize transition-all cursor-pointer ${active === cat ? "border-amber-500 bg-amber-500/10 text-amber-500" : "border-neutral-800 text-neutral-400 hover:border-neutral-700"}`}>
                {cat}
              </button>
            ))}
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {filtered.map((img, idx) => (
              <div key={idx} className="break-inside-avoid rounded-lg overflow-hidden border border-neutral-900 group">
                <img src={img.src} alt={img.alt} className="w-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                <div className="p-3 bg-neutral-900/30">
                  <p className="text-xs text-neutral-400 font-serif">{img.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </ClientLayout>
  );
}
