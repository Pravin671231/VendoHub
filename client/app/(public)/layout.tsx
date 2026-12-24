import React from "react";
import Link from "next/link";
import { FiShoppingCart, FiUser } from "react-icons/fi";

export default function StorefrontLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-secondary">
      <header className="sticky top-0 z-20 bg-white border-b border-gray-200 px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight text-primary">
          Vendo<span className="text-secondary">Hub</span>
        </Link>

        <nav className="flex items-center gap-6 text-sm font-medium text-gray-700">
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
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-accent text-white text-[10px] font-bold flex items-center justify-center">
              0
            </span>
          </Link>
        </nav>
      </header>

      <main className="flex-1">{children}</main>
    </div>
  );
}
