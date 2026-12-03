"use client";

import React, { useState } from "react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";

const MyProfilePage = () => {
  const { data: session, isPending } = authClient.useSession();
  const [imgError, setImgError] = useState(false);

  const user = session?.user;

  // if no image show two letter of name
  const initials = user?.name ? user.name.trim().slice(0, 2).toUpperCase() : "U";

  if (isPending) {
    return (
      <section className="mx-auto my-12 w-full max-w-3xl px-4 text-center">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Loading profile...
        </p>
      </section>
    );
  }

  if (!user) {
    return (
      <section className="mx-auto my-12 w-full max-w-3xl px-4 text-center">
        <h1 className="section-heading mb-6 text-center">My Profile</h1>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-10 dark:border-white/10 dark:bg-[#0F172A]">
          <p className="mb-5 text-base font-medium text-slate-700 dark:text-slate-300">
            Please log in to view your profile.
          </p>
          <Link
            href="/login"
            className="custom-btn btn-original px-5 py-3 text-sm"
          >
            Go to Login
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto my-12 w-full max-w-3xl px-4">
      {/* Page Heading */}
      <h1 className="section-heading mb-6 text-center">My Profile</h1>

      {/* Profile Card */}
      <div className="rounded-2xl border border-slate-200/80 textce text-center sm:text-start bg-white p-8 shadow-sm sm:p-10 dark:border-white/10 dark:bg-[#0F172A]">
        {/* Image */}
        <div className="mb-7 flex justify-center sm:justify-start">
          <div className="flex size-20 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-[#F97316] text-xl font-bold text-white dark:border-white/15">
            {user?.image && !imgError ? (
              <Image
                src={user.image}
                alt={user?.name || "User"}
                width={80}
                height={80}
                onError={() => setImgError(true)}
                className="size-full object-cover"
              />
            ) : (
              <p>{initials}</p>
            )}
          </div>
        </div>

        {/* Name */}
        <div className="mb-6">
          <p className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
            NAME
          </p>
          <p className="mt-1 text-base font-bold text-slate-700 sm:text-lg dark:text-white">
            {user?.name}
          </p>
        </div>

        {/* Email */}
        <div className="mb-8">
          <p className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
            EMAIL
          </p>
          <p className="mt-1 text-base font-bold text-slate-700 sm:text-lg dark:text-white">
            {user?.email}
          </p>
        </div>

        {/* Button */}
        <Link
          href="/my-books"
          className="custom-btn btn-original px-5 py-3 text-sm"
        >
          Manage my books
        </Link>
      </div>
    </section>
  );
};

export default MyProfilePage;