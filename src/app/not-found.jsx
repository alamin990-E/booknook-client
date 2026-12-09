import Link from "next/link";

export const metadata = {
  title: "BookNook | Page Not Found",
};

const NotFound = () => {
  return (
    <section className="mx-auto flex min-h-[70vh] w-full max-w-7xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="w-full max-w-md rounded-2xl border border-slate-200/80 bg-white/95 p-8 shadow-xl dark:border-white/10 dark:bg-[#0F172A]/95">
        <p className="text-sm font-semibold tracking-widest text-[#F97316] uppercase">
          404 Error
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Page Not Found
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          The page or book shelf you are looking for doesn&apos;t exist or may
          have been moved.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="custom-btn btn-original inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-medium"
          >
            Back to Home
          </Link>

          <Link
            href="/books"
            className="custom-btn btn-outline-custom inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-medium"
          >
            Browse Books
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;