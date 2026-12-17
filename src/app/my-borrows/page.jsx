import DesktopBorrowCard from "@/components/DesktopBorrowCard";
import MobileBorrowCard from "@/components/MobileBorrowCard";
import { auth } from "@/lib/auth";
import getTokenFromServer from "@/lib/getTokenFromServer";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import React from "react";

export const metadata = {
  title: "BookNook | My Borrows",
};

const getBorrows = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const token = await getTokenFromServer();

  if (!session?.user?.email || !token) {
    redirect("/login?callbackUrl=%2Fmy-borrows");
  }

  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/borrows`, {
    cache: "no-store",
    headers: {
      authorization: `Bearer ${token}`,
    },
  });

  if (res.status === 401) {
    redirect("/login?callbackUrl=%2Fmy-borrows");
  }

  if (!res.ok) {
    console.log("STATUS:", res.status);
    throw new Error(`Failed to fetch borrows (${res.status})`);
  }

  const allBorrows = await res.json();

  return Array.isArray(allBorrows)
    ? allBorrows.filter(
        (borrow) =>
          (borrow.userEmail || borrow.addedbyEmail) === session.user.email,
      )
    : [];
};

const MyBorrowPage = async () => {
  const borrows = await getBorrows();

  return (
    <section className="min-h-screen w-full bg-[#FFF7ED] py-10 transition-colors dark:bg-[#111827] sm:py-14">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-8 text-center">
          <h1 className="section-heading">My Borrows</h1>
          <p className="section-text mx-auto mt-2">
            Track the books you&apos;ve borrowed and manage your return dates.
          </p>
        </div>

        {/* Mobile View */}
        <div className="space-y-4 md:hidden">
          {borrows.length > 0 ? (
            borrows.map((borrow) => (
              <MobileBorrowCard
                key={borrow._id}
                borrow={borrow}
              ></MobileBorrowCard>
            ))
          ) : (
            <div className="rounded-2xl border border-slate-200/80 bg-white px-6 py-10 text-center shadow-sm dark:border-white/10 dark:bg-slate-900">
              <div className="space-y-2">
                <p className="text-base font-semibold text-slate-800 dark:text-white">
                  Nothing borrowed right now.
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  You have returned all your borrowed books.
                </p>
                <div className="pt-1">
                  <Link
                    href="/books"
                    className="custom-btn btn-original mt-8 px-6 py-3 text-sm sm:text-base"
                  >
                    Browse Books
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm dark:border-white/10 dark:bg-slate-900 md:block">
          <div className="overflow-x-auto">
            <table className="w-full min-w-170 border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200/80 bg-[#EDE9FE]/80 text-xs font-semibold text-slate-600 dark:border-white/10 dark:bg-slate-800/80 dark:text-slate-300">
                  <th className="py-3.5 pl-6 pr-4">Image</th>
                  <th className="px-4 py-3.5">Title</th>
                  <th className="px-4 py-3.5">Borrow Date</th>
                  <th className="px-4 py-3.5">Return Date</th>
                  <th className="py-3.5 pl-4 pr-6">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200/70 text-sm dark:divide-white/10">
                {borrows.length > 0 ? (
                  borrows.map((borrow) => (
                    <DesktopBorrowCard
                      key={borrow._id}
                      borrow={borrow}
                    ></DesktopBorrowCard>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-10 text-center">
                      <div className="space-y-2">
                        <p className="text-base font-semibold text-slate-800 dark:text-white">
                          Nothing borrowed right now.
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          You have returned all your borrowed books.
                        </p>
                        <div className="pt-1">
                          <Link
                            href="/books"
                            className="custom-btn btn-original mt-8 px-6 py-3 text-sm sm:text-base"
                          >
                            Browse Books
                          </Link>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Return policy */}
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          Kindly return your borrowed books within 10 days so others can enjoy
          them too.
        </p>
      </div>
    </section>
  );
};

export default MyBorrowPage;