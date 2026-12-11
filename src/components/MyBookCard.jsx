import React from "react";
import Image from "next/image";
import DeleteMyBookButton from "./DeletMyBookButton";
import EditMyBookButton from "./EditMybookButton";

const MyBookCard = ({ book }) => {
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
              unoptimized
              referrerPolicy="no-referrer"
              className="mx-auto h-full w-auto rounded-lg object-contain"
            />
          ) : (
            <span className="text-xs font-medium text-slate-400 dark:text-slate-500">
              No Cover Image
            </span>
          )}
        </div>

        {/* Title */}
        <h2 className="mt-4 line-clamp-1 text-lg font-bold text-slate-800 dark:text-white">
          {book?.title}
        </h2>

        {/* Author */}
        <p className="mt-1 line-clamp-1 text-sm font-medium text-slate-500 dark:text-slate-400">
          {book?.author}
        </p>

        {/* Copies Pill */}
        <div className="mt-3">
          <span className="inline-block rounded-md bg-[#F97316]/10 px-2.5 py-1 text-xs font-semibold text-[#F97316]">
            {book?.totalCopies} copies available
          </span>
        </div>
      </div>

      {/* Edit & Delete Buttons */}
      <div key={book._id} className="mt-5 flex items-center gap-2.5">
        <EditMyBookButton  book={book}></EditMyBookButton>
        <DeleteMyBookButton book={book}></DeleteMyBookButton>
      </div>
    </div>
  );
};

export default MyBookCard;
