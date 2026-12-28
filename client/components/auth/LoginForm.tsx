import Link from "next/link";

export default function LoginForm() {
  return (
    <form className="space-y-4">
      <div className="space-y-1.5">
        <label
          htmlFor="email"
          className="block text-fluid-sm font-medium text-secondary"
        >
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="you@example.com"
          className="w-full px-3.5 py-2.5 rounded-lg border border-secondary/20 bg-white text-secondary text-fluid-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
        />
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label
            htmlFor="password"
            className="block text-fluid-sm font-medium text-secondary"
          >
            Password
          </label>
          <Link
            href="/forgot-password"
            className="text-fluid-xs font-medium text-primary hover:text-primary-hover"
          >
            Forgot password?
          </Link>
        </div>
        <input
          id="password"
          name="password"
          type="password"
          required
          placeholder="••••••••"
          className="w-full px-3.5 py-2.5 rounded-lg border border-secondary/20 bg-white text-secondary text-fluid-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
        />
      </div>

      <button
        type="submit"
        className="w-full py-2.5 px-4 rounded-lg bg-primary hover:bg-primary-hover text-white font-semibold text-fluid-sm transition-colors cursor-pointer"
      >
        Sign in
      </button>
    </form>
  );
}
