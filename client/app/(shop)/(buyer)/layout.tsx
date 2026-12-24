import React from "react";
import DashboardLayout, { NavItem } from "@/components/shared/DashboardLayout";

const buyerNavItems: NavItem[] = [
  { label: "Dashboard", href: "/account/dashboard", icon: "home" },
  { label: "My Orders", href: "/account/orders", icon: "orders" },
  { label: "Wishlist", href: "/account/wishlist", icon: "heart" },
  { label: "Saved Addresses", href: "/account/addresses", icon: "mapPin" },
  { label: "Profile Settings", href: "/account/settings", icon: "settings" },
];

export default function BuyerLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout
      portalTitle="My Account"
      userRoleBadge="Buyer"
      userName="Customer Name"
      navItems={buyerNavItems}
      logoutRedirectTo="/"
    >
      {children}
    </DashboardLayout>
  );
}
