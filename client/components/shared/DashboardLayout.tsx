"use client";

import React, { useState } from "react";
import Sidebar, { NavItem } from "./Sidebar";
import Header from "./Header";

export type { NavItem };

interface DashboardLayoutProps {
  children: React.ReactNode;
  navItems: NavItem[];
  portalTitle: string;
  userRoleBadge?: string;
  userName?: string;
  logoutRedirectTo?: string;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  navItems,
  portalTitle,
  userRoleBadge,
  userName,
  logoutRedirectTo,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar
        portalTitle={portalTitle}
        navItems={navItems}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          onMenuClick={() => setSidebarOpen(true)}
          userRoleBadge={userRoleBadge}
          userName={userName}
          logoutRedirectTo={logoutRedirectTo}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
};

export default DashboardLayout;
