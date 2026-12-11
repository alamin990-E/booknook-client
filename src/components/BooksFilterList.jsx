"use client";

import React, { useState } from "react";
import BookCard from "@/components/BookCard";

const BooksFilterList = ({ books = [] }) => {
  const safeBooks = Array.isArray(books) ? books : [];
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // Get unique categories
  const categories = [
    "All",
    ...new Set(safeBooks.map((book) => book.category).filter(Boolean)),
  ];

  // Filter books
  const filteredBooks = safeBooks.filter((book) => {
    const matchesCategory =
      category === "All" || book.category === category;

    const matchesSearch =
      book.title?.toLowerCase().includes(search.toLowerCase()) ||
      book.author?.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      {/* Filter Buttons */}
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`rounded-full px-4 py-1.5 cursor-pointer  text-sm font-medium transition ${
                category === item
                  ? "bg-[#F97316] text-white"
                  : "border border-slate-200 bg-white text-slate-700 dark:border-white/10 dark:bg-[#0F172A] dark:text-slate-300"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Search */}
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by title or author..."
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm outline-none focus:border-[#F97316] md:w-80 dark:border-white/10 dark:bg-[#0F172A] dark:text-white"
        />
      </div>

      {/* Books */}
      {filteredBooks.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredBooks.map((book) => (
            <BookCard key={book._id} book={book} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white py-12 text-center dark:border-white/10 dark:bg-[#0F172A]">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            No matching books found.
          </p>
        </div>
      )}
    </div>
  );
};

export default BooksFilterList;
