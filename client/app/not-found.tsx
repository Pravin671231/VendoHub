import Link from "next/link";
import { FiHome, FiShoppingBag, FiAlertCircle } from "react-icons/fi";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-canvas px-4 py-16 text-center">
      {/* Brand Logo */}
      <Link
        href="/"
        className="mb-8 text-2xl font-bold tracking-tight text-primary"
      >
        Vendo<span className="text-secondary">Hub</span>
      </Link>

      {/* 404 Card */}
      <div className="max-w-md w-full bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">
        <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-accent-light text-accent flex items-center justify-center">
          <FiAlertCircle className="w-6 h-6" />
        </div>

        <p className="text-sm font-bold uppercase tracking-wider text-primary">
          404 Error
        </p>

        <h1 className="mt-2 text-2xl font-bold text-text-main">
          Page not found
        </h1>

        <p className="mt-2 text-sm text-text-muted leading-relaxed">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. It may
          have been moved, deleted, or the link might be incorrect.
        </p>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary hover:bg-primary-hover text-text-inverse text-sm font-medium transition-colors"
          >
            <FiHome className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/account/dashboard"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 text-text-main text-sm font-medium transition-colors"
          >
            <FiShoppingBag className="w-4 h-4" />
            <span>My Account</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
