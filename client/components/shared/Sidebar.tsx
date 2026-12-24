"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconType } from "react-icons";
import { HiX } from "react-icons/hi";
import {
  FiHome,
  FiUsers,
  FiShoppingBag,
  FiSettings,
  FiGrid,
  FiBox,
  FiDollarSign,
  FiTruck,
  FiHeart,
  FiMapPin,
} from "react-icons/fi";

const iconMap: Record<string, IconType> = {
  home: FiHome,
  users: FiUsers,
  orders: FiShoppingBag,
  settings: FiSettings,
  grid: FiGrid,
  box: FiBox,
  dollar: FiDollarSign,
  truck: FiTruck,
  heart: FiHeart,
  mapPin: FiMapPin,
};

// ... rest of Sidebar.tsx remains unchanged


export interface NavItem {
  label: string;
  href: string;
  icon: keyof typeof iconMap;
}

interface SidebarProps {
  portalTitle: string;
  navItems: NavItem[];
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  portalTitle,
  navItems,
  isOpen,
  onClose,
}) => {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 bg-slate-900 text-white transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between h-16 px-6 bg-slate-950">
          <span className="text-lg font-bold tracking-wide">{portalTitle}</span>
          <button
            type="button"
            className="text-gray-400 hover:text-white lg:hidden"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <HiX className="w-6 h-6" />
          </button>
        </div>

        <nav className="px-4 py-6 space-y-1">
          {navItems.map((item) => {
            const Icon = iconMap[item.icon] || FiHome;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-indigo-600 text-white"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
