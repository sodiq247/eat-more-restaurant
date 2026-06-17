import React from "react";
import ClientLayout from "@/components/layout/ClientLayout";
import { Award, Heart, Star, Users, ChefHat, Flame } from "lucide-react";

export const metadata = {
  title: "About Us | Eat More Restaurant",
  description: "Discover the story, mission, and culinary philosophy behind Eat More Restaurant.",
};

const chefs = [
  { name: "Chef Adebayo Okoro", role: "Executive Chef", image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=400", bio: "With 18 years of international culinary experience, Chef Adebayo leads our kitchen with passion for authentic African-fusion cuisine." },
  { name: "Chef Amara Nwosu", role: "Pastry Chef", image: "https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&q=80&w=400", bio: "A classically trained pâtissier who crafts our dessert menu with European technique and tropical West-African ingredients." },
  { name: "Chef Emeka Obi", role: "Grill Master", image: "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?auto=format&fit=crop&q=80&w=400", bio: "Our dedicated grill specialist with a mastery of open-flame and charcoal cooking, responsible for every steak and kebab." },
];

const milestones = [
  { year: "2015", event: "Eat More Restaurant founded in Ikeja, Lagos" },
  { year: "2017", event: "Opened second branch in Lekki Phase 1" },
  { year: "2019", event: "Won 'Best New Restaurant' at Lagos Food Awards" },
  { year: "2021", event: "Expanded to Abuja with the Capital Branch" },
  { year: "2023", event: "Launched online ordering and catering services" },
  { year: "2025", event: "Featured in Michelin Guide Africa inaugural edition" },
];

export default function AboutPage() {
  return (
    <ClientLayout>
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=1600" alt="Restaurant Dining" className="h-full w-full object-cover brightness-[0.2]" />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/60" />
        </div>
        <div className="relative z-10 text-center space-y-4 px-4">
          <span className="text-xs text-amber-500 uppercase tracking-[0.3em] font-semibold">Our Heritage</span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-neutral-100">About Eat More</h1>
          <p className="max-w-xl mx-auto text-neutral-400 text-sm md:text-base">A decade of culinary excellence blending heritage recipes with modern innovation.</p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-neutral-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <span className="text-xs text-amber-500 uppercase tracking-[0.25em] font-semibold">Our Story</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-neutral-100">From A Single Kitchen To A Culinary Empire</h2>
            <p className="text-neutral-400 leading-relaxed">
              Eat More Restaurant began in 2015 as a small family kitchen on Allen Avenue, Ikeja. Founded by visionary restaurateur Adebayo Okoro, it was born from a simple belief: that world-class dining should celebrate African culinary traditions rather than imitate Western ones.
            </p>
            <p className="text-neutral-400 leading-relaxed">
              What started as a 30-seat neighborhood restaurant quickly became the go-to destination for food connoisseurs seeking authentic smoky Jollof rice, perfectly aged steaks, and inventive cocktails. Today, we operate three premium locations across Lagos and Abuja, serving over 250 guests daily.
            </p>
            <div className="flex gap-8 pt-4">
              <div className="text-center">
                <span className="text-3xl font-bold text-amber-500 font-serif">10+</span>
                <p className="text-xs text-neutral-500 mt-1">Years of Excellence</p>
              </div>
              <div className="text-center">
                <span className="text-3xl font-bold text-amber-500 font-serif">3</span>
                <p className="text-xs text-neutral-500 mt-1">Premium Branches</p>
              </div>
              <div className="text-center">
                <span className="text-3xl font-bold text-amber-500 font-serif">50+</span>
                <p className="text-xs text-neutral-500 mt-1">Expert Staff</p>
              </div>
            </div>
          </div>
          <div className="h-[500px] rounded-lg overflow-hidden border border-neutral-900">
            <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800" alt="Restaurant Interior" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-neutral-900/20 border-y border-neutral-900">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-neutral-950 border border-neutral-900 rounded-lg p-8 space-y-4">
            <div className="h-12 w-12 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
              <Heart className="h-6 w-6 text-amber-500" />
            </div>
            <h3 className="text-xl font-serif font-bold text-neutral-100">Our Mission</h3>
            <p className="text-sm text-neutral-400 leading-relaxed">
              To deliver world-class dining experiences that honour our African culinary heritage while pushing the boundaries of modern gastronomy. We source locally, cook passionately, and serve with excellence.
            </p>
          </div>
          <div className="bg-neutral-950 border border-neutral-900 rounded-lg p-8 space-y-4">
            <div className="h-12 w-12 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
              <Star className="h-6 w-6 text-amber-500" />
            </div>
            <h3 className="text-xl font-serif font-bold text-neutral-100">Our Vision</h3>
            <p className="text-sm text-neutral-400 leading-relaxed">
              To be the foremost premium restaurant brand in Africa, known globally for culinary innovation, sustainable practices, and an unwavering commitment to guest satisfaction.
            </p>
          </div>
        </div>
      </section>

      {/* Chef Profiles */}
      <section className="py-24 bg-neutral-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4">
            <span className="text-xs text-amber-500 uppercase tracking-[0.25em] font-semibold">Meet The Team</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-neutral-100">Our Culinary Artists</h2>
            <div className="h-0.5 w-16 bg-amber-500 mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {chefs.map((chef) => (
              <div key={chef.name} className="group border border-neutral-900 rounded-lg overflow-hidden bg-neutral-900/10 hover:border-amber-500/20 transition-all duration-300">
                <div className="h-72 overflow-hidden bg-neutral-800">
                  <img src={chef.image} alt={chef.name} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="font-serif font-bold text-lg text-neutral-100">{chef.name}</h3>
                  <span className="text-xs text-amber-500 font-semibold uppercase tracking-wider">{chef.role}</span>
                  <p className="text-xs text-neutral-400 leading-relaxed">{chef.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-neutral-900/20 border-t border-neutral-900">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-4">
            <span className="text-xs text-amber-500 uppercase tracking-[0.25em] font-semibold">Our Journey</span>
            <h2 className="text-3xl font-serif font-bold text-neutral-100">Milestones & Accolades</h2>
          </div>
          <div className="space-y-6">
            {milestones.map((m) => (
              <div key={m.year} className="flex gap-6 items-start group">
                <div className="shrink-0 w-16 text-right">
                  <span className="text-lg font-bold text-amber-500 font-serif">{m.year}</span>
                </div>
                <div className="relative flex-1 border-l-2 border-neutral-900 pl-6 pb-4 group-last:border-l-0">
                  <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 border-amber-500 bg-neutral-950" />
                  <p className="text-sm text-neutral-300">{m.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </ClientLayout>
  );
}
