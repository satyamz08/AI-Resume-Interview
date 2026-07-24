import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { FileText } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { extractErrorMessage } from "@/lib/axios";
import type { LoginPayload } from "@/types/auth";

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginPayload>();

  const onSubmit = async (data: LoginPayload) => {
    setServerError(null);
    setIsSubmitting(true);
    try {
      await login(data);
      const redirectTo = (location.state as { from?: string })?.from ?? "/dashboard";
      navigate(redirectTo, { replace: true });
    } catch (error) {
      setServerError(extractErrorMessage(error, "Incorrect email or password."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container-page flex min-h-[80vh] items-center justify-center py-16">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center text-center">
          <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-brand text-paper">
            <FileText size={18} />
          </span>
          <h1 className="font-display text-2xl font-medium text-ink dark:text-paper">Welcome back</h1>
          <p className="mt-1.5 text-sm text-ink-soft dark:text-paper/70">Log in to pick up where you left off.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink dark:text-paper">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              className="w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-brand dark:border-line-dark dark:bg-surface-dark-soft dark:text-paper"
              {...register("email", { required: "Email is required" })}
            />
            {errors.email && <p className="mt-1.5 text-xs text-weakness">{errors.email.message}</p>}
          </div>

          <div>
            <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-ink dark:text-paper">
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              className="w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition focus:border-brand dark:border-line-dark dark:bg-surface-dark-soft dark:text-paper"
              {...register("password", { required: "Password is required" })}
            />
            {errors.password && <p className="mt-1.5 text-xs text-weakness">{errors.password.message}</p>}
          </div>

          {serverError && (
            <p className="rounded-lg bg-weakness-bg px-3 py-2 text-sm text-weakness dark:bg-weakness/10">
              {serverError}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-chip bg-brand py-2.5 text-sm font-medium text-paper transition hover:bg-brand-hover disabled:opacity-60"
          >
            {isSubmitting ? "Logging in…" : "Log in"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-ink-soft dark:text-paper/70">
          Don't have an account?{" "}
          <Link to="/signup" className="font-medium text-brand">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
