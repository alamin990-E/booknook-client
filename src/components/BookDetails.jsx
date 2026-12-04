import Image from "next/image";

const BookDetailsPage = () => {
  const book = {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    category: "Fiction",
    image: "https://placehold.co/400x550",
    description: "A classic novel about love, dreams, wealth and society.",
    addedBy: "Alex",
  };

  return (
    <section className="min-h-screen bg-base-200 px-4 py-10">
      <div className="mx-auto max-w-4xl rounded-xl bg-base-100 p-6 shadow-sm md:p-8">
        <div className="grid gap-8 md:grid-cols-2">
          <Image
            src={book.image}
            alt={book.title}
            width={400}
            height={550}
            className="h-80 w-full rounded-lg object-cover"
          />

          <div className="flex flex-col">
            <h1 className="text-2xl font-bold">{book.title}</h1>

            <p className="mt-3 text-base-content/70">Author: {book.author}</p>

            <p className="mt-2 text-base-content/70">
              Category: {book.category}
            </p>

            <p className="mt-5 font-semibold">Description</p>
            <p className="mt-2 text-base-content/70">{book.description}</p>

            <p className="mt-4 text-sm">Added By: {book.addedBy}</p>

            <button className="custom-btn btn-original mt-6 px-6 py-3">
              Borrow This Book
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookDetailsPage;
