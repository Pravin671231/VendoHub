import React from "react";
import DashboardLayout, { NavItem } from "@/components/shared/DashboardLayout";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Seller Hub", // Renders: "Seller Hub | VendoHub"
};


const sellerNavItems: NavItem[] = [
  { label: "Overview", href: "/seller/dashboard", icon: "grid" },
  { label: "Products", href: "/seller/products", icon: "box" },
  { label: "Shipments", href: "/seller/shipments", icon: "truck" },
  { label: "Payouts", href: "/seller/payouts", icon: "dollar" },
];

export default function SellerLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout
      portalTitle="Seller Hub"
      userRoleBadge="Verified Seller"
      userName="Seller Store"
      navItems={sellerNavItems}
      logoutRedirectTo="/"
    >
      {children}
    </DashboardLayout>
  );
}
