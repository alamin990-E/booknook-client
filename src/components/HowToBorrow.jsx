import { BookOpen, CalendarClock, RotateCcw } from "lucide-react";

const HowToBorrow = () => {
  return (
    <section className="mx-auto my-16 w-full max-w-7xl">
      {/*  Heading & Subtitle */}
      <div className="flex flex-col items-center text-center">
        <h2 className="section-heading">How Borrowing Works</h2>
        <p className="section-text text-center mt-1">
          A simple process to start your reading journey
        </p>
      </div>

      {/* Explore, Read and Return*/}
      <div className="relative mt-10 grid grid-cols-3 items-start gap-2 sm:mt-12 sm:gap-6">
        {/* Explore Books */}
        <div className="relative flex flex-col items-center text-center">
         {/* Connect Line */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-7 left-[calc(50%+1.75rem)] z-0 h-0.5 w-[calc(100%-3.5rem+0.5rem)] bg-orange-300/90 dark:bg-orange-500/35 sm:top-12 sm:left-[calc(50%+3rem)] sm:w-[calc(100%-6rem+1.5rem)]"
          />

          <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-orange-100 text-[#F97316] dark:bg-[#F97316]/15 sm:h-24 sm:w-24">
            <BookOpen className="h-6 w-6 stroke-[2.2] sm:h-10 sm:w-10" />
          </div>

          <div className="mt-3 rounded-full bg-orange-100/90 px-2.5 py-1 dark:bg-[#F97316]/15 sm:mt-5 sm:px-4 sm:py-1.5">
            <h3 className="text-[11px] font-bold tracking-tight text-slate-900 dark:text-white sm:text-sm">
              Explore Books
            </h3>
          </div>

          <p className="mt-2 max-w-57.5 text-[11px] leading-snug text-slate-600 dark:text-slate-400 sm:mt-2.5 sm:text-sm sm:leading-relaxed">
            Find your favorite book from our collection.
          </p>
        </div>

        {/* Borrow Book */}
        <div className="relative flex flex-col items-center text-center">
          {/* Connect Line */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-7 left-[calc(50%+1.75rem)] z-0 h-0.5 w-[calc(100%-3.5rem+0.5rem)] bg-orange-300/90 dark:bg-orange-500/35 sm:top-12 sm:left-[calc(50%+3rem)] sm:w-[calc(100%-6rem+1.5rem)]"
          />

          <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-orange-100 text-[#F97316] dark:bg-[#F97316]/15 sm:h-24 sm:w-24">
            <CalendarClock className="h-6 w-6 stroke-[2.2] sm:h-10 sm:w-10" />
          </div>

          <div className="mt-3 rounded-full bg-orange-100/90 px-2.5 py-1 dark:bg-[#F97316]/15 sm:mt-5 sm:px-4 sm:py-1.5">
            <h3 className="text-[11px] font-bold tracking-tight text-slate-900 dark:text-white sm:text-sm">
              Borrow Book
            </h3>
          </div>

          <p className="mt-2 max-w-57.5 text-[11px] leading-snug text-slate-600 dark:text-slate-400 sm:mt-2.5 sm:text-sm sm:leading-relaxed">
            Choose a book and borrow it for a few days.
          </p>
        </div>

        {/*Read & Return */}
        <div className="relative flex flex-col items-center text-center">
          <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-orange-100 text-[#F97316] dark:bg-[#F97316]/15 sm:h-24 sm:w-24">
            <RotateCcw className="h-6 w-6 stroke-[2.2] sm:h-10 sm:w-10" />
          </div>

          <div className="mt-3 rounded-full bg-orange-100/90 px-2.5 py-1 dark:bg-[#F97316]/15 sm:mt-5 sm:px-4 sm:py-1.5">
            <h3 className="text-[11px] font-bold tracking-tight text-slate-900 dark:text-white sm:text-sm">
              Read &amp; Return
            </h3>
          </div>

          <p className="mt-2 max-w-57.5 text-[11px] leading-snug text-slate-600 dark:text-slate-400 sm:mt-2.5 sm:text-sm sm:leading-relaxed">
            Enjoy reading and return the book on time.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HowToBorrow;