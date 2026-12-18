import MyBookCard from "@/components/MyBookCard";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import React from "react";

export const metadata = {
  title: "BookNook | My Books",
};

const getBooks = async () => {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    const userEmail = session?.user?.email;
    if (!userEmail) {
      redirect("/login?callbackUrl=%2Fmy-books");
    }

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/books`, {
      cache: "no-store",
    });

    if (!res.ok) {
      return [];
    }

    const allBooks = await res.json();

    if (!Array.isArray(allBooks)) {
      return [];
    }

    return allBooks.filter(
      (book) => (book.userEmail || book.addedbyEmail) === userEmail,
    );
  } catch (error) {
    if (error?.digest?.startsWith?.("NEXT_REDIRECT")) {
      throw error;
    }
    console.error("Error fetching books:", error);
    return [];
  }
};

const Mybookspage = async () => {
  const books = await getBooks();

  return (
    <section className="mx-auto my-10 w-full max-w-7xl sm:my-12">
      {/* Section Heading */}
      <div className="mb-8 text-center sm:mb-10">
        <h1 className="section-heading">My Books</h1>
        <p className="section-text mx-auto mt-2">
          Manage, update, or remove the books you have shared with the BookNook
          community
        </p>
      </div>

      {/* My Books */}
      {books?.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {books.map((book) => (
            <MyBookCard key={book._id} book={book} />
          ))}
        </div>
      ) : (
        <div className="flex min-h-90 w-full flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white px-6 py-12 text-center shadow-sm dark:border-white/10 dark:bg-[#0F172A]">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F97316]/10 text-[#F97316]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
            </svg>
          </div>

          <h3 className="mt-4 text-lg font-bold text-slate-800 dark:text-white">
            Your shelf is ready.
          </h3>

          <p className="mt-1.5 max-w-md text-sm text-slate-500 dark:text-slate-400">
            Add a book to share it with readers across the library.
          </p>

          <Link
            href="/books"
            prefetch={false}
            className="custom-btn btn-original mt-5 px-5 py-2.5 text-sm"
          >
            Browse Books →
          </Link>
        </div>
      )}
    </section>
  );
};

export default Mybookspage;