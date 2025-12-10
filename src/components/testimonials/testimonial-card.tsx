import React from "react";
import { Star, User } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Testimonial } from "@/types/testimonial";

interface TestimonialCardProps {
  testimonial: Testimonial;
  showRating?: boolean;
  className?: string;
}

export const TestimonialCard = ({
  testimonial,
  showRating = false,
  className,
}: TestimonialCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className={cn(
        "h-full p-6 bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-200 dark:border-zinc-800 transition-shadow hover:shadow-md flex flex-col justify-between",
        className
      )}
    >
      <div>
        {showRating && testimonial.rating && (
          <div
            className="flex gap-1 mb-4"
            aria-label={`Rated ${testimonial.rating} out of 5 stars`}
          >
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={cn(
                  "w-4 h-4",
                  i < testimonial.rating!
                    ? "fill-yellow-400 text-yellow-400"
                    : "fill-zinc-200 text-zinc-200 dark:fill-zinc-800 dark:text-zinc-800"
                )}
              />
            ))}
          </div>
        )}

        <blockquote className="text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed mb-6">
          &quot;{testimonial.quote}&quot;
        </blockquote>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative w-10 h-10 rounded-full overflow-hidden bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center shrink-0">
          {testimonial.avatar ? (
            <Image
              src={testimonial.avatar}
              alt={testimonial.author}
              fill
              className="object-cover"
              sizes="40px"
            />
          ) : (
            <User className="w-5 h-5 text-zinc-400" />
          )}
        </div>

        <cite className="not-italic">
          <div className="font-semibold text-zinc-900 dark:text-zinc-100">
            {testimonial.author}
          </div>
          <div className="text-sm text-zinc-500 dark:text-zinc-400">
            {testimonial.role}, {testimonial.company}
          </div>
        </cite>
      </div>
    </motion.div>
  );
};
