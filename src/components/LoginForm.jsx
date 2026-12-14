"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { FcGoogle } from "react-icons/fc";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

const LoginForm = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";

  const handleLogin = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const user = Object.fromEntries(formData.entries());

    try {
      setLoading(true);

      const { data, error } = await authClient.signIn.email({
        ...user,
        callbackURL: callbackUrl,
      });

      if (error) {
        return toast.error(
          error.message || "Invalid email or password. Please try again!",
        );
      }

      if (data) {
        toast.success("Logged in successfully!");
        router.replace(callbackUrl);
        router.refresh();
      }
    } catch (error) {
      toast.error("Something went wrong! Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
  await authClient.signIn.social({
    provider: "google",
    callbackURL: callbackUrl,
  });
};

  return (
    <section className="flex min-h-screen items-center justify-center py-8 sm:py-12 ">
      <div className="w-full max-w-sm rounded-xl border border-slate-200/80 bg-white/95 p-5 shadow-xl backdrop-blur-sm sm:max-w-md sm:rounded-2xl sm:p-7 md:p-9 dark:border-white/10 dark:bg-[#0F172A]/95">
        {/* Login page Title */}
        <div className="text-center">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Welcome <span className="text-[#F97316]">Back</span>
          </h1>
          <p className="mt-2 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
            Log in to{" "}
            <span className="font-semibold text-[#F97316]">BookNook</span> and
            continue borrowing or sharing books.
          </p>
        </div>
        {/* Login page Form */}
        <form
          onSubmit={handleLogin}
          className="mt-5 space-y-3.5 sm:mt-6 sm:space-y-4"
        >
          {/* Email */}
          <div className="form-control">
            <label className="label pb-1.5 pt-0">
              <span className="label-text text-xs font-medium text-slate-700 sm:text-sm dark:text-slate-200">
                Email
              </span>
            </label>
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              className="input input-bordered h-10 w-full rounded-lg border-slate-200 bg-white text-sm text-slate-800 placeholder:text-xs placeholder:text-slate-400 focus:border-[#F97316] focus:outline-none sm:h-11 sm:placeholder:text-sm dark:border-white/15 dark:bg-[#131C31] dark:text-white"
            />
          </div>
          {/* Password */}
          <div className="form-control">
            <label className="label pb-1.5 pt-0">
              <span className="label-text text-xs font-medium text-slate-700 sm:text-sm dark:text-slate-200">
                Password
              </span>
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="current-password"
                required
                placeholder="Enter your password"
                className="input input-bordered h-10 w-full rounded-lg border-slate-200 bg-white pr-10 text-sm text-slate-800 placeholder:text-xs placeholder:text-slate-400 focus:border-[#F97316] focus:outline-none sm:h-11 sm:placeholder:text-sm dark:border-white/15 dark:bg-[#131C31] dark:text-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-[#F97316] dark:text-slate-400"
              >
                {showPassword ? (
                  <FiEyeOff className="size-4" />
                ) : (
                  <FiEye className="size-4" />
                )}
              </button>
            </div>
            {/* Forget Password */}
            <div className="mt-1.5 flex justify-end">
              <span
                onClick={() =>
                  toast.error("Forgot password feature coming soon!")
                }
                className="cursor-pointer text-xs font-medium text-[#F97316] hover:underline"
              >
                Forget Password?
              </span>
            </div>
          </div>
          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="custom-btn btn-original mt-2 w-full py-2.5 text-sm sm:py-3"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        {/* Divider */}
        <div className="my-4 flex items-center gap-3 sm:my-5">
          <div className="h-px flex-1 bg-slate-200 dark:bg-white/15"></div>
          <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
            OR
          </span>
          <div className="h-px flex-1 bg-slate-200 dark:bg-white/15"></div>
        </div>
        {/* Google Login Button */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          className="custom-btn btn-outline-custom w-full py-2 text-xs sm:py-2.5 sm:text-sm"
        >
          <FcGoogle className="mr-2 inline-block size-4 align-middle sm:size-5" />
          <span className="align-middle">Continue with Google</span>
        </button>
        {/* No Account Go to Register Page */}
        <p className="mt-5 text-center text-xs text-slate-600 sm:mt-6 sm:text-sm dark:text-slate-400">
          Don&apos;t have an account?{" "}
          <Link
            href={
              callbackUrl !== "/"
                ? `/register?callbackUrl=${encodeURIComponent(callbackUrl)}`
                : "/register"
            }
            className="font-semibold text-[#F97316] hover:underline"
          >
            Register
          </Link>
        </p>
      </div>
    </section>
  );
};

export default LoginForm;