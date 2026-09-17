"use client";

import Link from "next/link";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useState } from "react";

import { SearchAutocomplete } from "@/components/products/search-autocomplete";
import { useCartStore } from "@/store/cart";

const navigation = [
  { label: "SHOP", href: "/shop" },
  { label: "GOALS", href: "/goals" },
  { label: "BUNDLES", href: "/bundles" },
  { label: "OFFERS", href: "/offers" },
  { label: "AUTHENTICITY", href: "/authenticity" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const cartItemCount = useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0)
  );

  function closeSearch() {
    setSearchOpen(false);
    setSearchQuery("");
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/90 backdrop-blur-xl">
      {/* Main header */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-20 md:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="text-xl font-black tracking-tight md:text-2xl"
        >
          KONG<span className="text-red-500">.</span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-bold tracking-wide text-zinc-300 transition-colors hover:text-red-500"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Header actions */}
        <div className="flex items-center gap-2">
          {/* Desktop search */}
          {searchOpen ? (
            <div className="hidden sm:block">
              <SearchAutocomplete
                value={searchQuery}
                onChange={setSearchQuery}
                onClose={closeSearch}
              />
            </div>
          ) : (
            <button
              type="button"
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
              className="rounded-full p-2 text-white transition-colors hover:bg-white/10 hover:text-red-500"
            >
              <Search size={20} />
            </button>
          )}

          {/* Wishlist */}
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="hidden rounded-full p-2 text-white transition-colors hover:bg-white/10 hover:text-red-500 sm:block"
          >
            <Heart size={20} />
          </Link>

          {/* Account */}
          <Link
            href="/account"
            aria-label="Account"
            className="hidden rounded-full p-2 text-white transition-colors hover:bg-white/10 hover:text-red-500 sm:block"
          >
            <User size={20} />
          </Link>

          {/* Cart */}
          <Link
            href="/cart"
            aria-label="Shopping cart"
            className="relative rounded-full p-2 text-white transition-colors hover:bg-white/10 hover:text-red-500"
          >
            <ShoppingBag size={20} />

            {cartItemCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white">
                {cartItemCount > 99 ? "99+" : cartItemCount}
              </span>
            )}
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMobileMenuOpen(true)}
            className="rounded-full p-2 text-white transition-colors hover:bg-white/10 hover:text-red-500 lg:hidden"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      {/* Mobile search */}
      {searchOpen && (
        <div className="border-t border-white/10 bg-black px-4 py-3 sm:hidden">
          <div className="flex items-center gap-2">
            <div className="flex-1">
              <SearchAutocomplete
                value={searchQuery}
                onChange={setSearchQuery}
                onClose={closeSearch}
              />
            </div>

            <button
              type="button"
              aria-label="Close search"
              onClick={closeSearch}
              className="rounded-full p-2 text-white transition-colors hover:bg-white/10 hover:text-red-500"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black lg:hidden">
          {/* Mobile menu header */}
          <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xl font-black"
            >
              KONG<span className="text-red-500">.</span>
            </Link>

            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-full p-2 text-white transition-colors hover:bg-white/10 hover:text-red-500"
            >
              <X size={24} />
            </button>
          </div>

          {/* Mobile navigation */}
          <nav className="flex flex-col px-6 py-8">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="border-b border-white/10 py-5 text-2xl font-black transition-colors hover:text-red-500"
              >
                {item.label}
              </Link>
            ))}

            {/* Mobile quick links */}
            <Link
              href="/wishlist"
              onClick={() => setMobileMenuOpen(false)}
              className="border-b border-white/10 py-5 text-xl font-bold text-zinc-300 transition-colors hover:text-red-500"
            >
              WISHLIST
            </Link>

            <Link
              href="/account"
              onClick={() => setMobileMenuOpen(false)}
              className="border-b border-white/10 py-5 text-xl font-bold text-zinc-300 transition-colors hover:text-red-500"
            >
              ACCOUNT
            </Link>

            <Link
              href="/cart"
              onClick={() => setMobileMenuOpen(false)}
              className="border-b border-white/10 py-5 text-xl font-bold text-zinc-300 transition-colors hover:text-red-500"
            >
              CART
              {cartItemCount > 0 && (
                <span className="ml-2 text-red-500">
                  ({cartItemCount > 99 ? "99+" : cartItemCount})
                </span>
              )}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}