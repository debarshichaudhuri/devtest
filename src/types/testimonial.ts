export interface Testimonial {
  id: string
  quote: string
  author: string
  role: string
  company: string
  avatar?: string
  rating?: number
}

export interface TestimonialSectionProps {
  testimonials: Testimonial[]
  variant?: 'grid' | 'carousel' | 'single-featured'
  showRatings?: boolean
  className?: string
}
