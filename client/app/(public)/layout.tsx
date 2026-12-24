import React from "react";
import StorefrontHeader from "@/components/shared/StorefrontHeader";

export default function StorefrontLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-text-main">
      <StorefrontHeader />
      <main className="flex-1">{children}</main>
    </div>
  );
}
