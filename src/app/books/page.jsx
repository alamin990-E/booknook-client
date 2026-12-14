import BooksFilterList from "@/components/BooksFilterList";

export const metadata = {
  title: "BookNook | All Books",
  
};

const getBooks = async () => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/books`, {
      cache: "no-store",
    });

    return await res.json();
  } catch (error) {
    console.error("Error fetching books:", error);
    throw error;
  }
};

const AllBooksPage = async () => {

 const books = await getBooks();


  return (
    <section className="mx-auto my-10 w-full max-w-7xl sm:my-12">
      {/* Section Heading */}
      <div className="mb-8 text-center sm:mb-10">
        <h1 className="section-heading">All Books Here</h1>
        <p className="section-text mx-auto mt-2">
          Explore our complete collection of books shared by the BookNook
          community
        </p>
      </div>

      {/* Filter & Books Grid */}
      <BooksFilterList books={books} />
    </section>
  );
};

export default AllBooksPage;
