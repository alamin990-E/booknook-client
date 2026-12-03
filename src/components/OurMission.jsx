import { BookOpen, Lightbulb, Heart } from "lucide-react";

const OurMission = () => {
  return (
    <section className="mx-auto my-15 w-full max-w-7xl">
      {/* Section Heading & Description */}
      <div className="flex flex-col items-center text-center">
        <h2 className="section-heading ">Our Mission at Book Nook</h2>
        <p className="mt-3 section-text text-center">
          At BookNook, our mission is to make reading simple, enjoyable, and accessible for everyone. We believe every book inspires new ideas, builds knowledge, connects readers, and brings joy to everyday life.
        </p>
      </div>

      {/* Our Mission Cards */}
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3 lg:gap-6">
        {/* Card Explore More */}
        <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-orange-200/80 bg-white/95 px-5 py-7 text-center shadow-xs transition duration-300 hover:-translate-y-1 hover:border-[#F97316]/60 dark:border-white/10 dark:bg-[#191B28]/90 dark:hover:border-[#F97316]/50">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-orange-100/90 text-[#F97316] dark:bg-[#F97316]/15">
            <BookOpen className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
            Explore More
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-500 dark:text-slate-300">
            Expand your knowledge, spark new ideas, and build a reading habit.
          </p>
        </div>

        {/* Card Learn Every Day */}
        <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-orange-200/80 bg-white/95 px-5 py-7 text-center shadow-xs transition duration-300 hover:-translate-y-1 hover:border-[#F97316]/60 dark:border-white/10 dark:bg-[#191B28]/90 dark:hover:border-[#F97316]/50">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-orange-100/90 text-[#F97316] dark:bg-[#F97316]/15">
            <Lightbulb className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
            Learn Every Day
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed  text-slate-500 dark:text-slate-300">
           Grow your knowledge through reading and fresh ideas every day, building habits.
          </p>
        </div>

        {/* Card Share the Joy */}
        <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-orange-200/80 bg-white/95 px-5 py-7 text-center shadow-xs transition duration-300 hover:-translate-y-1 hover:border-[#F97316]/60 dark:border-white/10 dark:bg-[#191B28]/90 dark:hover:border-[#F97316]/50">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-orange-100/90 text-[#F97316] dark:bg-[#F97316]/15">
            <Heart className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
            Share the Joy
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-500 dark:text-slate-300">
            Make reading a natural part of everyday life with every book.
          </p>
        </div>
      </div>
    </section>
  );
};

export default OurMission;