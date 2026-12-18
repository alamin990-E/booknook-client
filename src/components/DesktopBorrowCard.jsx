"use client";

import getTokenFormClient from "@/lib/getTokenFormClient";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import toast from "react-hot-toast";

const DesktopBorrowCard = ({ borrow }) => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  // Delete borrow record and refresh page data
   const handleReturnBook = async () => {
    setLoading(true);

    const token = await getTokenFormClient();
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/borrows/${borrow._id}`, {
        method: "DELETE",
        headers: {
          authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Failed to return book");
        return;
      }

      if (data.deletedCount > 0) {
        toast.success(`${borrow.bookTitle} returned successfully!`);
        router.refresh();
      } else {
        toast.error(data.message || "Failed to return book");
      }
    } catch (error) {
      toast.error("Something went wrong while returning the book");
    } finally {
      setLoading(false);
    }
  };

  return (
    <tr className="border-b border-slate-200/80 bg-white transition-colors hover:bg-slate-50/70 dark:border-white/10 dark:bg-slate-900 dark:hover:bg-slate-800/40">
      {/* Image */}
      <td className="py-4 pl-6 pr-4 align-middle">
        <div className="h-14 w-10 shrink-0 overflow-hidden rounded bg-slate-100 shadow-sm dark:bg-slate-800">
          {borrow.bookImage && (
            <Image
              src={borrow.bookImage}
              alt={borrow.bookTitle || "Book cover"}
              width={80}
              height={112}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          )}
        </div>
      </td>

      {/* Title & Author */}
      <td className="px-4 py-4 align-middle">
        <p className="text-sm font-bold text-slate-800 dark:text-white">
          {borrow.bookTitle}
        </p>
        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
          {borrow.bookAuthor}
        </p>
      </td>

      {/* Borrow Date */}
      <td className="whitespace-nowrap px-4 py-4 align-middle text-xs font-medium text-slate-600 dark:text-slate-300">
        {borrow.borrowDate}
      </td>

      {/* Return Date */}
      <td className="whitespace-nowrap px-4 py-4 align-middle text-xs font-medium text-slate-600 dark:text-slate-300">
        {borrow.returnDate}
      </td>

      {/* Action */}
      <td className="whitespace-nowrap py-4 pl-4 pr-6 align-middle">
        <button
          type="button"
          onClick={handleReturnBook}
          disabled={loading}
          className="custom-btn btn-original px-4 py-2 text-xs disabled:opacity-50"
        >
          <span>{loading ? "Returning..." : "Return Book"}</span>
        </button>
      </td>
    </tr>
  );
};

export default DesktopBorrowCard;