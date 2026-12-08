// import Image from "next/image";
// import React from "react";

// const MobileBorrowCard = ({ borrow }) => {
//   return (
//     <div className="block md:hidden">
//       <div className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-colors dark:border-white/10 dark:bg-slate-900">
//         {/* Image and book details spaced across the row */}
//         <div className="flex items-center justify-between gap-3.5">
//           <div className="h-16 w-12 shrink-0 overflow-hidden rounded bg-slate-100 shadow-sm dark:bg-slate-800">
//             {borrow.bookImage && (
//               <Image
//                 src={borrow.bookImage}
//                 alt={borrow.bookTitle || borrow.bookTitl}
//                 width={80}
//                 height={112}
//                 className="h-full w-full object-cover"
//               />
//             )}
//           </div>

//           <div className="min-w-0 flex-1 text-right">
//             <p className="text-sm font-bold text-slate-800 dark:text-white">
//               {borrow.bookTitle}
//             </p>
//             <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
//               {borrow.bookAuthor}
//             </p>
//           </div>
//         </div>

//         {/* Borrow Date & Return Date */}
//         <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-800/60">
//           <div>
//             <p className="font-semibold text-slate-500 dark:text-slate-400">
//               Borrow Date
//             </p>
//             <p className="mt-0.5 font-medium text-slate-700 dark:text-slate-200">
//               {borrow.borrowDate}
//             </p>
//           </div>
//           <div>
//             <p className="font-semibold text-slate-500 dark:text-slate-400">
//               Return Date
//             </p>
//             <p className="mt-0.5 font-medium text-slate-700 dark:text-slate-200">
//               {borrow.returnDate}
//             </p>
//           </div>
//         </div>

//         {/* Return Button */}
//         <div>
//           <button
//             type="button"
//             className="custom-btn btn-original w-full px-4 py-2 text-xs"
//           >
//             <span>Return Book</span>
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MobileBorrowCard;


"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import toast from "react-hot-toast";

const MobileBorrowCard = ({ borrow }) => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  // Delete borrow record and refresh page data
  const handleReturnBook = async () => {
    setLoading(true);

    const res = await fetch(`http://localhost:8000/borrows/${borrow._id}`, {
      method: "DELETE",
    });
    const data = await res.json();

    setLoading(false);

    if (data.deletedCount > 0) {
      toast.success("Book returned successfully!");
      router.refresh();
    } else {
      toast.error(data.message || "Failed to return book");
    }
  };

  return (
    <div className="block md:hidden">
      <div className="space-y-4 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm transition-colors dark:border-white/10 dark:bg-slate-900">
        {/* Image and book details spaced across the row */}
        <div className="flex items-center justify-between gap-3.5">
          <div className="h-16 w-12 shrink-0 overflow-hidden rounded bg-slate-100 shadow-sm dark:bg-slate-800">
            {borrow.bookImage && (
              <Image
                src={borrow.bookImage}
                alt={borrow.bookTitle || borrow.bookTitl}
                width={80}
                height={112}
                className="h-full w-full object-cover"
              />
            )}
          </div>

          <div className="min-w-0 flex-1 text-right">
            <p className="text-sm font-bold text-slate-800 dark:text-white">
              {borrow.bookTitle}
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {borrow.bookAuthor}
            </p>
          </div>
        </div>

        {/* Borrow Date & Return Date */}
        <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-800/60">
          <div>
            <p className="font-semibold text-slate-500 dark:text-slate-400">
              Borrow Date
            </p>
            <p className="mt-0.5 font-medium text-slate-700 dark:text-slate-200">
              {borrow.borrowDate}
            </p>
          </div>
          <div>
            <p className="font-semibold text-slate-500 dark:text-slate-400">
              Return Date
            </p>
            <p className="mt-0.5 font-medium text-slate-700 dark:text-slate-200">
              {borrow.returnDate}
            </p>
          </div>
        </div>

        {/* Return Button */}
        <div>
          <button
            type="button"
            onClick={handleReturnBook}
            disabled={loading}
            className="custom-btn btn-original w-full px-4 py-2 text-xs disabled:opacity-50"
          >
            <span>{loading ? "Returning..." : "Return Book"}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default MobileBorrowCard;