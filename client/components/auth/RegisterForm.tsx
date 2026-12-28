export default function RegisterForm() {
  return (
    <form className="space-y-4">
      {/* Full Name */}
      <div className="space-y-1.5">
        <label
          htmlFor="name"
          className="block text-fluid-sm font-medium text-secondary"
        >
          Full name <span className="text-red-500">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          placeholder="Jane Doe"
          className="w-full px-3.5 py-2.5 rounded-lg border border-secondary/20 bg-white text-secondary text-fluid-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
        />
      </div>

      {/* Email */}
      <div className="space-y-1.5">
        <label
          htmlFor="email"
          className="block text-fluid-sm font-medium text-secondary"
        >
          Email address <span className="text-red-500">*</span>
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

      {/* Phone Number */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label
            htmlFor="phone"
            className="block text-fluid-sm font-medium text-secondary"
          >
            Phone number{" "}
            <span className="text-secondary/50 font-normal">(Optional)</span>
          </label>
          <span className="text-fluid-xs text-accent font-medium">
            Required for Sellers
          </span>
        </div>
        <input
          id="phone"
          name="phone"
          type="tel"
          placeholder="+1 (555) 000-0000"
          className="w-full px-3.5 py-2.5 rounded-lg border border-secondary/20 bg-white text-secondary text-fluid-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
        />
      </div>

      {/* Password */}
      <div className="space-y-1.5">
        <label
          htmlFor="password"
          className="block text-fluid-sm font-medium text-secondary"
        >
          Password <span className="text-red-500">*</span>
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          placeholder="At least 8 characters"
          className="w-full px-3.5 py-2.5 rounded-lg border border-secondary/20 bg-white text-secondary text-fluid-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
        />
      </div>

      {/* Confirm Password */}
      <div className="space-y-1.5">
        <label
          htmlFor="confirmPassword"
          className="block text-fluid-sm font-medium text-secondary"
        >
          Confirm password <span className="text-red-500">*</span>
        </label>
        <input
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          required
          placeholder="Re-enter your password"
          className="w-full px-3.5 py-2.5 rounded-lg border border-secondary/20 bg-white text-secondary text-fluid-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full py-2.5 px-4 rounded-lg bg-primary hover:bg-primary-hover text-white font-semibold text-fluid-sm transition-colors cursor-pointer"
      >
        Create account
      </button>
    </form>
  );
}
