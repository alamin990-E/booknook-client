"use client";

import React, { useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import getTokenFormClient from "@/lib/getTokenFormClient";


const EditMyBookButton = ({ book}) => {
  const router = useRouter();
  const modalId = `edit_modal_${book?._id || "book"}`;
  const [previewImage, setPreviewImage] = useState(book?.image || "");

  const { data: session } = authClient.useSession()
  const user = session?.user;

  // preview of image 
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const handleOpenModal = () => {
    setPreviewImage(book?.image || "");
    document.getElementById(modalId)?.showModal();
  };

  const handleCloseModal = () => {
    document.getElementById(modalId)?.close();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // collect form data
      const formDataEntries = new FormData(e.target);
      const data = Object.fromEntries(formDataEntries.entries());

      // convert totalCopies string to number
      data.totalCopies = Number(data.totalCopies);

      // send image to imgbb when new file selected
      let imageUrl = book?.image || "";

      if (data.image instanceof File && data.image.size > 0) {
        const imageData = new FormData();
        imageData.append("image", data.image);

        const imageResponse = await fetch(
          `https://api.imgbb.com/1/upload?key=${process.env.NEXT_PUBLIC_IMGBB_API_KEY}`,
          {
            method: "POST",
            body: imageData,
          },
        );

        const imageResult = await imageResponse.json();

        if (!imageResponse.ok || !imageResult.success) {
          toast.error("Image upload failed!");
          return;
        }

        imageUrl = imageResult.data.url;
      }

      const token = await getTokenFormClient()
      

      // PATCH book id
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/books/${book._id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...data,
          image: imageUrl,
        }),
      });

      const result = await res.json();
  

      if (res.ok) {
        toast.success(`${book.title} updated successfully!`);
        handleCloseModal();
        router.refresh();
      } else {
        toast.error(result.message || "Failed to update book!");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong!");
    }
  };

  return (
    <>
    {/* {/* edit button */}
      <button
        type="button"
        onClick={handleOpenModal}
        className="custom-btn btn-original flex-1 py-2.5 text-sm"
      >
        Edit
      </button>
        {/* Modal */}
      <dialog id={modalId} className="modal modal-middle px-2 sm:px-4">
        <div className="modal-box relative max-h-[90vh] w-[95%] max-w-3xl overflow-y-auto rounded-2xl border border-slate-200/80 bg-white p-4 text-left text-slate-800 shadow-xl sm:p-6 md:p-8 dark:border-white/10 dark:bg-[#0F172A] dark:text-white">
          <button
            type="button"
            onClick={handleCloseModal}
            aria-label="Close modal"
            className="absolute top-3.5 right-3.5 cursor-pointer bg-transparent p-1 text-sm font-semibold text-slate-400 transition-colors hover:text-slate-700 sm:top-4 sm:right-4 dark:text-slate-400 dark:hover:text-white"
          >
            ✕
          </button>

          <section className="mx-auto w-full">
            {/* Heading & Description */}
            <div className="mb-5 pr-6 text-center sm:mb-7">
              <h1 className="section-heading text-lg sm:text-2xl">
                Edit Your Book
              </h1>
              <p className="section-text mx-auto mt-1.5 text-xs sm:text-sm">
                Update your book details and share it with the BookNook
                community
              </p>
            </div>

            {/* Form Card */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-6 md:p-8 dark:border-white/10 dark:bg-[#0F172A]">
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                {/* Book Title & Author Name */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-700 sm:text-sm dark:text-slate-200">
                      Book Title
                    </label>
                    <input
                      type="text"
                      name="title"
                      defaultValue={book?.title || ""}
                      required
                      placeholder="Enter book title"
                      className="input input-bordered h-10 w-full rounded-[7px] border-slate-300 bg-white text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#F97316] focus:outline-none sm:h-11 sm:text-sm dark:border-white/15 dark:bg-[#131C31] dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-700 sm:text-sm dark:text-slate-200">
                      Author Name
                    </label>
                    <input
                      type="text"
                      name="author"
                      defaultValue={book?.author || ""}
                      required
                      placeholder="Enter author name"
                      className="input input-bordered h-10 w-full rounded-[7px] border-slate-300 bg-white text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#F97316] focus:outline-none sm:h-11 sm:text-sm dark:border-white/15 dark:bg-[#131C31] dark:text-white"
                    />
                  </div>
                </div>

                {/* Category & Total Copies */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-700 sm:text-sm dark:text-slate-200">
                      Category
                    </label>
                    <select
                      name="category"
                      defaultValue={book?.category || "Fiction"}
                      required
                      className="input input-bordered h-10 w-full rounded-[7px] border-slate-300 bg-white text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#F97316] focus:outline-none sm:h-11 sm:text-sm dark:border-white/15 dark:bg-[#131C31] dark:text-white"
                    >
                      <option value="Fiction">Fiction</option>
                      <option value="Science">Science</option>
                      <option value="History">History</option>
                      <option value="Kids">Kids</option>
                      <option value="Others">Others</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-700 sm:text-sm dark:text-slate-200">
                      Total Copies
                    </label>
                    <input
                      type="number"
                      name="totalCopies"
                      defaultValue={book?.totalCopies ?? 1}
                      required
                      min={1}
                      placeholder="1"
                      className="input input-bordered h-10 w-full rounded-[7px] border-slate-300 bg-white text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#F97316] focus:outline-none sm:h-11 sm:text-sm dark:border-white/15 dark:bg-[#131C31] dark:text-white"
                    />
                  </div>
                </div>

                {/* Short Description */}
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700 sm:text-sm dark:text-slate-200">
                    Short Description
                  </label>
                  <textarea
                    name="description"
                    defaultValue={book?.description || ""}
                    required
                    rows={4}
                    placeholder="Write a brief summary of the book..."
                    className="input input-bordered h-20 w-full rounded-[7px] border-slate-300 bg-white text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#F97316] focus:outline-none sm:text-sm dark:border-white/15 dark:bg-[#131C31] dark:text-white"
                  ></textarea>
                </div>

                {/* Book Image File & Side Image Box */}
                <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-12 sm:gap-5">
                  <div className="sm:col-span-7">
                    <label className="mb-1.5 block text-xs font-medium text-slate-700 sm:text-sm dark:text-slate-200">
                      Book Cover Image
                    </label>

                    <input
                      type="file"
                      name="image"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="file-input h-10 w-full rounded-[7px] border border-slate-300 bg-white p-0 text-xs text-slate-700 file:mr-3 file:h-full file:cursor-pointer file:border-0 file:bg-[#F97316] file:px-3 file:text-xs file:font-medium file:text-white sm:h-11 sm:text-sm sm:file:mr-4 sm:file:px-4 dark:border-white/15 dark:bg-[#131C31] dark:text-slate-200"
                    />
                  </div>

                  {/* Side Image Box */}
                  <div className="sm:col-span-5">
                    <label className="mb-1.5 block text-xs font-medium text-slate-700 sm:text-sm dark:text-slate-200">
                      Image Preview
                    </label>

                    <div className="flex h-40 w-full items-center justify-center overflow-hidden rounded-lg border border-dashed border-slate-300 bg-slate-50 p-2 sm:h-48 dark:border-white/15 dark:bg-[#131C31]">
                      {previewImage ? (
                        <Image
                          src={previewImage}
                          alt="Book Cover Preview"
                          width={240}
                          height={320}
                          unoptimized
                          loading="eager"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <span className="text-xs text-slate-400 dark:text-slate-500">
                          No image selected
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* User Name & User Email */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-700 sm:text-sm dark:text-slate-200">
                      User Name
                    </label>
                    <input
                      type="text"
                      name="userName"
                      value={user?.name || book?.userName || ""}
                      readOnly
                      placeholder="User name"
                      className="input input-bordered h-10 w-full rounded-[7px] border-slate-300 bg-white text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#F97316] focus:outline-none sm:h-11 sm:text-sm dark:border-white/15 dark:bg-[#131C31] dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-slate-700 sm:text-sm dark:text-slate-200">
                      User Email
                    </label>
                    <input
                      type="email"
                      name="userEmail"
                      value={user?.email || book?.userEmail || ""}
                      readOnly
                      placeholder="User email"
                      className="input input-bordered h-10 w-full rounded-[7px] border-slate-300 bg-white text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#F97316] focus:outline-none sm:h-11 sm:text-sm dark:border-white/15 dark:bg-[#131C31] dark:text-white"
                    />
                  </div>
                </div>

                {/* Save Change & Cancel Buttons */}
                <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-end sm:gap-3">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="w-full cursor-pointer rounded-[7px] border border-solid border-slate-300 bg-transparent px-4 py-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 sm:w-auto sm:px-5 sm:text-sm dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/5"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="custom-btn btn-original w-full px-5 py-2.5 text-xs sm:w-auto sm:text-sm"
                  >
                    Save Change
                  </button>
                </div>
              </form>
            </div>
          </section>
        </div>
      </dialog>
    </>
  );
};

export default EditMyBookButton;