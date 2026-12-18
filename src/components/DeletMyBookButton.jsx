"use client";

import React from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import getTokenFormClient from "@/lib/getTokenFormClient";

const DeleteMyBookButton = ({ book }) => {
  const router = useRouter();
  const modalId = `delete_modal_${book?._id || "book"}`;

  const handleCloseModal = () => {
    document.getElementById(modalId)?.close();
  };

  const handleDeleteBook = async () => {
   const token = await getTokenFormClient();

try {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/books/${book._id}`, {
    method: "DELETE",
    headers: {
      authorization: `Bearer ${token}`,
    },
  });
      const deleteData = await res.json();
      

      if (res.ok) {
        toast.success(`${book.title} deleted successfully!`);
        handleCloseModal();
        router.refresh();
      } else {
        toast.error(deleteData.message || "Failed to delete book!");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong!");
    }
  };

  return (
    <div className="flex flex-1">
      {/* delete button */}
      <button
        type="button"
        onClick={() => document.getElementById(modalId)?.showModal()}
        className="w-full cursor-pointer rounded-[7px] border border-solid border-red-300 bg-transparent py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50/70 dark:border-red-500/30 dark:text-red-400 dark:hover:bg-red-500/10"
      >
        Delete
      </button>

      {/* delete modal */}
      <dialog id={modalId} className="modal modal-middle px-3 sm:px-4">
        <div className="modal-box relative flex min-h-52.5 w-[92%] max-w-85 flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 text-left text-slate-800 shadow-xl sm:min-h-57.5 sm:w-full sm:max-w-105 sm:p-6 dark:border-white/10 dark:bg-[#0F172A] dark:text-white">
          {/* close modal button */}
          <button
            type="button"
            onClick={handleCloseModal}
            aria-label="Close modal"
            className="absolute top-3.5 right-3.5 cursor-pointer bg-transparent p-1 text-sm font-semibold text-slate-400 transition-colors hover:text-slate-700 sm:top-4 sm:right-4 dark:text-slate-400 dark:hover:text-white"
          >
            ✕
          </button>

          {/* book info and text */}
          <div className="pr-6">
            <h3 className="text-sm font-bold text-slate-800 sm:text-lg dark:text-white">
              Delete Book?
            </h3>

            <div className="mt-1.5">
              <p className="text-sm font-bold text-[#F97316] sm:text-base">
                {book?.title || "Book Title"}
              </p>
              <p className="text-[11px] font-medium text-slate-500 sm:text-xs dark:text-slate-400">
                by {book?.author || "Unknown Author"}
              </p>
            </div>

            <p className="mt-2.5 text-xs leading-relaxed text-slate-500 sm:text-sm dark:text-slate-400">
              Are you sure you want to delete this book? This action cannot be
              undone.
            </p>
          </div>

          {/* cancel and confirm buttons */}
          <div className="modal-action mt-4 flex-row items-center justify-end gap-2 sm:mt-6 sm:gap-2.5">
            <form
              method="dialog"
              className="flex items-center gap-2 sm:gap-2.5"
            >
              <button
                type="submit"
                className="cursor-pointer rounded-[7px] border border-solid border-slate-200 bg-transparent px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100 sm:px-4 sm:py-2 sm:text-sm dark:border-white/15 dark:text-slate-300 dark:hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteBook}
                className="cursor-pointer rounded-[7px] border border-solid border-red-300 bg-transparent px-3 py-1.5 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50/70 sm:px-4 sm:py-2 sm:text-sm dark:border-red-500/30 dark:text-red-400 dark:hover:bg-red-500/10"
              >
                Confirm Delete
              </button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default DeleteMyBookButton;
