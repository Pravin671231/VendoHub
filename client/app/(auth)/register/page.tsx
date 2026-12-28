import Link from "next/link";
import RegisterForm from "@/components/auth/RegisterForm";

export default function RegisterPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h1 className="text-fluid-2xl font-bold text-secondary">
          Create an account
        </h1>
        <p className="text-fluid-sm text-secondary/70">
          Join as a shopper or open your seller storefront
        </p>
      </div>

      <RegisterForm />

      <p className="text-center text-fluid-sm text-secondary/70">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-primary hover:text-primary-hover"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
