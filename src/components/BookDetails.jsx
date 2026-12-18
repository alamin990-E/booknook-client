"use client";
import { authClient } from "@/lib/auth-client";
import getTokenFormClient from "@/lib/getTokenFormClient";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";

const BookDetails = ({ book }) => {
  const { data: session } = authClient.useSession();
  const user = session?.user;

  const [isLoading, setIsLoading] = useState(false);
  const [availableCopies, setAvailableCopies] = useState(
    book?.totalCopies ?? 0,
  );

  const formatShortDate = (dateObj) =>
    dateObj.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  const handleBorrowText = () => {
    if (availableCopies === 0) {
      return "Not Available";
    }
    return "Borrow This Book";
  };

  const handleBorrow = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    const borrowDate = formatShortDate(new Date());
    const returnDate = formatShortDate(
      new Date(new Date().setDate(new Date().getDate() + 10)),
    );

    try {
      const token = await getTokenFormClient();

      // fetch borrow api
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/borrows`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...data,
          userName: data.userName || user?.name || "",
          userEmail: data.userEmail || user?.email || "",
          bookId: book._id,
          bookImage: book.image,
          bookTitle: book.title,
          bookAuthor: book.author,
          borrowDate: borrowDate,
          returnDate: returnDate,
        }),
      });

      const result = await res.json();

      // Show error toast if already borrowed or out of stock
      if (result.message) {
        toast.error(result.message);
        return;
      }

      if (res.ok && result.insertedId) {
        toast.success(`${book?.title || "Book"} borrowed successfully!`);

        if (availableCopies > 0) {
          setAvailableCopies(availableCopies - 1);
        }

        const borrowModal = document.getElementById("my_modal_5");
        if (borrowModal) {
          borrowModal.close();
        }
      } else {
        toast.error("Failed to borrow book!");
      }
    } catch (error) {
      toast.error("Something went wrong!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="min-h-screen w-full bg-[#FFF7ED] py-12 transition-colors dark:bg-[#111827]">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-colors dark:border-white/10 dark:bg-slate-900">
        <div className="grid grid-cols-1 items-center gap-6 p-4 sm:gap-8 sm:p-6 md:grid-cols-2 md:gap-10 md:p-8 lg:p-10">
          {/* Book Image */}
          <div className="flex w-full justify-center">
            <div className="w-full max-w-65 overflow-hidden rounded-xl bg-slate-100 shadow-md dark:bg-slate-800 sm:max-w-xs md:max-w-sm">
              {book?.image ? (
                <Image
                  src={book.image}
                  alt={book.title || "Book cover"}
                  width={500}
                  height={650}
                  className="h-75 w-full object-cover sm:h-95 md:h-115 lg:h-125"
                  priority
                />
              ) : (
                <div className="flex h-75 w-full items-center justify-center text-sm text-slate-500 sm:h-95 md:h-115 lg:h-125">
                  No Image Available
                </div>
              )}
            </div>
          </div>

          {/* Book Information */}
          <div className="flex min-w-0 flex-col">
            {/* Category */}
            <span className="mb-3 w-fit rounded-full bg-orange-500/10 px-3.5 py-1 text-[11px] font-semibold text-[#F97316] dark:bg-orange-500/15 sm:mb-4 sm:px-4 sm:py-1.5 sm:text-xs md:text-sm lg:text-base">
              {book.category}
            </span>

            {/* Title */}
            <h1 className="section-heading wrap-break-words leading-tight">
              {book.title}
            </h1>

            {/* Author */}
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300 sm:mt-4 sm:text-lg">
              By{" "}
              <span className="wrap-break-words font-semibold text-slate-800 dark:text-white">
                {book.author}
              </span>
            </p>

            <div className="my-4 h-px bg-slate-200 dark:bg-white/10 sm:my-6" />

            {/* Description */}
            <div className="mt-5 sm:mt-7">
              <h2 className="text-lg font-bold text-slate-800 dark:text-white sm:text-xl">
                About This Book
              </h2>

              <p className="section-text mt-2.5 wrap-break-words leading-6 sm:mt-3 sm:leading-7">
                {book.description}
              </p>
            </div>

            {/* Added By */}
            <div className="mt-5 rounded-xl border border-slate-200/70 bg-slate-50 p-3.5 dark:border-white/10 dark:bg-slate-800/70 sm:mt-7 sm:p-4">
              <div>
                <p className="text-sm text-center sm:text-start font-bold text-[#F97316] sm:text-base">
                  Added to BookNook by
                </p>

                <div className="mt-2 flex flex-col items-center justify-between gap-4 sm:flex-row sm:items-start">
                  {/* User name and email */}
                  <div className="w-full min-w-0 sm:w-auto">
                    <p className="wrap-break-words text-center text-sm font-semibold text-slate-900 dark:text-slate-100 sm:text-start sm:text-base">
                      {book.userName}
                    </p>

                    <p className="mt-1 break-all text-center text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-start sm:text-sm">
                      {book.userEmail}
                    </p>
                  </div>

                  {/* Available Copies */}
                  <div className="w-full shrink-0 text-center sm:w-auto sm:text-right">
                    <p className="text-center text-xs font-semibold text-slate-600 dark:text-slate-300 sm:text-start sm:text-base">
                      Available Copies
                    </p>

                    <p className="mt-1 text-center text-xs font-bold text-[#F97316] sm:text-base">
                      {availableCopies}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Borrow Button with modals activity & Return to All Books button */}
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-3.5">
              <button
                type="button"
                disabled={availableCopies < 1}
                className="custom-btn btn-original w-full px-5 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-50 sm:flex-1 sm:px-6 sm:text-base"
                onClick={() =>
                  document.getElementById("my_modal_5")?.showModal()
                }
              >
                {handleBorrowText()}
              </button>

              <Link
                href="/books"
                className="custom-btn btn-outline-custom w-full px-5 py-3 text-sm sm:w-auto sm:shrink-0 sm:px-6 sm:text-base"
              >
                Return to All Books
              </Link>
            </div>

            <dialog
              id="my_modal_5"
              className="modal modal-middle sm:modal-middle"
            >
              <div className="relative modal-box max-w-72 sm:max-w-lg border border-slate-200 bg-white p-4 sm:p-6 text-slate-800 shadow-xl transition-colors dark:border-white/10 dark:bg-slate-900 dark:text-white">
                {/* Top-Right Cross Button */}
                <form method="dialog">
                  <button
                    type="submit"
                    disabled={isLoading}
                    aria-label="Close modal"
                    className="absolute right-4 top-4 cursor-pointer text-base text-slate-500 transition-colors hover:text-slate-900 disabled:opacity-50 dark:text-slate-400 dark:hover:text-white"
                  >
                    ✕
                  </button>
                </form>

                {/* Book Info Header */}
                <div className="border-b border-slate-200 pb-3 pr-8 dark:border-white/10">
                  <h3 className="text-base sm:text-lg font-bold leading-snug">
                    {book.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                    by {book.author}
                  </p>
                </div>

                <form onSubmit={handleBorrow}>
                  {/* User Name and Email info */}
                  <div className="mt-4 space-y-3">
                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                        Name
                      </label>
                      <input
                        type="text"
                        name="userName"
                        value={user?.name || ""}
                        readOnly
                        className="input input-bordered input-sm sm:input-md w-full bg-slate-100 text-xs sm:text-sm text-slate-700 focus:outline-none dark:border-white/10 dark:bg-slate-800 dark:text-slate-200"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
                        Email
                      </label>
                      <input
                        type="email"
                        name="userEmail"
                        value={user?.email || ""}
                        readOnly
                        className="input input-bordered input-sm sm:input-md w-full bg-slate-100 text-xs sm:text-sm text-slate-700 focus:outline-none dark:border-white/10 dark:bg-slate-800 dark:text-slate-200"
                      />
                    </div>
                  </div>

                  {/* Confirm & Cancel Buttons */}
                  <div className="modal-action mt-5 sm:mt-6 flex flex-wrap sm:flex-nowrap items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        document.getElementById("my_modal_5")?.close()
                      }
                      disabled={isLoading}
                      className="custom-btn font-normal bg-slate-100 text-xs sm:text-[15px] px-3 py-1.5 sm:px-4 sm:py-2 border border-transparent transition-colors hover:bg-slate-200/70 dark:hover:bg-slate-600 dark:bg-gray-600"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="custom-btn btn-original text-xs sm:text-[15px] font-normal px-3 py-1.5 sm:px-4 sm:py-2"
                    >
                      {isLoading ? "Borrowing..." : "Confirm Borrow"}
                    </button>
                  </div>
                </form>
              </div>
            </dialog>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookDetails;
