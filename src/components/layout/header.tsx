"use client";

import Link from "next/link";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useEffect, useState } from "react";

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

  function openSearch() {
    setMobileMenuOpen(false);
    setSearchOpen(true);
  }

  function openMobileMenu() {
    setSearchOpen(false);
    setSearchQuery("");
    setMobileMenuOpen(true);
  }

  function closeMobileMenu() {
    setMobileMenuOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/90 backdrop-blur-xl">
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
            {/* Search */}
            {searchOpen ? (
              <div className="hidden w-72 sm:block lg:w-80">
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
                onClick={openSearch}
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
              aria-expanded={mobileMenuOpen}
              onClick={openMobileMenu}
              className="rounded-full p-2 text-white transition-colors hover:bg-white/10 hover:text-red-500 lg:hidden"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>

        {/* Mobile search */}
        {searchOpen && (
          <div className="border-t border-white/10 bg-black px-4 py-3 sm:hidden">
            <SearchAutocomplete
              value={searchQuery}
              onChange={setSearchQuery}
              onClose={closeSearch}
            />
          </div>
        )}
      </header>

      {/* Mobile menu is outside the header stacking context */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-9999 overflow-y-auto bg-black lg:hidden">
          <div className="min-h-screen bg-black">
            {/* Menu header */}
            <div className="flex h-16 items-center justify-between border-b border-white/10 bg-black px-4">
              <Link
                href="/"
                onClick={closeMobileMenu}
                className="text-xl font-black tracking-tight"
              >
                KONG<span className="text-red-500">.</span>
              </Link>

              <button
                type="button"
                aria-label="Close menu"
                onClick={closeMobileMenu}
                className="rounded-full p-2 text-white transition-colors hover:bg-white/10 hover:text-red-500"
              >
                <X size={24} />
              </button>
            </div>

            {/* Main navigation */}
            <nav className="px-6 py-6">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMobileMenu}
                  className="flex border-b border-white/10 py-5 text-2xl font-black text-white transition-colors hover:text-red-500"
                >
                  {item.label}
                </Link>
              ))}

              {/* Account links */}
              <div className="mt-6 border-t border-white/10 pt-2">
                <Link
                  href="/wishlist"
                  onClick={closeMobileMenu}
                  className="flex border-b border-white/10 py-5 text-xl font-bold text-zinc-300 transition-colors hover:text-red-500"
                >
                  WISHLIST
                </Link>

                <Link
                  href="/account"
                  onClick={closeMobileMenu}
                  className="flex border-b border-white/10 py-5 text-xl font-bold text-zinc-300 transition-colors hover:text-red-500"
                >
                  ACCOUNT
                </Link>

                <Link
                  href="/cart"
                  onClick={closeMobileMenu}
                  className="flex border-b border-white/10 py-5 text-xl font-bold text-zinc-300 transition-colors hover:text-red-500"
                >
                  CART
                  {cartItemCount > 0 && (
                    <span className="ml-2 text-red-500">
                      ({cartItemCount > 99 ? "99+" : cartItemCount})
                    </span>
                  )}
                </Link>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}