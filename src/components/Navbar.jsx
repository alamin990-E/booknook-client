"use client";

import { useTheme } from "next-themes";
import React, { useState } from "react";
import Link from "next/link";
import { RxHamburgerMenu } from "react-icons/rx";
import { FiSun, FiMoon } from "react-icons/fi";
import NavLinks from "./NavLinks";
import Button from "@/components/ui/button";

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
        <NavLinks href="/books" onClick={() => setOpen(false)}>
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
      <div className="relative mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        {/* Hamburger & Logo */}
        <div className="flex shrink-0 items-center gap-2">
          {/* Mobile Hamburger */}
          <div className="text-slate-700 dark:text-slate-200 md:hidden">
            <RxHamburgerMenu
              onClick={() => setOpen(!open)}
              className="size-6 cursor-pointer sm:size-7"
            />
          </div>

          {/* Hamburger Dropdown Menu */}
          {open && (
            <div className="absolute top-full left-4 mt-2 flex w-53 flex-col rounded-[5px] border border-slate-200 bg-white p-4 text-sm shadow-xl dark:border-white/10 dark:bg-[#13161D] md:hidden">
              <ul className="flex flex-col gap-1.5 py-1">{navMenu()}</ul>

              {/* Dropdown LogIn Button & SignUp Button */}
              <div className="mt-3 flex flex-col gap-2 border-t border-slate-200 pt-3 dark:border-white/10 sm:hidden">
                <Button
                  href="/login"
                  variant="outline"
                  onClick={() => setOpen(false)}
                  className="w-full justify-center py-2"
                >
                  Log In
                </Button>
                <Button
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="w-full justify-center py-2"
                >
                  Sign Up
                </Button>
              </div>
            </div>
          )}

          {/* Logo */}
          <div className="absolute left-1/2 -translate-x-1/2 sm:left-[41%] md:static md:translate-x-0">
            <Link
              href="/"
              className="font-heading flex items-center gap-1.25 font-bold tracking-tight"
            >
              <span className="text-[30px] leading-none text-[#F97316] sm:text-3xl">
                🕮︎
              </span>
              <span className="text-[22px] sm:text-2xl">
                <span className="text-slate-900 dark:text-white">Book</span>
                <span className="text-[#F97316]">Nook</span>
              </span>
            </Link>
          </div>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden items-center gap-1 md:flex lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:gap-3">
          {navMenu()}
        </ul>

        {/* Theme Icon, LogIn & SignUp Buttons */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {/* Dark / Light Theme Icon */}
          <button
            type="button"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
            aria-label="Toggle theme"
            className="btn btn-square h-9 w-9 min-h-0 cursor-pointer rounded-[5px] border border-slate-200 bg-transparent text-slate-700 shadow-none hover:border-[#F97316] hover:bg-orange-50 hover:text-[#F97316] dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/5 dark:hover:text-[#F97316]"
          >
            <FiSun className="hidden size-4 dark:block" />
            <FiMoon className="size-4 dark:hidden" />
          </button>

          {/* LogIn & SignUp Button */}
          <div className="hidden items-center gap-2 sm:flex sm:gap-2.5">
            <Button
              href="/login"
              variant="outline"
              className="px-3.5 py-2 sm:px-4"
            >
              Log In
            </Button>
            <Button href="/register" className="px-3.5 py-2 sm:px-4">
              Sign Up
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
