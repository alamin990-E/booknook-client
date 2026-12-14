
import React from "react";
import { notFound } from "next/navigation";
import BookDetails from "@/components/BookDetails";
import getTokenFromServer from "@/lib/getTokenFromServer";

const getBook = async (id) => {
  try {
    const token = await getTokenFromServer();

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/books/${id}`, {
      cache: "no-store",
      headers: {
        authorization: `Bearer ${token}`,
      },
    });

    if (res.status === 404 || res.status === 400) {
      notFound();
    }

    if (!res.ok) {
      notFound();
    }

    const contentType = res.headers.get("content-type") || "";

    if (!contentType.includes("application/json")) {
      notFound();
    }

    const book = await res.json();

    if (!book || (!book._id && !book.id)) {
      notFound();
    }

    return book;
  } catch (error) {
    console.error("Error fetching book:", error);
    throw error;
  }
};

const BookDetailsPage = async ({ params }) => {
  const { id } = await params;

  const book = await getBook(id);

  return (
    <section className="min-h-screen px-4 py-10">
      <title>{`BookNook | ${book.title}`}</title>
      <BookDetails book={book} />
    </section>
  );
};

export default BookDetailsPage;
