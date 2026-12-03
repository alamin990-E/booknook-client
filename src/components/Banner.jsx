"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import Button from "@/components/ui/button";

import Banner1 from "../../public/assets/banner1.jpg";
import Banner2 from "../../public/assets/banner2.jpg";
import Banner3 from "../../public/assets/banner3.jpg";

import "swiper/css";
import Link from "next/link";

// Banner slides data
const slides = [
  {
    id: 1,
    badge: "World of Stories",
    title: "Every Journey Begins with a Simple Page",
    description:
      "Explore timeless tales and vivid, unforgettable worlds written by talented authors from every single corner.",
    image: Banner1,
  },
  {
    id: 2,
    badge: "Quiet Escape",
    title: "Find Your Calm Corner in a Busy World",
    description:
      "Slow down, grab a warm cup, and lose yourself in chapters that spark quiet calm.",
    image: Banner2,
  },
  {
    id: 3,
    badge: "Curated Reads",
    title: "Books That Stay With You After the Last Line",
    description:
      "From thought-provoking non-fiction to gripping fiction, explore stories that spark ideas and feed your mind.",
    image: Banner3,
  },
];

const BannerSlider = () => {
  return (
    <section className="mx-auto my-6 w-full max-w-7xl">
      <div className="relative overflow-hidden rounded-[10px] shadow-lg">
        {/* Swiper Slider */}
        <Swiper
          modules={[Autoplay, Navigation]}
          loop
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          navigation={{
            prevEl: ".banner-prev",
            nextEl: ".banner-next",
          }}
          className="h-105 w-full sm:h-120 lg:h-135"
        >
          {slides.map((slide, index) => {
            const HeadingTag = index === 0 ? "h1" : "h2";

            return (
              <SwiperSlide key={slide.id} className="relative h-full w-full">
                {/* Slider Image */}
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  priority={index === 0}
                  className="object-cover object-center"
                />

                <div className="absolute inset-0 bg-linear-to-r from-black/85 via-black/60 to-black/30" />

                {/* Banner Badge, Title, Description and Button */}
                <div className="relative z-10 flex h-full items-center justify-center px-8 sm:justify-start sm:px-14 lg:px-16">
                  <div className="flex max-w-2xl flex-col items-center space-y-5 text-center text-white sm:items-start sm:text-left">
                    {/* Badge */}
                    <span className="inline-flex items-center gap-2 mb-6 rounded-full border border-[#F97316]/30 bg-[#F97316]/15 px-3.5 py-1.5 text-xs font-medium text-[#F97316] backdrop-blur-sm sm:text-sm">
                      <BookOpen className="h-4 w-4" />
                      {slide.badge}
                    </span>

                    {/* Title */}
                    <HeadingTag className="text-[20px] font-bold leading-tight tracking-tight sm:text-[28px] md:text-[35px] lg:text-[46px]">
                      {slide.title}
                    </HeadingTag>

                    {/* Description */}
                    <p className="mx-auto max-w-xl mb-4 text-[12px] leading-relaxed text-gray-200 sm:mx-0 sm:text-[15px] lg:text-lg">
                      {slide.description}
                    </p>

                    {/* Banner Button */}
                    <Link href="/books">
                      <Button className="px-6 py-3 text-sm mt-8 sm:text-base">
                        Browse Books
                      </Button>
                    </Link>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

        {/* Previous slide button Far Left */}
        <button
          type="button"
          aria-label="Previous slide"
          className="banner-prev absolute left-1 sm:left-2 top-1/2 z-20 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/80 text-gray-700 transition hover:bg-white"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        {/* Next slide button Far Right */}
        <button
          type="button"
          aria-label="Next slide"
          className="banner-next absolute right-1 sm:right-2 top-1/2 z-20 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/80 text-gray-700 transition hover:bg-white"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
};

export default BannerSlider;
