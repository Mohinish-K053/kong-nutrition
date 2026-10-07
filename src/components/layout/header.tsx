"use client";

import Link from "next/link";
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

import { SearchAutocomplete } from "@/components/products/search-autocomplete";
import { ThemeToggle } from "@/components/theme/theme-toggle";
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
    state.items.reduce(
      (total, item) => total + item.quantity,
      0,
    ),
  );

  function closeSearch() {
    setSearchOpen(false);
    setSearchQuery("");
  }

  function openSearch() {
    setMobileMenuOpen(false);
    setSearchOpen(true);
  }

  function toggleSearch() {
    if (searchOpen) {
      closeSearch();
    } else {
      openSearch();
    }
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
    document.body.style.overflow = mobileMenuOpen
      ? "hidden"
      : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[color-mix(in_srgb,var(--surface)_92%,transparent)] backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* BRAND */}
          <Link
            href="/"
            aria-label="Kong Nutrition home"
            className="group flex shrink-0 items-center"
          >
            <span className="font-display text-[1.7rem] font-bold leading-none tracking-[-0.08em] text-[var(--text-primary)] transition-colors duration-300 group-hover:text-[var(--accent)]">
              KONG NUTRITION
            </span>

            <span className="ml-1.5 h-1.5 w-1.5 rounded-full bg-[var(--accent)] transition-transform duration-300 group-hover:scale-125" />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-6 xl:flex">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative py-2 font-mono text-[0.69rem] font-medium tracking-[0.14em] text-[var(--text-secondary)] transition-colors duration-300 hover:text-[var(--text-primary)]"
              >
                {item.label}

                <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
          </nav>

          {/* ACTIONS */}
          <div className="flex items-center gap-1">
            {/* Search */}
            <button
              type="button"
              aria-label={
                searchOpen ? "Close search" : "Search"
              }
              aria-expanded={searchOpen}
              onClick={toggleSearch}
              className="group flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-secondary)] transition-all duration-300 hover:bg-[var(--surface-hover)] hover:text-[var(--accent)]"
            >
              {searchOpen ? (
                <X
                  size={19}
                  strokeWidth={1.7}
                  className="transition-transform duration-300 group-hover:rotate-90"
                />
              ) : (
                <Search
                  size={19}
                  strokeWidth={1.7}
                  className="transition-transform duration-300 group-hover:scale-110"
                />
              )}
            </button>

            {/* Wishlist */}
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="group hidden h-10 w-10 items-center justify-center rounded-full text-[var(--text-secondary)] transition-all duration-300 hover:bg-[var(--surface-hover)] hover:text-[var(--accent)] sm:flex"
            >
              <Heart
                size={18}
                strokeWidth={1.7}
                className="transition-transform duration-300 group-hover:scale-110"
              />
            </Link>

            {/* Account */}
            <Link
              href="/account"
              aria-label="Account"
              className="group hidden h-10 w-10 items-center justify-center rounded-full text-[var(--text-secondary)] transition-all duration-300 hover:bg-[var(--surface-hover)] hover:text-[var(--accent)] sm:flex"
            >
              <User
                size={18}
                strokeWidth={1.7}
                className="transition-transform duration-300 group-hover:scale-110"
              />
            </Link>

            {/* Theme */}
            <div className="hidden sm:block">
              <ThemeToggle />
            </div>

            {/* Cart */}
            <Link
              href="/cart"
              aria-label={`Shopping cart${
                cartItemCount > 0
                  ? `, ${cartItemCount} items`
                  : ""
              }`}
              className="group relative ml-0.5 flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-primary)] transition-all duration-300 hover:bg-[var(--accent)] hover:text-white"
            >
              <ShoppingBag
                size={18}
                strokeWidth={1.7}
                className="transition-transform duration-300 group-hover:scale-110"
              />

              {cartItemCount > 0 ? (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--accent)] px-1 font-mono text-[0.55rem] font-medium leading-none text-white">
                  {cartItemCount > 99
                    ? "99+"
                    : cartItemCount}
                </span>
              ) : null}
            </Link>

            {/* Mobile menu */}
            <button
              type="button"
              aria-label={
                mobileMenuOpen
                  ? "Close menu"
                  : "Open menu"
              }
              aria-expanded={mobileMenuOpen}
              onClick={
                mobileMenuOpen
                  ? closeMobileMenu
                  : openMobileMenu
              }
              className="group ml-0.5 flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-primary)] transition-all duration-300 hover:bg-[var(--surface-hover)] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X
                  size={21}
                  strokeWidth={1.7}
                  className="transition-transform duration-300 group-hover:rotate-90"
                />
              ) : (
                <Menu
                  size={21}
                  strokeWidth={1.7}
                  className="transition-transform duration-300 group-hover:scale-110"
                />
              )}
            </button>
          </div>
        </div>

        {/* SEARCH PANEL */}
        {searchOpen ? (
          <div className="border-t border-[var(--border-subtle)] bg-[var(--surface)] px-5 py-4 sm:px-8 lg:px-10">
            <div className="mx-auto max-w-[900px]">
              <SearchAutocomplete
                value={searchQuery}
                onChange={setSearchQuery}
                onClose={closeSearch}
              />
            </div>
          </div>
        ) : null}
      </header>

      {/* MOBILE MENU */}
      {mobileMenuOpen ? (
        <div className="fixed inset-0 z-[9999] overflow-y-auto bg-[var(--surface)] lg:hidden">
          <div className="flex min-h-screen flex-col">
            {/* Mobile menu header */}
            <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-[var(--border-subtle)] px-5 sm:px-8">
              <Link
                href="/"
                onClick={closeMobileMenu}
                aria-label="Kong Nutrition home"
                className="group flex items-center"
              >
                <span className="font-display text-[1.7rem] font-bold leading-none tracking-[-0.08em] text-[var(--text-primary)]">
                  KONG
                </span>

                <span className="ml-1.5 h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              </Link>

              <button
                type="button"
                aria-label="Close menu"
                onClick={closeMobileMenu}
                className="flex h-10 w-10 items-center justify-center rounded-full text-[var(--text-primary)] transition-colors duration-300 hover:bg-[var(--surface-hover)]"
              >
                <X size={22} strokeWidth={1.7} />
              </button>
            </div>

            {/* Mobile navigation */}
            <nav className="flex flex-1 flex-col px-5 py-8 sm:px-8">
              <div>
                <p className="kong-eyebrow mb-4 text-[var(--accent)]">
                  KONG NUTRITION
                </p>

                {navigation.map((item, index) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMobileMenu}
                    className="group flex items-center justify-between border-b border-[var(--border-subtle)] py-5"
                  >
                    <span className="font-display text-[2rem] font-medium tracking-[-0.045em] text-[var(--text-primary)] transition-transform duration-300 group-hover:translate-x-1">
                      {item.label}
                    </span>

                  </Link>
                ))}
              </div>

              {/* Mobile account area */}
              <div className="mt-auto pt-10">
                <div className="mb-4 flex items-center justify-center">
                  <ThemeToggle />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href="/wishlist"
                    onClick={closeMobileMenu}
                    className="flex h-14 items-center justify-center rounded-full border border-[var(--border-medium)] font-mono text-[0.68rem] font-medium tracking-[0.12em] text-[var(--text-primary)] transition-all duration-300 hover:border-[var(--accent)] hover:bg-[var(--surface-hover)]"
                  >
                    WISHLIST
                  </Link>

                  <Link
                    href="/account"
                    onClick={closeMobileMenu}
                    className="flex h-14 items-center justify-center rounded-full border border-[var(--border-medium)] font-mono text-[0.68rem] font-medium tracking-[0.12em] text-[var(--text-primary)] transition-all duration-300 hover:border-[var(--accent)] hover:bg-[var(--surface-hover)]"
                  >
                    ACCOUNT
                  </Link>
                </div>

                <Link
                  href="/cart"
                  onClick={closeMobileMenu}
                  className="mt-3 flex h-14 items-center justify-center rounded-full bg-[var(--accent)] font-mono text-[0.68rem] font-medium tracking-[0.12em] text-white transition-all duration-300 hover:bg-[var(--accent-hover)]"
                >
                  CART

                  {cartItemCount > 0 ? (
                    <span className="ml-2 text-white/75">
                      (
                      {cartItemCount > 99
                        ? "99+"
                        : cartItemCount}
                      )
                    </span>
                  ) : null}
                </Link>

                <p className="kong-technical mt-6 text-center text-[var(--text-muted)]">
                  PERFORMANCE / LIFESTYLE / EVERYDAY
                </p>
              </div>
            </nav>
          </div>
        </div>
      ) : null}
    </>
  );
}
