"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FiShoppingCart, FiUser, FiGrid, FiShield } from "react-icons/fi";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const StorefrontHeader: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand Logo (Left) */}
        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-primary"
          onClick={() => setMobileMenuOpen(false)}
        >
          Vendo<span className="text-secondary">Hub</span>
        </Link>

        {/* Desktop Navigation (Hidden on Mobile) */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-text-body">
          <Link
            href="/admin/dashboard"
            className="hover:text-primary transition-colors"
          >
            Admin
          </Link>
          <Link
            href="/seller/dashboard"
            className="hover:text-primary transition-colors"
          >
            Seller
          </Link>
          <Link
            href="/account/dashboard"
            className="flex items-center gap-1.5 hover:text-primary transition-colors"
          >
            <FiUser className="w-4 h-4" />
            <span>My Account</span>
          </Link>
          <Link
            href="/cart"
            aria-label="Shopping Cart"
            className="relative p-1.5 text-secondary hover:text-primary transition-colors"
          >
            <FiShoppingCart className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-accent text-text-inverse text-[10px] font-bold flex items-center justify-center">
              0
            </span>
          </Link>
        </nav>

        {/* Mobile Right View: Cart + Hamburger Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            href="/cart"
            aria-label="Shopping Cart"
            className="relative p-2 text-secondary hover:text-primary transition-colors"
            onClick={() => setMobileMenuOpen(false)}
          >
            <FiShoppingCart className="w-5 h-5" />
            <span className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-accent text-text-inverse text-[10px] font-bold flex items-center justify-center">
              0
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={mobileMenuOpen}
            className="p-2 text-secondary hover:bg-gray-100 rounded-lg transition-colors"
          >
            <HiMenuAlt3 className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Backdrop Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile Right-Side Slide-Over Drawer */}
      <aside
        className={`fixed inset-y-0 right-0 z-40 w-72 bg-white shadow-xl border-l border-gray-200 transform transition-transform duration-200 ease-in-out md:hidden flex flex-col ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between h-16 px-5 border-b border-gray-200">
          <span className="text-lg font-bold tracking-tight text-primary">
            Vendo<span className="text-secondary">Hub</span>
          </span>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
            className="p-2 text-gray-500 hover:text-secondary hover:bg-gray-100 rounded-lg transition-colors"
          >
            <HiX className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Navigation Links */}
        <nav className="flex-1 px-4 py-5 space-y-1.5 overflow-y-auto">
          <Link
            href="/account/dashboard"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-text-body hover:bg-primary-light hover:text-primary transition-colors"
          >
            <FiUser className="w-4 h-4 shrink-0" />
            <span>My Account</span>
          </Link>

          <Link
            href="/seller/dashboard"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-text-body hover:bg-primary-light hover:text-primary transition-colors"
          >
            <FiGrid className="w-4 h-4 shrink-0" />
            <span>Seller Portal</span>
          </Link>

          <Link
            href="/admin/dashboard"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-text-body hover:bg-primary-light hover:text-primary transition-colors"
          >
            <FiShield className="w-4 h-4 shrink-0" />
            <span>Admin Console</span>
          </Link>
        </nav>

        {/* Drawer Footer Action */}
        <div className="p-4 border-t border-gray-200">
          <Link
            href="/cart"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-primary hover:bg-primary-hover text-text-inverse text-sm font-medium transition-colors"
          >
            <FiShoppingCart className="w-4 h-4" />
            <span>View Cart (0)</span>
          </Link>
        </div>
      </aside>
    </header>
  );
};

export default StorefrontHeader;
