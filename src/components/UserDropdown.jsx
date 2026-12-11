"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiChevronDown, FiLogOut, FiUser } from "react-icons/fi";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";

const UserDropdown = (props) => {
  const router = useRouter();
  const user = props.user;
  const [imgError, setImgError] = useState(false);

  // if no image show two letter of name
  const initials = user?.name
    ? user.name.trim().slice(0, 2).toUpperCase()
    : "U";

  const handleLogout = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          toast.success("Logged out successfully!");
          router.push("/login");
          router.refresh();
        },
      },
    });
  };

  return (
    <div className="dropdown dropdown-end">
      {/* Image  */}
      <div
        tabIndex={0}
        role="button"
        className="flex cursor-pointer items-center gap-1.5 rounded-full py-1 pr-2 pl-1 transition hover:bg-slate-100 dark:hover:bg-white/10"
      >
        <div className="avatar">
          <div className="flex size-9 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-[#F97316] text-xs font-bold text-white dark:border-white/15">
            {user?.image && !imgError ? (
              <Image
                src={user.image}
                alt={user?.name || "User"}
                width={36}
                height={36}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="size-full object-cover"
              />
            ) : (
              <p>{initials}</p>
            )}
          </div>
        </div>
        <FiChevronDown className="size-4 text-slate-500 dark:text-slate-400" />
      </div>
      {/* Dropdown Menu */}
      <ul
        tabIndex={0}
        className="dropdown-content menu z-50 mt-3 w-60 rounded-xl border border-slate-200/80 bg-white p-3 shadow-xl dark:border-white/10 dark:bg-[#0F172A]"
      >
        <li className="pointer-events-none px-2 py-1.5">
          <div className="flex flex-col items-start gap-0.5 p-0">
            <p className="w-full truncate text-sm font-bold text-slate-900 dark:text-white">
              {user?.name}
            </p>
            <p className="w-full truncate text-xs text-slate-500 dark:text-slate-400">
              {user?.email}
            </p>
          </div>
        </li>

        <div className="my-1.5 h-px bg-slate-200 dark:bg-white/10"></div>
        {/* Profile Link */}
        <li>
          <Link
            href="/my-profile"
            className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700 hover:bg-[#F97316]/10 hover:text-[#F97316] dark:text-slate-200"
          >
            <FiUser className="size-4" />
            <span>My Profile</span>
          </Link>
        </li>
        {/* Logout Button */}
        <li>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700 hover:bg-red-500/10 hover:text-red-500 dark:text-slate-200"
          >
            <FiLogOut className="size-4" />
            <span>Logout</span>
          </button>
        </li>
      </ul>
    </div>
  );
};

export default UserDropdown;
