import React from "react";
import Link from "next/link";
import { FiShoppingCart, FiUser } from "react-icons/fi";

export default function StorefrontLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="border-b border-gray-200 px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-indigo-600">
          Storefront
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-gray-700">
          <Link href="/admin/dashboard" className="hover:text-indigo-600">
            Admin
          </Link>
          <Link href="/seller/dashboard" className="hover:text-indigo-600">
            Seller
          </Link>
          <Link
            href="/account/dashboard"
            className="flex items-center gap-1.5 hover:text-indigo-600"
          >
            <FiUser className="w-4 h-4" />
            <span>My Account</span>
          </Link>
          <FiShoppingCart className="w-5 h-5" />
        </nav>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}
