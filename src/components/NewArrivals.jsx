import React from "react";
import Link from "next/link";
import BookCard from "@/components/BookCard";

const NewArrivals = async () => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/books?limit=6`, {
    cache: "no-store",
  });
  const books = await res.json();

  return (
    <section className="mx-auto my-15 w-full max-w-7xl">
        {/* Heading */}
      <div className="mb-8 text-center">
        <h2 className="section-heading">New Arrivals</h2>
        <p className="section-text mx-auto mt-2">
          Latest books freshly added to BookNook
        </p>
      </div>
        {/* Books Grid  */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.isArray(books) &&
          books.map((book) => <BookCard key={book._id} book={book} />)}
      </div>
        
        {/* Button */}
      <div className="mt-10 text-center">
        <Link href="/books" className="custom-btn btn-original px-6 py-2.5 text-sm">
          See All Books
        </Link>
      </div>
    </section>
  );
};

export default NewArrivals;

