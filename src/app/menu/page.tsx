"use client";

import React, { useState, useEffect, useMemo } from "react";
import ClientLayout from "@/components/layout/ClientLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart, type MenuItem } from "@/context/CartContext";
import { Search, ShoppingBag, Clock, Star, Plus, Filter } from "lucide-react";

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface MenuItemWithCategory extends MenuItem {
  category: Category;
  reviews: { rating: number }[];
}

export default function MenuPage() {
  const { addToCart } = useCart();
  const [items, setItems] = useState<MenuItemWithCategory[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [dietaryFilter, setDietaryFilter] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/menu");
      const data = await res.json();
      setItems(data.items || []);
      setCategories(data.categories || []);
      setLoading(false);
    }
    load();
  }, []);

  const filtered = useMemo(() => {
    let result = items;
    if (activeCategory !== "all") {
      result = result.filter((i) => i.categoryId === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter((i) => i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q));
    }
    if (dietaryFilter) {
      result = result.filter((i) => i.dietaryTags.includes(dietaryFilter));
    }
    return result;
  }, [items, activeCategory, searchQuery, dietaryFilter]);

  const dietaryOptions = ["VEGAN", "VEGETARIAN", "GLUTEN_FREE", "SPICY", "SEAFOOD"];

  const handleAddToCart = (item: MenuItemWithCategory) => {
    addToCart(item);
  };

  return (
    <ClientLayout>
      {/* Hero */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1600" alt="Food Spread" className="h-full w-full object-cover brightness-[0.2]" />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/60" />
        </div>
        <div className="relative z-10 text-center space-y-4 px-4">
          <span className="text-xs text-amber-500 uppercase tracking-[0.3em] font-semibold">Curated Selections</span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-neutral-100">Our Menu</h1>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-20 z-30 bg-neutral-950/95 backdrop-blur-md border-b border-neutral-900 py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          {/* Search */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
            <Input placeholder="Search dishes..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10 bg-neutral-900" />
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap justify-center gap-2">
            <button onClick={() => setActiveCategory("all")} className={`px-4 py-1.5 text-xs font-semibold rounded-full border transition-all cursor-pointer ${activeCategory === "all" ? "border-amber-500 bg-amber-500/10 text-amber-500" : "border-neutral-800 text-neutral-400 hover:border-neutral-700"}`}>
              All
            </button>
            {categories.map((cat) => (
              <button key={cat.id} onClick={() => setActiveCategory(cat.id)} className={`px-4 py-1.5 text-xs font-semibold rounded-full border transition-all cursor-pointer ${activeCategory === cat.id ? "border-amber-500 bg-amber-500/10 text-amber-500" : "border-neutral-800 text-neutral-400 hover:border-neutral-700"}`}>
                {cat.name}
              </button>
            ))}
          </div>

          {/* Dietary Toggles */}
          <div className="flex flex-wrap justify-center gap-2">
            <Filter className="h-4 w-4 text-neutral-500 mr-1 self-center" />
            {dietaryOptions.map((tag) => (
              <button key={tag} onClick={() => setDietaryFilter(dietaryFilter === tag ? null : tag)} className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded border transition-all cursor-pointer ${dietaryFilter === tag ? "border-amber-500 bg-amber-500/10 text-amber-500" : "border-neutral-900 text-neutral-500 hover:border-neutral-800"}`}>
                {tag.replace("_", " ")}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Grid */}
      <section className="py-16 bg-neutral-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="text-center py-20"><p className="text-neutral-500 animate-pulse">Loading gourmet selections...</p></div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 space-y-2">
              <p className="text-neutral-400 font-serif text-lg">No dishes found</p>
              <p className="text-xs text-neutral-600">Try adjusting your search or filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.map((item) => {
                const avgRating = item.reviews.length > 0 ? (item.reviews.reduce((s, r) => s + r.rating, 0) / item.reviews.length).toFixed(1) : null;
                return (
                  <div key={item.id} id={`item-${item.id}`} className="group border border-neutral-900 rounded-lg overflow-hidden bg-neutral-900/10 hover:border-amber-500/20 transition-all duration-300 flex flex-col">
                    <div className="relative h-52 overflow-hidden bg-neutral-800">
                      <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      {item.isFeatured && <span className="absolute top-3 left-3 bg-amber-500/90 text-neutral-950 text-[10px] font-bold px-2 py-0.5 rounded">Featured</span>}
                      {item.isPopular && <span className="absolute top-3 right-3 bg-rose-500/90 text-white text-[10px] font-bold px-2 py-0.5 rounded">Popular</span>}
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                      <div className="space-y-1.5">
                        <div className="flex justify-between items-start gap-2">
                          <h3 className="font-serif font-bold text-base text-neutral-100 group-hover:text-amber-500 transition-colors leading-snug">{item.name}</h3>
                          <span className="font-bold text-amber-500 shrink-0">₦{item.price.toFixed(2)}</span>
                        </div>
                        <p className="text-[11px] text-neutral-500 leading-relaxed line-clamp-2">{item.description}</p>
                        {/* Tags */}
                        <div className="flex flex-wrap gap-1 pt-1">
                          {item.dietaryTags.split(",").filter(Boolean).map((tag) => (
                            <span key={tag} className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border border-neutral-800 text-neutral-500">{tag.replace("_", " ")}</span>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-neutral-900">
                        <div className="flex items-center gap-3 text-xs text-neutral-500">
                          <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{item.prepTime}m</span>
                          {avgRating && <span className="flex items-center gap-1"><Star className="h-3 w-3 fill-amber-500 text-amber-500" />{avgRating}</span>}
                        </div>
                        <Button size="sm" className="h-8 px-3 text-xs gap-1" onClick={() => handleAddToCart(item)}>
                          <Plus className="h-3 w-3" /> Add
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </ClientLayout>
  );
}
