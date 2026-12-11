import React from "react";
import Link from "next/link";
import Image from "next/image";

const BookCard = ({ book }) => {
  return (
    <div className="flex h-full w-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-shadow duration-200 hover:shadow-md dark:border-white/10 dark:bg-[#0F172A]">
      <div>
        {/* cover and badge */}
        <div className="relative flex h-64 w-full items-center justify-center overflow-hidden rounded-xl bg-slate-100 p-3 dark:bg-[#131C31]">
          {book?.image ? (
            <Image
              src={book.image}
              alt={book?.title || "Book Cover"}
              width={240}
              height={320}
              referrerPolicy="no-referrer"
              unoptimized
              className="mx-auto h-full w-auto rounded-lg object-contain"
            />
          ) : (
            <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
              No Cover Image
            </span>
          )}

          <span className="absolute top-3 left-3 rounded-full border border-[#F97316]/25 bg-orange-50/95 px-3 py-1 text-[11px] font-bold tracking-wider text-[#F97316] uppercase shadow-sm backdrop-blur-xs dark:border-[#F97316]/30 dark:bg-[#1E1B18]/90">
            {book?.category || "General"}
          </span>
        </div>

        {/* Title */}
        <h2 className="mt-4 line-clamp-1 text-lg font-bold text-slate-800 dark:text-white">
          {book?.title}
        </h2>

        {/* Author */}
        <p className="mt-1 line-clamp-1 text-sm font-medium text-slate-500 dark:text-slate-400">
          {book?.author}
        </p>

        {/* Added By Info */}
        <p className="mt-1.5 line-clamp-1 text-xs text-slate-400 dark:text-slate-500">
          Added by {book?.userName || "Unknown"}
          {book?.userEmail ? ` · ${book.userEmail}` : ""}
        </p>

        {/* Copies Pill */}
        <div className="mt-3">
          <span className="inline-block rounded-md bg-[#F97316]/10 px-2.5 py-1 text-xs font-semibold text-[#F97316]">
            {book?.totalCopies} copies available
          </span>
        </div>
      </div>

      {/* Button */}
      <div className="mt-5">
        <Link
          href={`/books/${book?._id}`}
          prefetch={false}
          className="custom-btn btn-original w-full py-2.5 text-sm"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default BookCard;
