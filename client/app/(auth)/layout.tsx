import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-dvh grid grid-cols-1 lg:grid-cols-2 bg-canvas text-secondary z-10000">
      {/* LEFT PANEL: Persistent Brand & Animated Info Showcase */}
      <aside className="hidden lg:flex flex-col justify-between bg-secondary text-white p-10 xl:p-14 relative overflow-hidden rounded-r-4xl">
        {/* Animated Ambient Background Orbs */}
        <div className="animate-orb-float absolute -top-24 -left-24 size-96 rounded-full bg-primary/25 blur-3xl pointer-events-none" />
        <div className="animate-orb-float-delayed absolute -bottom-24 -right-24 size-96 rounded-full bg-accent/20 blur-3xl pointer-events-none" />

        {/* Subtle Animated Grid Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none"
        />

        {/* Brand Logo */}
        <div className="relative z-10 animate-reveal-up">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-fluid-xl font-bold tracking-tight text-white group"
          >
            <span>
              Storefront
              <span className="text-primary inline-block transition-transform duration-300 group-hover:scale-125">
                .
              </span>
            </span>
          </Link>
        </div>

        {/* Staggered Value Proposition Content */}
        <div className="relative z-10 space-y-6 my-auto">
          <div className="animate-reveal-up delay-100">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-surface border border-white/10 text-fluid-xs font-medium text-primary-light">
              <span className="size-1.5 rounded-full bg-primary animate-ping" />
              Unified Marketplace Platform
            </span>
          </div>

          <h2 className="animate-reveal-up delay-200 text-fluid-3xl font-bold leading-tight text-white">
            Buy smarter, sell faster, all in one place.
          </h2>

          <p className="animate-reveal-up delay-300 text-fluid-base text-white/70">
            Access your personalized buyer dashboard to track orders or launch
            your seller storefront to reach thousands of customers every day.
          </p>

          {/* Animated Feature Cards / Highlights */}
          <ul className="space-y-3.5 pt-2 text-fluid-sm text-white/90">
            <li className="animate-reveal-up delay-300 flex items-center gap-3.5 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:translate-x-1 transition-all duration-300">
              <span className="size-2.5 rounded-full bg-primary shadow-[0_0_10px_var(--color-primary)] shrink-0" />
              <span>Real-time order tracking &amp; instant checkout</span>
            </li>

            <li className="animate-reveal-up delay-400 flex items-center gap-3.5 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:translate-x-1 transition-all duration-300">
              <span className="size-2.5 rounded-full bg-accent shadow-[0_0_10px_var(--color-accent)] shrink-0" />
              <span>Dedicated seller analytics &amp; inventory tools</span>
            </li>

            <li className="animate-reveal-up delay-500 flex items-center gap-3.5 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] hover:translate-x-1 transition-all duration-300">
              <span className="size-2.5 rounded-full bg-primary shadow-[0_0_10px_var(--color-primary)] shrink-0" />
              <span>Role-based accounts for shoppers &amp; store owners</span>
            </li>
          </ul>
        </div>

        {/* Footer */}
        <div className="relative z-10 animate-reveal-up delay-500 flex items-center justify-between text-fluid-xs text-white/50 border-t border-white/10 pt-6">
          <span>&copy; 2026 Marketplace Platform</span>
          <Link
            href="/"
            className="hover:text-white transition-colors inline-flex items-center gap-1 group"
          >
            <span>Back to Storefront</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              &rarr;
            </span>
          </Link>
        </div>
      </aside>

      {/* RIGHT PANEL: Route-Based Dynamic Form Slot */}
      <div className="flex flex-col justify-between min-h-dvh bg-canvas">
        {/* Mobile Header */}
        <header className="lg:hidden flex items-center justify-between px-6 py-5 border-b border-secondary/10 bg-white">
          <Link
            href="/"
            className="text-fluid-lg font-bold tracking-tight text-secondary"
          >
            Storefront<span className="text-primary">.</span>
          </Link>
          <Link
            href="/"
            className="text-fluid-sm font-medium text-secondary/70 hover:text-secondary"
          >
            &larr; Store
          </Link>
        </header>

        {/* Centered Form Area (Animated per route via template.tsx) */}
        <main className="flex-1 flex items-center justify-center px-6 py-10 sm:px-10">
          <div className="w-full max-w-md">{children}</div>
        </main>

        {/* Mobile Footer */}
        <footer className="lg:hidden py-5 text-center text-fluid-xs text-secondary/60">
          &copy; 2026 Marketplace Platform. All rights reserved.
        </footer>
      </div>
    </div>
  );
}
