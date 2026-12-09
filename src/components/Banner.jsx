"use client";

import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { BookOpen } from "lucide-react";

import Banner1 from "../../public/assets/banner1.jpg";
import Banner2 from "../../public/assets/banner2.jpg";
import Banner3 from "../../public/assets/banner3.jpg";

import "swiper/css";
import "swiper/css/pagination";

const BannerSlider = () => {
  return (
    <section className="mx-auto my-8 w-full max-w-7xl">
      <div className="relative overflow-hidden rounded-[10px] shadow-lg">
        <Swiper
          modules={[Autoplay, Pagination]}
          loop={true}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          style={{
            "--swiper-pagination-color": "#F97316",
            "--swiper-pagination-bullet-inactive-color": "#ffffff",
          }}
          className="h-105 w-full sm:h-120 lg:h-135"
        >
          {/* Slide 1 */}
          <SwiperSlide className="relative h-full w-full">
            {/* Image */}
            <Image
              src={Banner1}
              alt="Every Journey Begins with a Simple Page"
              fill
              priority
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-linear-to-r from-black/85 via-black/60 to-black/30" />

            <div className="relative z-10 flex h-full items-center justify-center px-8 sm:justify-start sm:px-14 lg:px-16">
              <div className="flex max-w-2xl flex-col items-center space-y-5 text-center text-white sm:items-start sm:text-left">
                {/* Badge */}
                <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#F97316]/30 bg-[#F97316]/15 px-3.5 py-1.5 text-xs font-medium text-[#F97316] backdrop-blur-sm sm:text-sm">
                  <BookOpen className="h-4 w-4" />
                  World of Stories
                </span>

                {/* Title */}
                <h1 className="text-[20px] leading-tight font-bold tracking-tight sm:text-[28px] md:text-[35px] lg:text-[46px]">
                  Every Journey Begins with a Simple Page
                </h1>

                {/* Description */}
                <p className="mx-auto mb-4 max-w-xl text-[12px] leading-relaxed text-gray-200 sm:mx-0 sm:text-[15px] lg:text-lg">
                  Explore timeless tales and vivid, unforgettable worlds written
                  by talented authors from every single corner.
                </p>

                {/* Button */}
                <Link
                  href="/books"
                  className="custom-btn btn-original mt-8 px-6 py-3 text-sm sm:text-base"
                >
                  Browse Books
                </Link>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 2 */}
          <SwiperSlide className="relative h-full w-full">
            {/* Image */}
            <Image
              src={Banner2}
              alt="Find Your Calm Corner in a Busy World"
              fill
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-linear-to-r from-black/85 via-black/60 to-black/30" />

            <div className="relative z-10 flex h-full items-center justify-center px-8 sm:justify-start sm:px-14 lg:px-16">
              <div className="flex max-w-2xl flex-col items-center space-y-5 text-center text-white sm:items-start sm:text-left">
                {/* Badge */}
                <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#F97316]/30 bg-[#F97316]/15 px-3.5 py-1.5 text-xs font-medium text-[#F97316] backdrop-blur-sm sm:text-sm">
                  <BookOpen className="h-4 w-4" />
                  Quiet Escape
                </span>

                {/* Title */}
                <h2 className="text-[20px] leading-tight font-bold tracking-tight sm:text-[28px] md:text-[35px] lg:text-[46px]">
                  Find Your Calm Corner in a Busy World
                </h2>

                {/* Description */}
                <p className="mx-auto mb-4 max-w-xl text-[12px] leading-relaxed text-gray-200 sm:mx-0 sm:text-[15px] lg:text-lg">
                  Slow down, grab a warm cup, and lose yourself in chapters that
                  spark quiet calm.
                </p>

                {/* Button */}
                <Link
                  href="/books"
                  className="custom-btn btn-original mt-8 px-6 py-3 text-sm sm:text-base"
                >
                  Browse Books
                </Link>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 3 */}
          <SwiperSlide className="relative h-full w-full">
            {/* Image */}
            <Image
              src={Banner3}
              alt="Books That Stay With You After the Last Line"
              fill
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-linear-to-r from-black/85 via-black/60 to-black/30" />

            <div className="relative z-10 flex h-full items-center justify-center px-8 sm:justify-start sm:px-14 lg:px-16">
              <div className="flex max-w-2xl flex-col items-center space-y-5 text-center text-white sm:items-start sm:text-left">
                {/* Badge */}
                <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#F97316]/30 bg-[#F97316]/15 px-3.5 py-1.5 text-xs font-medium text-[#F97316] backdrop-blur-sm sm:text-sm">
                  <BookOpen className="h-4 w-4" />
                  Curated Reads
                </span>

                {/* Title */}
                <h2 className="text-[20px] leading-tight font-bold tracking-tight sm:text-[28px] md:text-[35px] lg:text-[46px]">
                  Books That Stay With You After the Last Line
                </h2>

                {/* Description */}
                <p className="mx-auto mb-4 max-w-xl text-[12px] leading-relaxed text-gray-200 sm:mx-0 sm:text-[15px] lg:text-lg">
                  From thought-provoking non-fiction to gripping fiction,
                  explore stories that spark ideas and feed your mind.
                </p>

                {/* Button */}
                <Link
                  href="/books"
                  className="custom-btn btn-original mt-8 px-6 py-3 text-sm sm:text-base"
                >
                  Browse Books
                </Link>

                
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </section>
  );
};

export default BannerSlider;
