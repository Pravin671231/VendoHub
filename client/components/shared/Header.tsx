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
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-secondary/10 bg-white px-container-x">
      {/* Mobile Sidebar Button */}
      <button
        type="button"
        className="rounded-md p-2 text-secondary/70 transition-colors hover:bg-canvas hover:text-secondary lg:hidden"
        onClick={onMenuClick}
        aria-label="Open sidebar"
      >
        <HiMenuAlt2 className="h-6 w-6" />
      </button>

      {/* Profile & Role Dropdown */}
      <div
        ref={dropdownRef}
        className="group relative ml-auto"
        onMouseEnter={() => setDropdownOpen(true)}
        onMouseLeave={() => setDropdownOpen(false)}
      >
        <button
          type="button"
          onClick={() => setDropdownOpen((prev) => !prev)}
          aria-expanded={dropdownOpen}
          aria-haspopup="true"
          className="flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 transition-colors hover:bg-canvas focus:outline-none"
        >
          {userRoleBadge && (
            <span className="rounded-full border border-primary/20 bg-primary-light px-2.5 py-0.5 text-fluid-xs font-semibold text-primary">
              {userRoleBadge}
            </span>
          )}

          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary-surface text-white">
            <FiUser className="h-4 w-4" />
          </div>

          <HiChevronDown
            className={`h-4 w-4 text-secondary/60 transition-transform duration-150 ${
              dropdownOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        <div
          className={`absolute right-0 top-full w-48 pt-1 transition-all duration-150 ${
            dropdownOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-1 opacity-0"
          }`}
        >
          <div className="rounded-lg border border-secondary/10 bg-white py-1.5 shadow-lg">
            <div className="border-b border-secondary/10 px-4 py-2">
              <p className="truncate text-fluid-sm font-medium text-secondary">
                {userName}
              </p>
              <p className="text-fluid-xs text-secondary/60">
                {userRoleBadge}
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-fluid-sm text-accent transition-colors hover:bg-accent-light"
            >
              <FiLogOut className="h-4 w-4 shrink-0" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
