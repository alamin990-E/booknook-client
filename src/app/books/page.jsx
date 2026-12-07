import { Suspense } from "react";
import BooksFilterList from "@/components/BooksFilterList";

const BooksContent = async () => {
  const res = await fetch("http://localhost:8000/books", {
    cache: "no-store",
  });
  const books = await res.json();

  return <BooksFilterList books={books} />;
};

const allBooksPage = () => {
  return (
    <section className="mx-auto my-10 w-full max-w-7xl sm:my-12">
      {/* Section Heading */}
      <div className="mb-8 text-center sm:mb-10">
        <h1 className="section-heading">All Books Here</h1>
        <p className="section-text mx-auto mt-2">
          Explore our complete collection of books shared by the BookNook community
        </p>
      </div>

      {/* Filter & Books Grid */}
      <Suspense
        fallback={
          <div className="flex justify-center py-12">
            <span className="loading loading-spinner loading-lg text-[#F97316]"></span>
          </div>
        }
      >
        <BooksContent />
      </Suspense>
    </section>
  );
};

export default allBooksPage;