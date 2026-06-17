import React from "react";
import Link from "next/link";
import ClientLayout from "@/components/layout/ClientLayout";
import { Button } from "@/components/ui/button";
import { getMenuItems, getCategories } from "@/app/actions/menu";
import { getBlogPosts } from "@/app/actions/blog";
import { Calendar, ShoppingBag, Award, Heart, Shield, Star, Users, MapPin, ChevronRight, ArrowRight } from "lucide-react";

export default async function Home() {
  const featuredItems = await getMenuItems({ isFeatured: true });
  const popularItems = await getMenuItems({ isPopular: true });
  const latestBlogs = await getBlogPosts();

  const statistics = [
    { label: "Michelin Guide Mentions", value: "3", icon: Award },
    { label: "Daily Seats Reserved", value: "250+", icon: Calendar },
    { label: "Gourmet Orders Delivered", value: "15k+", icon: ShoppingBag },
    { label: "Five-Star Reviews", value: "4.8/5", icon: Star },
  ];

  const services = [
    {
      title: "Signature Dine-In",
      description: "Immerse yourself in a luxurious atmosphere with personalized service and chef explanations.",
      link: "/reservation",
      action: "Book Table",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Home Delivery",
      description: "Experience restaurant-quality gourmet meals delivered in thermal cases direct to your doorstep.",
      link: "/menu",
      action: "Order Online",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800",
    },
    {
      title: "Exclusive Catering",
      description: "Tailored menus, live cooking, and premium setup for weddings, corporate events, and galas.",
      link: "/catering",
      action: "Inquire Now",
      image: "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=800",
    },
  ];

  return (
    <ClientLayout>
      {/* 1. Full-Screen Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1600"
            alt="Premium Ribeye Steak Steakhouse Background"
            className="h-full w-full object-cover filter brightness-[0.25] scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/50" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-4 text-center space-y-6">
          <span className="text-amber-500 font-serif text-sm md:text-base tracking-[0.3em] uppercase block animate-fade-in">
            A Masterclass in Culinary Excellence
          </span>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-neutral-100 tracking-tight leading-tight">
            Indulge Your Senses At <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 drop-shadow-lg">
              Eat More Restaurant
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-lg text-neutral-400 font-sans font-light leading-relaxed">
            Where heritage recipes meet modern innovation. Savor award-winning smoky Jollof rice, dry-aged steaks, and cocktails crafted by master mixologists.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Link href="/menu">
              <Button size="lg" className="w-full sm:w-auto font-bold tracking-wide">
                <ShoppingBag className="mr-2 h-5 w-5 text-neutral-950 fill-neutral-950" />
                Order Online
              </Button>
            </Link>
            <Link href="/reservation">
              <Button size="lg" variant="glass" className="w-full sm:w-auto font-bold tracking-wide">
                <Calendar className="mr-2 h-5 w-5 text-amber-500" />
                Book A Table
              </Button>
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-[50%] -translate-x-[50%] flex flex-col items-center gap-2 text-xs text-neutral-500 tracking-widest uppercase animate-bounce">
          <span>Scroll Down</span>
          <div className="h-6 w-px bg-amber-500/40" />
        </div>
      </section>

      {/* 2. Restaurant Statistics Section */}
      <section className="py-12 bg-neutral-900/40 border-y border-neutral-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {statistics.map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center text-center p-4 border-r border-neutral-900 last:border-r-0">
                <div className="h-10 w-10 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-3">
                  <stat.icon className="h-5 w-5 text-amber-500" />
                </div>
                <span className="text-3xl font-bold text-neutral-100 font-serif tracking-tight">{stat.value}</span>
                <span className="text-xs text-neutral-500 uppercase mt-1 tracking-wider">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Dishes Showcase */}
      <section className="py-24 bg-neutral-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4">
            <span className="text-xs text-amber-500 uppercase tracking-[0.25em] font-semibold">Exquisite Creations</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-neutral-100">Featured Culinary Works</h2>
            <div className="h-0.5 w-16 bg-amber-500 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredItems.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="group relative rounded-lg border border-neutral-900 bg-neutral-900/20 hover:border-amber-500/30 transition-all duration-300 overflow-hidden flex flex-col h-full"
              >
                <div className="relative h-64 overflow-hidden bg-neutral-800">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-amber-500/90 text-neutral-950 text-xs font-bold px-2.5 py-1 rounded shadow-md">
                    Featured
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-4">
                      <h3 className="font-serif font-bold text-lg text-neutral-100 group-hover:text-amber-500 transition-colors">
                        {item.name}
                      </h3>
                      <span className="font-sans font-bold text-amber-500">₦{item.price.toFixed(2)}</span>
                    </div>
                    <p className="text-xs text-neutral-400 leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex justify-between items-center text-xs text-neutral-500 border-t border-neutral-900 pt-4">
                    <span>Prep: {item.prepTime} mins</span>
                    <Link href={`/menu#item-${item.id}`} className="flex items-center gap-1 text-amber-500 font-semibold hover:underline">
                      Order Item <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/menu">
              <Button variant="outline" className="border-amber-500/30 text-amber-500 px-8">
                View Entire Menu
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Chef Recommendations / Culinary Philosophy */}
      <section className="py-24 bg-neutral-900/20 border-y border-neutral-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <span className="text-xs text-amber-500 uppercase tracking-[0.25em] font-semibold">Master of Gastronomy</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-neutral-100">
              Where Spices Speak and Flavors Sing
            </h2>
            <p className="text-neutral-400 text-sm md:text-base leading-relaxed">
              &ldquo;Gastronomy is the art of using food to create happiness. At Eat More, we start with the purest ingredients—sourcing fresh herbs from local farms, selecting choice beef cuts, and letting our signature wood-fire work its magic. Every dish tells a story of passion, precision, and culinary artistry.&rdquo;
            </p>
            <div className="flex items-center gap-4 border-t border-neutral-900 pt-6">
              <img
                src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=200"
                alt="Chef Executive Profile"
                className="h-16 w-16 rounded-full object-cover border border-amber-500/30"
              />
              <div>
                <h4 className="font-serif font-bold text-neutral-200">Chef Executive de Cuisine</h4>
                <p className="text-xs text-neutral-500">Eat More Restaurant Group</p>
              </div>
            </div>
          </div>
          <div className="relative h-[450px] rounded-lg overflow-hidden border border-neutral-900 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800"
              alt="Kitchen Fire Cooking"
              className="h-full w-full object-cover filter brightness-[0.7]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 bg-neutral-950/80 backdrop-blur-md p-6 rounded border border-neutral-900 space-y-2">
              <span className="text-[10px] text-amber-500 uppercase tracking-widest font-semibold">Weekly recommendation</span>
              <h3 className="font-serif text-lg font-bold text-neutral-100">Aged Tomahawk (1kg)</h3>
              <p className="text-xs text-neutral-400">Indulgent dry-aged bone-in Ribeye steak seared over direct charcoal fire, served with roasted bone marrow.</p>
              <Link href="/menu" className="inline-block text-xs font-bold text-amber-500 hover:underline pt-2">
                Order Special Menu &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Featured Services */}
      <section className="py-24 bg-neutral-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4">
            <span className="text-xs text-amber-500 uppercase tracking-[0.25em] font-semibold">Gourmet Services</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-neutral-100">Tailored Hospitality</h2>
            <div className="h-0.5 w-16 bg-amber-500 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((srv, idx) => (
              <div
                key={idx}
                className="group rounded-lg border border-neutral-900 bg-neutral-900/10 overflow-hidden flex flex-col h-full hover:border-amber-500/20 transition-all duration-300"
              >
                <div className="h-48 overflow-hidden bg-neutral-800">
                  <img
                    src={srv.image}
                    alt={srv.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-2">
                    <h3 className="font-serif font-bold text-lg text-neutral-100">{srv.title}</h3>
                    <p className="text-xs text-neutral-400 leading-relaxed">{srv.description}</p>
                  </div>
                  <Link href={srv.link}>
                    <Button variant="outline" className="w-full text-xs border-neutral-800 text-neutral-300 group-hover:border-amber-500 group-hover:text-amber-500">
                      {srv.action}
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Customer Testimonials */}
      <section className="py-24 bg-neutral-900/20 border-t border-neutral-900">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12 text-center">
          <span className="text-xs text-amber-500 uppercase tracking-[0.25em] font-semibold">Connoisseur Reviews</span>
          <h2 className="text-3xl font-serif font-bold text-neutral-100">Client Testimonials</h2>

          <div className="bg-neutral-950/60 p-8 rounded-lg border border-neutral-900 relative">
            <span className="text-7xl font-serif text-amber-500/10 absolute top-4 left-4 leading-none">&ldquo;</span>
            <p className="text-neutral-300 text-sm md:text-lg italic leading-relaxed relative z-10">
              &ldquo;The Seafood Jollof is absolutely transcendent. It rivals the best fine dining I have experienced globally. The smoky infusion is perfect, and the customer service is impeccable.&rdquo;
            </p>
            <div className="mt-6">
              <h4 className="font-serif font-semibold text-neutral-200">Marcus Aurelius</h4>
              <p className="text-xs text-neutral-500 mt-0.5">International Food Critic</p>
              <div className="flex gap-1 justify-center mt-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4.5 w-4.5 fill-amber-500 text-amber-500" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Latest Blog Articles */}
      <section className="py-24 bg-neutral-950 border-t border-neutral-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center space-y-4">
            <span className="text-xs text-amber-500 uppercase tracking-[0.25em] font-semibold">Epicurean Musings</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-neutral-100">From the Chef&apos;s Journal</h2>
            <div className="h-0.5 w-16 bg-amber-500 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {latestBlogs.slice(0, 2).map((blog) => (
              <div
                key={blog.id}
                className="group border border-neutral-900 rounded-lg overflow-hidden bg-neutral-900/10 hover:border-amber-500/20 transition-all duration-300 flex flex-col md:flex-row"
              >
                <div className="h-48 md:h-auto md:w-48 overflow-hidden shrink-0 bg-neutral-800">
                  <img
                    src={blog.imageUrl}
                    alt={blog.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="text-[10px] text-amber-500 font-semibold uppercase">{blog.tags.split(",")[0] || "Dining"}</span>
                    <h3 className="font-serif font-bold text-base text-neutral-100 group-hover:text-amber-500 transition-colors">
                      {blog.title}
                    </h3>
                    <p className="text-xs text-neutral-400 leading-relaxed line-clamp-2">
                      {blog.summary}
                    </p>
                  </div>
                  <Link href={`/blog/${blog.slug}`} className="text-xs font-bold text-amber-500 hover:underline inline-flex items-center gap-1 pt-2">
                    Read Article <ChevronRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </ClientLayout>
  );
}
