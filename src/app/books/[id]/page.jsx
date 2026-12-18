import React from "react";
import { notFound, redirect } from "next/navigation";
import BookDetails from "@/components/BookDetails";
import getTokenFromServer from "@/lib/getTokenFromServer";

const getBook = async (id) => {
  try {
    const token = await getTokenFromServer();

    if (!token) {
      redirect(`/login?callbackUrl=${encodeURIComponent(`/books/${id}`)}`);
    }

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/books/${id}`, {
      cache: "no-store",
      headers: {
        authorization: `Bearer ${token}`,
      },
    });

    if (res.status === 401) {
      redirect(`/login?callbackUrl=${encodeURIComponent(`/books/${id}`)}`);
    }

    if (!res.ok) {
      return null;
    }

    const contentType = res.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      return null;
    }

    const book = await res.json();

    if (!book || (!book._id && !book.id)) {
      return null;
    }

    return book;
  } catch (error) {
    if (error?.digest?.startsWith?.("NEXT_REDIRECT")) {
      throw error;
    }
    console.error("Error fetching book:", error);
    return null;
  }
};

const BookDetailsPage = async ({ params }) => {
  const { id } = await params;
  const book = await getBook(id);

  if (!book) {
    notFound();
  }

  return (
    <section className="min-h-screen px-4 py-10">
      <title>{`BookNook | ${book.title || "Book Details"}`}</title>
      <BookDetails book={book} />
    </section>
  );
};

export default BookDetailsPage;