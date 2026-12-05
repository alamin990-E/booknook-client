"use client";
import React, { useState } from "react";
import { authClient } from "../../lib/auth-client";
import Image from "next/image";
import toast from "react-hot-toast";

const initialFormData = {
  title: "",
  author: "",
  category: "Fiction",
  totalCopies: 1,
  description: "",
  image: "",
  userName: "",
  userEmail: "",
};

const AddBookPage = () => {
  const { data: session } = authClient.useSession();
  const user = session?.user;

  const [formData, setFormData] = useState(initialFormData);
  const [previewImage, setPreviewImage] = useState("");

  const update = (field, value) => {
    setFormData((current) => {
      const updatedData = { ...current, [field]: value };

      return updatedData;
    });
  };

  const handleImageChange = (e) => {
    const url = e.target.value;
    update("image", url);
    setPreviewImage(url);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      totalCopies: Number(formData.totalCopies) || 1,
      userName: user?.name || "",
      userEmail: user?.email || "",
      addedAt: new Date().toISOString(),
    };

    try {
      const res = await fetch(`http://localhost:8000/books`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      console.log(result);

      if (res.ok && result.insertedId) {
        toast.success("Book added successfully!");
        setFormData(initialFormData);
        setPreviewImage("");
      } else {
        toast.error("Failed to add book!");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong!");
    }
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
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Book Title & Author Name */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
                Book Title
              </label>
              <input
                type="text"
                name="title"
                required
                value={formData.title}
                onChange={(e) => update("title", e.target.value)}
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
                required
                value={formData.author}
                onChange={(e) => update("author", e.target.value)}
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
                value={formData.category}
                required
                onChange={(e) => update("category", e.target.value)}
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
                value={formData.totalCopies}
                required
                onChange={(e) => update("totalCopies", e.target.value)}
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
              value={formData.description}
              required
              onChange={(e) => update("description", e.target.value)}
              rows={4}
              placeholder="Write a brief summary of the book..."
              className="input input-bordered rounded-[7px] h-20 w-full border-slate-300 bg-white text-slate-800 placeholder:text-slate-400 focus:border-[#F97316] focus:outline-none dark:border-white/15 dark:bg-[#131C31] dark:text-white"
            ></textarea>
          </div>

          {/* Book Image URL & Side Image Box */}
          <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-12 sm:gap-5">
            <div className="sm:col-span-7">
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
                Book Cover Image URL
              </label>

              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleImageChange}
                placeholder="Enter book cover image URL"
                className="input input-bordered rounded-[7px] h-11 w-full border-slate-300 bg-white text-slate-800 placeholder:text-slate-400 focus:border-[#F97316] focus:outline-none dark:border-white/15 dark:bg-[#131C31] dark:text-white"
              />
            </div>

            {/* Side Image Box */}
            <div className="sm:col-span-5">
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
                Image Preview
              </label>

              <div className="flex h-48 w-full items-center justify-center overflow-hidden rounded-lg border border-dashed border-slate-300 bg-slate-50 p-2 dark:border-white/15 dark:bg-[#131C31]">
                {previewImage ? (
                  <Image
                    src={previewImage}
                    alt="Book Cover Preview"
                    width={240}
                    height={320}
                    unoptimized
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
              <label className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">
                User Name
              </label>
              <input
                type="text"
                name="userName"
                value={user?.name || ""}
                readOnly
                placeholder="User name"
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