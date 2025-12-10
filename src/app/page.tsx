import { TestimonialSection } from "@/components/testimonials/testimonial-section";
import { Testimonial } from "@/types/testimonial";

const testimonials: Testimonial[] = [
  {
    id: "1",
    quote:
      "This completely transformed how our team works. The efficiency gains have been remarkable, and the support team is incredibly responsive.",
    author: "Sarah Chen",
    role: "CEO",
    company: "TechCorp",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=sarah",
  },
  {
    id: "2",
    quote:
      "Best decision we made this year. It's intuitive, powerful, and exactly what we needed to scale our operations.",
    author: "Michael Johnson",
    role: "Head of Product",
    company: "StartupXYZ",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=michael",
  },
  {
    id: "3",
    quote:
      "Finally, a solution that delivers on its promises. The integration was seamless and the results were immediate.",
    author: "Emily Davis",
    role: "Marketing Director",
    company: "GrowthCo",
    rating: 4,
    avatar: "https://i.pravatar.cc/150?u=emily",
  },
  {
    id: "4",
    quote:
      "I was skeptical at first, but the ROI has been undeniable. Highly recommended for any growing business.",
    author: "David Wilson",
    role: "CTO",
    company: "Innovate Inc",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=david",
  },
  {
    id: "5",
    quote:
      "The user interface is beautiful and the UX is top-notch. A joy to use every single day.",
    author: "Lisa Wang",
    role: "Design Lead",
    company: "Creative Studio",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=lisa",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-20 space-y-20">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-12 text-zinc-900 dark:text-zinc-100">
          Testimonial Component Demo
        </h1>

        <section>
          <h2 className="text-2xl font-semibold mb-6 text-zinc-800 dark:text-zinc-200 px-4">
            Grid Variant
          </h2>
          <TestimonialSection
            testimonials={testimonials.slice(0, 3)}
            variant="grid"
            showRatings
          />
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-6 text-zinc-800 dark:text-zinc-200 px-4">
            Carousel Variant
          </h2>
          <TestimonialSection
            testimonials={testimonials}
            variant="carousel"
            showRatings
          />
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-6 text-zinc-800 dark:text-zinc-200 px-4">
            Single Featured Variant
          </h2>
          <TestimonialSection
            testimonials={testimonials}
            variant="single-featured"
            showRatings
          />
        </section>
      </div>
    </main>
  );
}
