"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useCart } from "@/context/CartContext";
import { useTheme } from "@/context/ThemeContext";
import { ShoppingBag, Menu, X, User, LogOut, Shield, Trash2, Plus, Minus, Calendar, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export default function Navbar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const { cart, removeFromCart, updateQuantity, subtotal, total } = useCart();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Menu", href: "/menu" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Catering", href: "/catering" },
    { name: "Order", href: "/order" },
    { name: "Gallery", href: "/gallery" },
    { name: "Locations", href: "/locations" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-900 bg-neutral-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <img
            src="/logo.png"
            alt="Eat More Logo"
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

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold transition-all duration-200 hover:text-amber-500 ${isActive ? "text-amber-500 shadow-glow" : "text-neutral-400"
                  }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          {/* Cart Icon / Drawer */}
          <Dialog open={cartDrawerOpen} onOpenChange={setCartDrawerOpen}>
            <DialogTrigger asChild>
              <button className="relative p-2 text-neutral-400 hover:text-amber-500 transition-colors cursor-pointer active:scale-90">
                <ShoppingBag className="h-6 w-6" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-[10px] font-bold text-neutral-950 animate-pulse">
                    {totalItems}
                  </span>
                )}
              </button>
            </DialogTrigger>
            <DialogContent className="max-w-md w-full sm:max-w-md bg-neutral-950 border-neutral-800 p-0 text-neutral-200 overflow-hidden flex flex-col h-[85vh] sm:h-[80vh]">
              <DialogHeader className="p-6 border-b border-neutral-900">
                <DialogTitle className="text-xl flex items-center gap-2">
                  <ShoppingBag className="text-amber-500" />
                  Your Culinary Cart ({totalItems})
                </DialogTitle>
              </DialogHeader>

              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center py-12">
                    <ShoppingBag className="h-16 w-16 text-neutral-700 mb-4 stroke-1" />
                    <p className="text-neutral-400 font-medium">Your cart is empty</p>
                    <p className="text-xs text-neutral-600 mt-1 max-w-[200px]">
                      Add delectable dishes from our menu to satisfy your cravings.
                    </p>
                    <Button
                      variant="outline"
                      className="mt-6 border-amber-500/30 text-amber-500"
                      onClick={() => {
                        setCartDrawerOpen(false);
                        window.location.href = "/menu";
                      }}
                    >
                      Browse Menu
                    </Button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.menuItem.id}
                      className="flex items-center gap-4 p-3 rounded-lg bg-neutral-900/40 border border-neutral-900/60"
                    >
                      <img
                        src={item.menuItem.imageUrl}
                        alt={item.menuItem.name}
                        className="h-14 w-14 rounded-md object-cover bg-neutral-800"
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold font-serif text-neutral-100 truncate">
                          {item.menuItem.name}
                        </h4>
                        <p className="text-xs text-amber-500 font-semibold mt-0.5">
                          ₦{item.menuItem.price.toFixed(2)}
                        </p>
                      </div>
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 border border-neutral-800 rounded bg-neutral-950 p-1">
                        <button
                          onClick={() => updateQuantity(item.menuItem.id, item.quantity - 1)}
                          className="p-1 hover:text-amber-500 text-neutral-500 transition-colors"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-xs font-bold w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.menuItem.id, item.quantity + 1)}
                          className="p-1 hover:text-amber-500 text-neutral-500 transition-colors"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      {/* Remove Button */}
                      <button
                        onClick={() => removeFromCart(item.menuItem.id)}
                        className="p-1 hover:text-red-500 text-neutral-600 transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Drawer Footer */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-neutral-900 bg-neutral-950/60 space-y-4">
                  <div className="flex justify-between items-center text-sm font-semibold">
                    <span className="text-neutral-400">Subtotal:</span>
                    <span className="text-amber-500 text-lg">₦{subtotal.toFixed(2)}</span>
                  </div>
                  <p className="text-[10px] text-neutral-500">
                    Taxes and delivery fee calculated at checkout. Free pickup available.
                  </p>
                  <Button
                    className="w-full text-center"
                    onClick={() => {
                      setCartDrawerOpen(false);
                      window.location.href = "/order";
                    }}
                  >
                    Proceed to Checkout
                  </Button>
                </div>
              )}
            </DialogContent>
          </Dialog>

          {/* Theme Toggle Button */}
          {/* <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="text-neutral-400 hover:text-amber-500 transition-colors mr-2"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button> */}

          {/* User Session States */}
          {session ? (
            <div className="hidden sm:flex items-center gap-4">
              <Link href="/dashboard">
                <Button variant="ghost" className="gap-2 px-3 text-neutral-300 hover:text-amber-500">
                  <User className="h-4 w-4" />
                  <span className="max-w-[80px] truncate text-xs font-bold">
                    {session.user?.name || "Profile"}
                  </span>
                </Button>
              </Link>
              {session.user?.role === "ADMIN" && (
                <Link href="/admin/dashboard">
                  <Button variant="outline" size="sm" className="gap-1 border-amber-500/20 text-amber-500">
                    <Shield className="h-3.5 w-3.5" />
                    Admin
                  </Button>
                </Link>
              )}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => signOut({ callbackUrl: "/" })}
                className="hover:text-red-500"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <>
              {/* <Link href="/auth/login" className="hidden sm:inline-block">
                <Button size="sm">Sign In</Button>
              </Link> */}
              <Link href="/reservation" className="hidden sm:inline-block">
                <Button size="sm" className="gap-2 bg-amber-500 hover:bg-amber-600 text-black font-bold">
                  <Calendar className="h-4 w-4" />
                  Reservation
                </Button>
              </Link>
            </>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-2 text-neutral-400 hover:text-amber-500 transition-colors"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-neutral-900 bg-neutral-950 p-6 space-y-6">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-base font-semibold ${pathname === link.href ? "text-amber-500" : "text-neutral-400"
                  }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
          <hr className="border-neutral-900" />
          {/* User profile controls on mobile */}
          {session ? (
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 px-2">
                <div className="h-8 w-8 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
                  <User className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-neutral-200">{session.user?.name}</p>
                  <p className="text-xs text-neutral-500">{session.user?.email}</p>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="secondary" className="w-full justify-start text-xs font-bold">
                    My Account Dashboard
                  </Button>
                </Link>
                {session.user?.role === "ADMIN" && (
                  <Link href="/admin/dashboard" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="outline" className="w-full justify-start border-amber-500/20 text-amber-500">
                      <Shield className="h-4 w-4 mr-2" />
                      Admin Panel
                    </Button>
                  </Link>
                )}
                <Button
                  variant="ghost"
                  className="w-full justify-start text-red-500 hover:bg-red-500/10"
                  onClick={() => signOut({ callbackUrl: "/" })}
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign Out
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {/* <Link href="/auth/login" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full">Sign In</Button>
              </Link> */}
              <Link href="/reservation" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full gap-2 bg-amber-500 hover:bg-amber-600 text-black font-bold">
                  <Calendar className="h-4 w-4" />
                  Book Reservation
                </Button>
              </Link>
              <Link href="/auth/register" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="outline" className="w-full border-neutral-800 text-neutral-300">
                  Register Account
                </Button>
              </Link>
            </div>
          )}

          <hr className="border-neutral-900" />
          {/* <div className="flex items-center justify-between px-2 pt-2">
            <span className="text-sm font-semibold text-neutral-400">Appearance</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                toggleTheme();
                setMobileMenuOpen(false);
              }}
              className="gap-2 border-neutral-800 text-neutral-300"
            >
              {theme === "dark" ? (
                <>
                  <Sun className="h-4 w-4 text-amber-500" />
                  Light Mode
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-amber-500" />
                  Dark Mode
                </>
              )}
            </Button>
          </div> */}
        </div>
      )}
    </header>
  );
}
