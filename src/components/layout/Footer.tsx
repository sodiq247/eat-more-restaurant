"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const branches = [
  {
    name: "Ikeja Main Outlet (HQ)",
    address: "24 Allen Avenue, Ikeja, Lagos, Nigeria",
    phone: "+234 812 345 6789",
    hours: "Mon - Sun: 8:00 AM - 11:00 PM",
  },
  {
    name: "Lekki Premium Lounge",
    address: "15 Admiralty Way, Lekki Phase 1, Lagos, Nigeria",
    phone: "+234 812 345 6790",
    hours: "Mon - Sun: 8:00 AM - Midnight",
  },
  {
    name: "Abuja Capital Branch",
    address: "72 Aminu Kano Crescent, Wuse II, Abuja, Nigeria",
    phone: "+234 908 765 4321",
    hours: "Mon - Sun: 9:00 AM - 10:30 PM",
  },
];

export default function Footer() {
  const [selectedBranch, setSelectedBranch] = useState(0);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="w-full bg-neutral-950 border-t border-neutral-900 text-neutral-400 font-sans">
      {/* Top Section */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Brand Story */}
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2 group">
            <img
              src="/logo.png"
              alt="Eat More Logo e"
              className="h-12 w-12 rounded-full border border-amber-500/20 group-hover:border-amber-500/50 transition-colors object-cover"
            />
            <div className="flex flex-col items-center">
              <p className="text-[10px] font-bold tracking-wider text-amber-500 hover:text-amber-400 transition-colors">
                EAT MORE
              </p>
              <p className="text-[6px] font-bold tracking-wider text-amber-500 hover:text-amber-400 transition-colors">
                RESTAURANT
              </p>
            </div>

          </Link>
          <p className="text-sm text-neutral-400 leading-relaxed max-w-xs">
            Indulge in a premium dining experience that blends authentic African-fusion flavors with contemporary fine dining.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 rounded-full border border-neutral-900 hover:border-amber-500 hover:text-amber-500 transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="#" className="p-2 rounded-full border border-neutral-900 hover:border-amber-500 hover:text-amber-500 transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="#" className="p-2 rounded-full border border-neutral-900 hover:border-amber-500 hover:text-amber-500 transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h4 className="text-sm font-semibold tracking-wider text-neutral-100 font-serif">Quick Navigation</h4>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            <li><Link href="/" className="hover:text-amber-500 transition-colors">Home</Link></li>
            <li><Link href="/menu" className="hover:text-amber-500 transition-colors">Menu</Link></li>
            <li><Link href="/about" className="hover:text-amber-500 transition-colors">About Us</Link></li>
            <li><Link href="/services" className="hover:text-amber-500 transition-colors">Services</Link></li>
            <li><Link href="/catering" className="hover:text-amber-500 transition-colors">Catering</Link></li>
            <li><Link href="/locations" className="hover:text-amber-500 transition-colors">Locations</Link></li>
            <li><Link href="/blog" className="hover:text-amber-500 transition-colors">Blog</Link></li>
            <li><Link href="/contact" className="hover:text-amber-500 transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Dynamic Branch Selector */}
        <div className="space-y-4">
          <h4 className="text-sm font-semibold tracking-wider text-neutral-100 font-serif">Our Branches</h4>
          <div className="flex flex-wrap gap-1">
            {branches.map((b, idx) => (
              <button
                key={b.name}
                onClick={() => setSelectedBranch(idx)}
                className={`px-2.5 py-1 text-xs font-semibold rounded border cursor-pointer transition-all ${selectedBranch === idx
                  ? "border-amber-500 text-amber-500 bg-amber-500/5"
                  : "border-neutral-900 text-neutral-500 hover:border-neutral-800"
                  }`}
              >
                {b.name.split(" ")[0]}
              </button>
            ))}
          </div>

          <div className="space-y-2 text-xs bg-neutral-900/30 p-3 rounded-lg border border-neutral-900/60 transition-all duration-300">
            <p className="font-serif font-semibold text-neutral-200">{branches[selectedBranch].name}</p>
            <div className="flex gap-2 items-start text-neutral-400">
              <MapPin className="h-3.5 w-3.5 text-amber-500 shrink-0 mt-0.5" />
              <span>{branches[selectedBranch].address}</span>
            </div>
            <div className="flex gap-2 items-center text-neutral-400">
              <Phone className="h-3.5 w-3.5 text-amber-500 shrink-0" />
              <span>{branches[selectedBranch].phone}</span>
            </div>
            <div className="flex gap-2 items-center text-neutral-400">
              <Clock className="h-3.5 w-3.5 text-amber-500 shrink-0" />
              <span>{branches[selectedBranch].hours}</span>
            </div>
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div className="space-y-4">
          <h4 className="text-sm font-semibold tracking-wider text-neutral-100 font-serif">Gourmet News</h4>
          <p className="text-xs text-neutral-400 leading-relaxed">
            Subscribe to our newsletter for exclusive recipes, chef tables, and priority event bookings.
          </p>
          <form onSubmit={handleSubscribe} className="flex gap-2">
            <Input
              type="email"
              placeholder="Your email address"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-neutral-900 border-neutral-800 text-neutral-200 text-xs focus-visible:ring-amber-500"
            />
            <Button type="submit" size="icon" className="shrink-0">
              <Send className="h-4 w-4 text-neutral-950" />
            </Button>
          </form>
          {subscribed && (
            <p className="text-xs text-emerald-500 animate-fade-in">
              Welcome to the inner circle! Check your inbox soon.
            </p>
          )}
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-neutral-900 py-6 text-center text-xs text-neutral-600 bg-neutral-950">
        <div className="mx-auto max-w-7xl px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} Eat More Restaurant Group. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
            <a href="#" className="hover:underline">Catering T&C</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
