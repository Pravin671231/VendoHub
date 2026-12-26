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
          className="fixed inset-0 z-20 bg-secondary/60 backdrop-blur-xs lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 transform bg-secondary-surface text-white transition-transform duration-200 ease-in-out lg:static lg:inset-0 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 bg-secondary px-container-x">
          <span className="text-fluid-lg font-bold tracking-wide">
            {portalTitle}
          </span>
          <button
            type="button"
            className="text-white/60 transition-colors hover:text-white lg:hidden"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <HiX className="h-6 w-6" />
          </button>
        </div>

        <nav className="space-y-1 px-4 py-6">
          {navItems.map((item) => {
            const Icon = iconMap[item.icon] || FiHome;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-fluid-sm font-medium transition-colors ${
                  isActive
                    ? "bg-primary text-white shadow-xs"
                    : "text-white/75 hover:bg-secondary/60 hover:text-white"
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" />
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
