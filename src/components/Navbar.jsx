"use client";

import { useTheme } from "next-themes";
import React, { useState } from "react";
import Link from "next/link";
import { RxHamburgerMenu } from "react-icons/rx";
import { FiSun, FiMoon } from "react-icons/fi";
import NavLinks from "./NavLinks";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);

  const navMenu = () => (
    <>
      <li>
        <NavLinks href="/" onClick={() => setOpen(false)}>
          Home
        </NavLinks>
      </li>
      <li>
        <NavLinks href="/all- books" onClick={() => setOpen(false)}>
          All Books
        </NavLinks>
      </li>
      <li>
        <NavLinks href="/add-book" onClick={() => setOpen(false)}>
          Add Book
        </NavLinks>
      </li>
      <li>
        <NavLinks href="/my-books" onClick={() => setOpen(false)}>
          My Books
        </NavLinks>
      </li>
      <li>
        <NavLinks href="/my-borrows" onClick={() => setOpen(false)}>
          My Borrows
        </NavLinks>
      </li>
    </>
  );

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white dark:border-white/10 dark:bg-[#0F172A]">
      <div className="mx-auto w-full max-w-7xl relative flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
        {/*  Hamburger & Logo */}
        <div className="flex shrink-0 items-center gap-2">
          {/*  Mobile Hamburger */}
          <div className="text-slate-700 dark:text-slate-200 md:hidden">
            <RxHamburgerMenu
              onClick={() => setOpen(!open)}
              className="size-6 sm:size-7 cursor-pointer"
            />
          </div>

          {/*Hamburger Dropdown Menu */}
          {open && (
            <div className="absolute top-full left-4 mt-2 w-53 flex flex-col bg-white dark:bg-[#13161D] p-4 text-sm md:hidden rounded-[5px] border border-slate-200 dark:border-white/10 shadow-xl">
              <ul className="flex flex-col py-1 gap-1.5">{navMenu()}</ul>

              {/* Dropdown LogIn Button & SignUp Button */}
              <div className="mt-3 pt-3 border-t border-slate-200 dark:border-white/10 flex flex-col gap-2 sm:hidden">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "default" }),
                    "w-full justify-center border-[#F97316]/40 text-slate-700 hover:border-[#F97316] hover:bg-orange-50 hover:text-[#F97316] dark:border-white/15 dark:bg-transparent dark:text-[#F97316] dark:hover:bg-white/5",
                  )}
                >
                  Log In
                </Link>
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className={cn(
                    buttonVariants({ variant: "default", size: "default" }),
                    "w-full justify-center bg-[#F97316] text-white hover:bg-[#EA580C]",
                  )}
                >
                  Sign Up
                </Link>
              </div>
            </div>
          )}

          {/* Logo */}
          <div className="absolute  left-1/2  sm:left-[41%] -translate-x-1/2 md:static md:translate-x-0">
            <Link
              href="/"
              className="font-heading flex items-center gap-1.25 text-xl sm:text-2xl font-bold tracking-tight"
            >
              <span className="text-[22px] sm:text-3xl text-[#F97316] leading-none">
                🕮︎
              </span>
              <span>
                <span className="text-slate-900 dark:text-white">Book</span>
                <span className="text-[#F97316]">Nook</span>
              </span>
            </Link>
          </div>
        </div>

        {/* Desktop menu Menu */}
        <ul className="hidden md:flex lg:absolute lg:left-1/2 lg:-translate-x-1/2 items-center gap-1 lg:gap-3">
          {navMenu()}
        </ul>

        {/* Theme Icon , LogIn & SignUp Buttons */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {/* Dark / Light Theme Icon */}
          <button
            type="button"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
            className={cn(
              buttonVariants({ variant: "outline", size: "icon" }),
              "cursor-pointer border-slate-200 text-slate-700 hover:border-[#F97316] hover:bg-orange-50 hover:text-[#F97316] dark:border-white/15 dark:bg-transparent dark:text-slate-200 dark:hover:bg-white/5 dark:hover:text-[#F97316]",
            )}
          >
            <FiSun className="hidden size-4 dark:block" />
            <FiMoon className="size-4 dark:hidden" />
          </button>

          {/* LogIn & SignUp Button */}
          <div className="hidden sm:flex items-center gap-2 sm:gap-2.5">
            <Link
              href="/login"
              className={cn(
                buttonVariants({ variant: "outline", size: "default" }),
                "border-[#F97316]/40 text-slate-700 hover:border-[#F97316] hover:bg-orange-50 hover:text-[#F97316] dark:border-white/15 dark:bg-transparent dark:text-[#F97316] dark:hover:bg-white/5 px-3.5 sm:px-4",
              )}
            >
              Log In
            </Link>
            <Link
              href="/register"
              className={cn(
                buttonVariants({ variant: "default", size: "default" }),
                "bg-[#F97316] text-white hover:bg-[#EA580C] px-3.5 sm:px-4",
              )}
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
