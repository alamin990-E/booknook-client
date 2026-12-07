import React from "react";
import BookDetails from "@/components/BookDetails";

export const instant = false;

const BookDetailsPage = async ({ params }) => {
  const { id } = await params;

  const res = await fetch(`http://localhost:8000/books/${id}`, {
    cache: "no-store",
  });

  const book = await res.json();

  return (
    <section className="min-h-screen px-4 py-10">
      <BookDetails book={book} />
    </section>
  );
};

export default BookDetailsPage;