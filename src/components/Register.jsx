"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FcGoogle } from "react-icons/fc";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

const Register = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/";
  const loginUrl =
    callbackUrl !== "/"
      ? `/login?callbackUrl=${encodeURIComponent(callbackUrl)}`
      : "/login";

  const handleRegister = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const user = Object.fromEntries(formData.entries());

    try {
      if (user.password.length < 6) {
        return toast.error("Password must be at least 6 characters long!");
      }
      if (!/[A-Z]/.test(user.password)) {
        return toast.error(
          "Password must include at least one uppercase letter!",
        );
      }
      if (!/[a-z]/.test(user.password)) {
        return toast.error(
          "Password must include at least one lowercase letter!",
        );
      }

      setLoading(true);

      const { data, error } = await authClient.signUp.email({
        ...user,
        callbackURL: loginUrl,
      });

      if (error) {
        return toast.error(
          error.message?.includes("already")
            ? "An account with this email already exists. Please log in!"
            : error.message || "Registration failed. Please try again!",
        );
      }

      if (data) {
        toast.success("Account created successfully! Please log in.");
        router.push(loginUrl);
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
        {/* Register page Tittle */}
        <div className="text-center">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Create Your <span className="text-[#F97316]">Account</span>
          </h1>
          <p className="mt-2 text-xs text-slate-600 sm:text-sm dark:text-slate-400">
            Join <span className="font-semibold text-[#F97316]">BookNook</span>{" "}
            and start borrowing or sharing books.
          </p>
        </div>
        {/* Register page Form */}
        <form
          onSubmit={handleRegister}
          className="mt-5 space-y-3.5 sm:mt-6 sm:space-y-4"
        >
          {/* Name */}
          <div className="form-control">
            <label className="label pb-1.5 pt-0">
              <span className="label-text text-xs font-medium text-slate-700 sm:text-sm dark:text-slate-200">
                Full Name
              </span>
            </label>
            <input
              type="text"
              name="name"
              autoComplete="name"
              required
              placeholder="Your name"
              className="input input-bordered h-10 w-full rounded-lg border-slate-200 bg-white text-sm text-slate-800 placeholder:text-xs placeholder:text-slate-400 focus:border-[#F97316] focus:outline-none sm:h-11 sm:placeholder:text-sm dark:border-white/15 dark:bg-[#131C31] dark:text-white"
            />
          </div>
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
          {/* Pahoto Url */}
          <div className="form-control">
            <label className="label pb-1.5 pt-0">
              <span className="label-text text-xs font-medium text-slate-700 sm:text-sm dark:text-slate-200">
                Photo URL
              </span>
            </label>
            <input
              type="url"
              name="image"
              autoComplete="image"
              placeholder="Enter your photo URL"
              className="input input-bordered h-10 w-full rounded-lg border-slate-200 bg-white text-sm text-slate-800 placeholder:text-xs placeholder:text-slate-400 focus:border-[#F97316] focus:outline-none sm:h-11 sm:placeholder:text-sm dark:border-white/15 dark:bg-[#131C31] dark:text-white"
            />
          </div>
          {/* Password  */}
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
                autoComplete="new-password"
                required
                placeholder="At least 6 chars (include A-Z and a-z)"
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
          </div>
          {/* Register Buttons */}
          <button
            type="submit"
            disabled={loading}
            className="custom-btn btn-original mt-2 w-full py-2.5 text-sm sm:py-3"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>
        {/* divider  */}
        <div className="my-4 flex items-center gap-3 sm:my-5">
          <div className="h-px flex-1 bg-slate-200 dark:bg-white/15"></div>
          <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
            OR
          </span>
          <div className="h-px flex-1 bg-slate-200 dark:bg-white/15"></div>
        </div>
        {/* Google register button */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          className="custom-btn btn-outline-custom w-full py-2 text-xs sm:py-2.5 sm:text-sm"
        >
          <FcGoogle className="mr-2 inline-block size-4 align-middle sm:size-5" />
          <span className="align-middle">Continue with Google</span>
        </button>
        {/* Already Account Go to Login Page */}
        <p className="mt-5 text-center text-xs text-slate-600 sm:mt-6 sm:text-sm dark:text-slate-400">
          Already have an account?{" "}
          <Link
            href={loginUrl}
            className="font-semibold text-[#F97316] hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Register;