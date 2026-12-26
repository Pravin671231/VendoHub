"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FiShoppingCart, FiUser, FiGrid, FiShield } from "react-icons/fi";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const StorefrontHeader: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-secondary/10 bg-white">
      <div className="page-container flex h-16 items-center justify-between">
        {/* Brand Logo (Left) */}
        <Link
          href="/"
          className="text-fluid-xl font-bold tracking-tight text-primary"
          onClick={() => setMobileMenuOpen(false)}
        >
          Vendo<span className="text-secondary">Hub</span>
        </Link>

        {/* Desktop Navigation (Hidden on Mobile) */}
        <nav className="hidden items-center gap-6 text-fluid-sm font-medium text-secondary/80 md:flex">
          <Link
            href="/admin/dashboard"
            className="transition-colors hover:text-primary"
          >
            Admin
          </Link>
          <Link
            href="/seller/dashboard"
            className="transition-colors hover:text-primary"
          >
            Seller
          </Link>
          <Link
            href="/account/dashboard"
            className="flex items-center gap-1.5 transition-colors hover:text-primary"
          >
            <FiUser className="h-4 w-4" />
            <span>My Account</span>
          </Link>
          <Link
            href="/cart"
            aria-label="Shopping Cart"
            className="relative p-1.5 text-secondary transition-colors hover:text-primary"
          >
            <FiShoppingCart className="h-5 w-5" />
            <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[0.625rem] font-bold text-white">
              0
            </span>
          </Link>
        </nav>

        {/* Mobile Right View: Cart + Hamburger Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            href="/cart"
            aria-label="Shopping Cart"
            className="relative p-2 text-secondary transition-colors hover:text-primary"
            onClick={() => setMobileMenuOpen(false)}
          >
            <FiShoppingCart className="h-5 w-5" />
            <span className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[0.625rem] font-bold text-white">
              0
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileMenuOpen}
            className="rounded-lg p-2 text-secondary transition-colors hover:bg-canvas"
          >
            <HiMenuAlt3 className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Mobile Backdrop Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 bg-secondary/60 backdrop-blur-xs md:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Right-Side Slide-Over Drawer */}
      <aside
        className={`fixed inset-y-0 right-0 z-40 flex w-72 transform flex-col border-l border-secondary/10 bg-white shadow-xl transition-transform duration-200 ease-in-out md:hidden ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex h-16 items-center justify-between border-b border-secondary/10 px-5">
          <span className="text-fluid-lg font-bold tracking-tight text-primary">
            Vendo<span className="text-secondary">Hub</span>
          </span>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
            className="rounded-lg p-2 text-secondary/60 transition-colors hover:bg-canvas hover:text-secondary"
          >
            <HiX className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Navigation Links */}
        <nav className="flex-1 space-y-1.5 overflow-y-auto px-4 py-5">
          <Link
            href="/account/dashboard"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-fluid-sm font-medium text-secondary/80 transition-colors hover:bg-primary-light hover:text-primary"
          >
            <FiUser className="h-4 w-4 shrink-0" />
            <span>My Account</span>
          </Link>

          <Link
            href="/seller/dashboard"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-fluid-sm font-medium text-secondary/80 transition-colors hover:bg-primary-light hover:text-primary"
          >
            <FiGrid className="h-4 w-4 shrink-0" />
            <span>Seller Portal</span>
          </Link>

          <Link
            href="/admin/dashboard"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-fluid-sm font-medium text-secondary/80 transition-colors hover:bg-primary-light hover:text-primary"
          >
            <FiShield className="h-4 w-4 shrink-0" />
            <span>Admin Console</span>
          </Link>
        </nav>

        {/* Drawer Footer Action */}
        <div className="border-t border-secondary/10 p-4">
          <Link
            href="/cart"
            onClick={() => setMobileMenuOpen(false)}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-fluid-sm font-medium text-white transition-colors hover:bg-primary-hover"
          >
            <FiShoppingCart className="h-4 w-4" />
            <span>View Cart (0)</span>
          </Link>
        </div>
      </aside>
    </header>
  );
};

export default StorefrontHeader;
