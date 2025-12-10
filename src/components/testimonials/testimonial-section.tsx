"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { cn } from "@/lib/utils";
import { Testimonial, TestimonialSectionProps } from "@/types/testimonial";
import { TestimonialCard } from "./testimonial-card";

// --- Grid Variant ---
const GridVariant = ({
  testimonials,
  showRatings,
}: {
  testimonials: Testimonial[];
  showRatings?: boolean;
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {testimonials.map((testimonial, index) => (
        <motion.div
          key={testimonial.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="h-full"
        >
          <TestimonialCard testimonial={testimonial} showRating={showRatings} />
        </motion.div>
      ))}
    </div>
  );
};

// --- Carousel Variant ---
const CarouselVariant = ({
  testimonials,
  showRatings,
}: {
  testimonials: Testimonial[];
  showRatings?: boolean;
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(1);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleResize = () => {
      if (window.innerWidth >= 1024) setItemsPerPage(3);
      else if (window.innerWidth >= 768) setItemsPerPage(2);
      else setItemsPerPage(1);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const next = () => {
    setCurrentIndex((prev) => {
      const maxIndex = Math.max(0, testimonials.length - itemsPerPage);
      return prev >= maxIndex ? 0 : prev + 1;
    });
  };

  const prev = () => {
    setCurrentIndex((prev) => {
      const maxIndex = Math.max(0, testimonials.length - itemsPerPage);
      return prev === 0 ? maxIndex : prev - 1;
    });
  };

  // Prevent hydration mismatch by rendering a consistent initial state or null
  if (!mounted) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 opacity-0">
        {testimonials.slice(0, 3).map((t) => (
          <TestimonialCard
            key={t.id}
            testimonial={t}
            showRating={showRatings}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="relative group">
      <div className="overflow-hidden py-4 -mx-4 px-4">
        <motion.div
          className="flex"
          animate={{ x: `-${currentIndex * (100 / itemsPerPage)}%` }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          style={{ width: `${(testimonials.length / itemsPerPage) * 100}%` }}
        >
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="shrink-0 px-3"
              style={{ width: `${100 / testimonials.length}%` }}
            >
              <TestimonialCard
                testimonial={testimonial}
                showRating={showRatings}
                className="h-full"
              />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-center gap-4 mt-6">
        <button
          onClick={prev}
          className="p-2 rounded-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-500"
          aria-label="Previous testimonial"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button
          onClick={next}
          className="p-2 rounded-full bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-500"
          aria-label="Next testimonial"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

import Image from "next/image";

// --- Single Featured Variant ---
const SingleFeaturedVariant = ({
  testimonials,
  showRatings,
}: {
  testimonials: Testimonial[];
  showRatings?: boolean;
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTestimonial = testimonials[activeIndex];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="relative bg-white dark:bg-zinc-900 rounded-3xl p-8 md:p-12 shadow-xl border border-zinc-100 dark:border-zinc-800">
        <Quote className="absolute top-8 left-8 w-12 h-12 text-zinc-100 dark:text-zinc-800 -z-0" />

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTestimonial.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 text-center"
          >
            {showRatings && activeTestimonial.rating && (
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className={cn(
                      "w-5 h-5",
                      i < activeTestimonial.rating!
                        ? "text-yellow-400 fill-current"
                        : "text-zinc-200 dark:text-zinc-700 fill-current"
                    )}
                  >
                    <svg viewBox="0 0 24 24" className="w-full h-full">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  </div>
                ))}
              </div>
            )}

            <blockquote className="text-2xl md:text-3xl font-medium text-zinc-900 dark:text-zinc-100 mb-8 leading-tight">
              &quot;{activeTestimonial.quote}&quot;
            </blockquote>

            <cite className="not-italic block">
              <div className="font-bold text-lg text-zinc-900 dark:text-zinc-100">
                {activeTestimonial.author}
              </div>
              <div className="text-zinc-500 dark:text-zinc-400">
                {activeTestimonial.role}, {activeTestimonial.company}
              </div>
            </cite>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Thumbnails */}
      <div className="flex justify-center gap-4 mt-8 overflow-x-auto py-2">
        {testimonials.map((t, i) => (
          <button
            key={t.id}
            onClick={() => setActiveIndex(i)}
            className={cn(
              "relative w-12 h-12 rounded-full overflow-hidden border-2 transition-all",
              activeIndex === i
                ? "border-zinc-900 dark:border-zinc-100 scale-110"
                : "border-transparent opacity-50 hover:opacity-100"
            )}
            aria-label={`View testimonial from ${t.author}`}
            aria-current={activeIndex === i}
          >
            {t.avatar ? (
              <Image
                src={t.avatar}
                alt={t.author}
                fill
                className="object-cover"
                sizes="48px"
              />
            ) : (
              <div className="w-full h-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center text-xs font-bold">
                {t.author.charAt(0)}
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

// --- Main Component ---
export const TestimonialSection = ({
  testimonials,
  variant = "grid",
  showRatings = false,
  className,
}: TestimonialSectionProps) => {
  return (
    <section
      className={cn("py-12 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto", className)}
    >
      {variant === "grid" && (
        <GridVariant testimonials={testimonials} showRatings={showRatings} />
      )}
      {variant === "carousel" && (
        <CarouselVariant
          testimonials={testimonials}
          showRatings={showRatings}
        />
      )}
      {variant === "single-featured" && (
        <SingleFeaturedVariant
          testimonials={testimonials}
          showRatings={showRatings}
        />
      )}
    </section>
  );
};
