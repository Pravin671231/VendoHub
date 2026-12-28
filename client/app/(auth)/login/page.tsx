import Link from "next/link";
import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h1 className="text-fluid-2xl font-bold text-secondary">
          Welcome back
        </h1>
        <p className="text-fluid-sm text-secondary/70">
          Enter your credentials to access your account
        </p>
      </div>

      <LoginForm />

      <p className="text-center text-fluid-sm text-secondary/70">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-semibold text-primary hover:text-primary-hover"
        >
          Create account
        </Link>
      </p>
    </div>
  );
}
