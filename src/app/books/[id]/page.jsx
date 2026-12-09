import React from "react";
import { notFound } from "next/navigation";
import BookDetails from "@/components/BookDetails";

export async function generateMetadata({ params }) {
  const { id } = await params;

  try {
    const res = await fetch(`http://localhost:8000/books/${id}`, {
      cache: "no-store",
    });

    if (res.ok) {
      const contentType = res.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        const book = await res.json();
        if (book?.title) {
          return {
            title: `BookNook | ${book.title}`,
          };
        }
      }
    }
  } catch {
    
  }

  return {
    title: "BookNook | Book Details",
  };
}

const BookDetailsPage = async ({ params }) => {
  const { id } = await params;

  const res = await fetch(`http://localhost:8000/books/${id}`, {
    cache: "no-store",
  });

  if (res.status === 404 || res.status === 400) {
    notFound();
  }

  if (!res.ok) {
    notFound()
  }

  const contentType = res.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    notFound();
  }

  const book = await res.json();

  if (!book || (!book._id && !book.id)) {
    notFound();
  }

  return (
    <section className="min-h-screen px-4 py-10">
      <BookDetails book={book} />
    </section>
  );
};

export default BookDetailsPage;