import Link from "next/link";
import { FiHome, FiShoppingBag, FiAlertCircle } from "react-icons/fi";

export default function NotFound() {
  return (
    <main className="hero-screen section-space bg-canvas">
      <div className="page-container flex min-h-full flex-col items-center justify-center text-center">
        {/* Brand Logo */}
        <Link
          href="/"
          className="mb-8 text-fluid-2xl font-bold tracking-tight text-primary"
        >
          Vendo<span className="text-secondary">Hub</span>
        </Link>

        {/* 404 Card */}
        <div className="w-full max-w-md rounded-2xl border border-secondary/10 bg-white p-card-p shadow-sm">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent-light text-accent">
            <FiAlertCircle className="h-6 w-6" />
          </div>

          <p className="mx-auto text-fluid-xs font-bold uppercase tracking-wider text-primary">
            404 Error
          </p>

          <h1 className="mt-2 text-fluid-2xl font-bold text-secondary">
            Page not found
          </h1>

          <p className="mx-auto mt-2 text-fluid-sm leading-relaxed text-secondary/70">
            Sorry, we couldn&apos;t find the page you&apos;re looking for. It may
            have been moved, deleted, or the link might be incorrect.
          </p>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-fluid-sm font-medium text-white transition-colors hover:bg-primary-hover sm:w-auto"
            >
              <FiHome className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>

            <Link
              href="/account/dashboard"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-secondary/20 bg-white px-5 py-2.5 text-fluid-sm font-medium text-secondary transition-colors hover:bg-canvas sm:w-auto"
            >
              <FiShoppingBag className="h-4 w-4" />
              <span>My Account</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
