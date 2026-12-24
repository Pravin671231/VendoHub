import React from "react";
import DashboardLayout, { NavItem } from "@/components/shared/DashboardLayout";

const adminNavItems: NavItem[] = [
  { label: "Dashboard", href: "/admin/dashboard", icon: "home" },
  { label: "Users", href: "/admin/users", icon: "users" },
  { label: "Orders", href: "/admin/orders", icon: "orders" },
  { label: "Settings", href: "/admin/settings", icon: "settings" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardLayout
      portalTitle="Admin Console"
      userRoleBadge="Admin"
      userName="Admin User"
      navItems={adminNavItems}
      logoutRedirectTo="/"
    >
      {children}
    </DashboardLayout>
  );
}
