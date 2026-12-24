"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { HiMenuAlt2, HiChevronDown } from "react-icons/hi";
import { FiUser, FiLogOut } from "react-icons/fi";

interface HeaderProps {
  onMenuClick: () => void;
  userRoleBadge?: string;
  userName?: string;
  logoutRedirectTo?: string;
}

const Header: React.FC<HeaderProps> = ({
  onMenuClick,
  userRoleBadge = "User",
  userName = "Account",
  logoutRedirectTo = "/",
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    setDropdownOpen(false);
    router.push(logoutRedirectTo);
  };

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between h-16 px-4 sm:px-6 bg-white border-b border-gray-200">
      {/* Mobile Sidebar Button */}
      <button
        type="button"
        className="p-2 text-gray-600 rounded-md hover:bg-gray-100 lg:hidden"
        onClick={onMenuClick}
        aria-label="Open sidebar"
      >
        <HiMenuAlt2 className="w-6 h-6" />
      </button>

      {/* Profile & Role Dropdown */}
      <div
        ref={dropdownRef}
        className="relative ml-auto group"
        onMouseEnter={() => setDropdownOpen(true)}
        onMouseLeave={() => setDropdownOpen(false)}
      >
        <button
          type="button"
          onClick={() => setDropdownOpen((prev) => !prev)}
          aria-expanded={dropdownOpen}
          aria-haspopup="true"
          className="flex items-center gap-2.5 py-1.5 px-2.5 rounded-lg hover:bg-gray-100 transition-colors focus:outline-none"
        >
          {userRoleBadge && (
            <span className="px-2.5 py-0.5 text-xs font-semibold text-indigo-700 bg-indigo-50 rounded-full border border-indigo-200">
              {userRoleBadge}
            </span>
          )}

          <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center">
            <FiUser className="w-4 h-4" />
          </div>

          <HiChevronDown
            className={`w-4 h-4 text-gray-500 transition-transform duration-150 ${
              dropdownOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        <div
          className={`absolute right-0 top-full pt-1 w-48 transition-all duration-150 ${
            dropdownOpen
              ? "opacity-100 visible translate-y-0"
              : "opacity-0 invisible -translate-y-1"
          }`}
        >
          <div className="bg-white rounded-lg shadow-lg border border-gray-200 py-1.5">
            <div className="px-4 py-2 border-b border-gray-100">
              <p className="text-sm font-medium text-gray-900 truncate">
                {userName}
              </p>
              <p className="text-xs text-gray-500">{userRoleBadge}</p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors text-left"
            >
              <FiLogOut className="w-4 h-4 shrink-0" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
