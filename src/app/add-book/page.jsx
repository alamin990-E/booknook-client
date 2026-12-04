"use client";
import React, { useRef, useState } from "react";
import { authClient } from "../../lib/auth-client";
import Image from "next/image";

const AddBookPage = () => {
  const { data: session } = authClient.useSession();
  const [previewImage, setPreviewImage] = useState(null);
  const fileInputRef = useRef(null);
  const user = session?.user;
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    setPreviewImage(file ? URL.createObjectURL(file) : null);
  };

  return (
    <section className="mx-auto my-10 w-full max-w-3xl px-4 sm:my-12">
      {/* Heading & Description */}
      <div className="mb-6 text-center sm:mb-8">
        <h1 className="section-heading">Add Your Book Here</h1>
        <p className="section-text mx-auto mt-2">
          Add your book details and share it with the BookNook community
        </p>
      </div>

      {/* Form Card */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-8 md:p-10 dark:border-white/10 dark:bg-[#0F172A]">
        <form className="space-y-5">
          {/* Book Title & Author Name */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
                Book Title
              </label>
              <input
                type="text"
                name="title"
                placeholder="Enter book title"
                className="input input-bordered rounded-[7px] h-11 w-full border-slate-300 bg-white text-slate-800 placeholder:text-slate-400 focus:border-[#F97316] focus:outline-none dark:border-white/15 dark:bg-[#131C31] dark:text-white"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
                Author Name
              </label>
              <input
                type="text"
                name="author"
                placeholder="Enter author name"
                className="input input-bordered rounded-[7px] h-11 w-full border-slate-300 bg-white text-slate-800 placeholder:text-slate-400 focus:border-[#F97316] focus:outline-none dark:border-white/15 dark:bg-[#131C31] dark:text-white"
              />
            </div>
          </div>

          {/* Category & Total Copies */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
                Category
              </label>
              <select
                name="category"
                defaultValue="Fiction"
                className="input input-bordered rounded-[7px] h-11 w-full border-slate-300 bg-white text-slate-800 placeholder:text-slate-400 focus:border-[#F97316] focus:outline-none dark:border-white/15 dark:bg-[#131C31] dark:text-white"
              >
                <option value="Fiction">Fiction</option>
                <option value="Science">Science</option>
                <option value="History">History</option>
                <option value="Kids">Kids</option>
                <option value="Others">Others</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
                Total Copies
              </label>
              <input
                type="number"
                name="totalCopies"
                defaultValue={1}
                min={1}
                placeholder="1"
                className="input input-bordered rounded-[7px] h-11 w-full border-slate-300 bg-white text-slate-800 placeholder:text-slate-400 focus:border-[#F97316] focus:outline-none dark:border-white/15 dark:bg-[#131C31] dark:text-white"
              />
            </div>
          </div>

          {/* Short Description */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
              Short Description
            </label>
            <textarea
              name="description"
              rows={4}
              placeholder="Write a brief summary of the book..."
              className="input input-bordered rounded-[7px] h-20 w-full border-slate-300 bg-white text-slate-800 placeholder:text-slate-400 focus:border-[#F97316] focus:outline-none dark:border-white/15 dark:bg-[#131C31] dark:text-white"
            ></textarea>
          </div>

          {/* Book Image */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
              Book Cover Image
            </label>

            <div className="relative flex items-center">
              <input
                ref={fileInputRef}
                type="file"
                name="image"
                onChange={handleImageChange}
                accept="image/*"
                className="file-input file-input-bordered rounded-[7px] h-11 w-full pr-10 border-slate-300 bg-white text-slate-700 focus:border-[#F97316] focus:outline-none file:mr-3 file:border-0 file:bg-[#F97316] file:px-4 file:text-white file:font-medium hover:file:bg-[#EA580C] dark:border-slate-800 dark:bg-[#131C31] dark:text-white dark:focus:border-[#F97316]"
              />

              {previewImage && (
                <button
                  type="button"
                  onClick={() => {
                    setPreviewImage(null);
                    if (fileInputRef.current) fileInputRef.current.value = "";
                  }}
                  className="cursor-pointer absolute right-3 text-slate-500 hover:text-[#F97316]"
                >
                  ✕
                </button>
              )}
            </div>

            {previewImage && (
              <div className="mt-4">
                <Image
                  src={previewImage}
                  alt="Book Cover Preview"
                  width={128}
                  height={160}
                  unoptimized
                  className="h-40 w-full rounded-lg border border-slate-200 dark:border-white/15 object-cover"
                />
              </div>
            )}
          </div>

          {/* User Name & User Email  */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
                User Name
              </label>
              <input
                type="text"
                name="userName"
                value={user?.name || ""}
                readOnly
                placeholder="Write a brief summary of the book..."
                className="input input-bordered rounded-[7px] h-11 w-full border-slate-300 bg-white text-slate-800 placeholder:text-slate-400 focus:border-[#F97316] focus:outline-none dark:border-white/15 dark:bg-[#131C31] dark:text-white"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
                User Email
              </label>
              <input
                type="email"
                name="userEmail"
                value={user?.email || ""}
                readOnly
                placeholder="User email"
                className="input input-bordered rounded-[7px] h-11 w-full border-slate-300 bg-white text-slate-800 placeholder:text-slate-400 focus:border-[#F97316] focus:outline-none dark:border-white/15 dark:bg-[#131C31] dark:text-white"
              />
            </div>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="custom-btn btn-original w-full py-3 text-sm"
          >
            Add Book
          </button>
        </form>
      </div>
    </section>
  );
};

export default AddBookPage;
