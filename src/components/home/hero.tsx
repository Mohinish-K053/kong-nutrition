"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

const banners = [
  {
    src: "/banners/kong-banner.png",
    alt: "Kong Nutrition",
    width: 1605,
    height: 980,
  },
  {
    src: "/banners/kong-banner-1.png",
    alt: "Kong Nutrition performance nutrition",
    width: 1605,
    height: 980,
  },
  {
    src: "/banners/kong-banner-2.png",
    alt: "Kong Nutrition sports nutrition",
    width: 1536,
    height: 1024,
  },
];

const SLIDE_DURATION = 5000;

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = () => {
    setCurrentSlide((current) => (current + 1) % banners.length);
  };

  const previousSlide = () => {
    setCurrentSlide(
      (current) => (current - 1 + banners.length) % banners.length
    );
  };

  useEffect(() => {
    if (isPaused) {
      return;
    }

    const timer = window.setInterval(nextSlide, SLIDE_DURATION);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentBanner = banners[currentSlide];

  return (
    <section
      className="relative w-full overflow-hidden bg-black"
      aria-label="Kong Nutrition promotions"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div
        className="relative w-full transition-[aspect-ratio] duration-500"
        style={{
          aspectRatio: `${currentBanner.width} / ${currentBanner.height}`,
        }}
      >
        {banners.map((banner, index) => (
          <div
            key={banner.src}
            className={`absolute inset-0 transition-opacity duration-700 ${
              index === currentSlide
                ? "z-10 opacity-100"
                : "z-0 opacity-0"
            }`}
            aria-hidden={index !== currentSlide}
          >
            <Image
              src={banner.src}
              alt={banner.alt}
              width={banner.width}
              height={banner.height}
              priority={index === 0}
              sizes="100vw"
              className="h-full w-full"
            />
          </div>
        ))}

        <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between px-4 pb-4 sm:px-6 sm:pb-6 lg:px-10">
          <Link
            href="/shop"
            className="hidden items-center rounded-md border border-white/20 bg-black/60 px-5 py-3 text-sm font-bold tracking-wide text-white backdrop-blur-md transition hover:border-red-500 hover:bg-red-600 sm:inline-flex"
          >
            SHOP NOW
            <ArrowRight size={17} className="ml-2" />
          </Link>

          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={previousSlide}
              aria-label="Previous banner"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition hover:border-red-500 hover:bg-red-600"
            >
              <ArrowLeft size={18} />
            </button>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next banner"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition hover:border-red-500 hover:bg-red-600"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {banners.map((banner, index) => (
            <button
              key={banner.src}
              type="button"
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to banner ${index + 1}`}
              aria-current={index === currentSlide}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide
                  ? "w-8 bg-red-500"
                  : "w-2 bg-white/50 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
