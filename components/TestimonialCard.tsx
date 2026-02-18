import React from "react"
import { Star, Quote } from "lucide-react"

interface TestimonialCardProps {
  name: string
  role: string
  company: string
  content: string
  rating: number
  image?: string
}

export default function TestimonialCard({
  name,
  role,
  company,
  content,
  rating,
  image,
}: TestimonialCardProps) {
  return (
    <div className="group relative bg-white/90 dark:bg-dark-surface/90 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-5 sm:p-7 md:p-10 shadow-xl hover:shadow-2xl transition-all duration-500 border border-purple-100 dark:border-purple-900/30 hover:border-primary/50 h-full flex flex-col hover:-translate-y-2 overflow-hidden">
      {/* Premium Quote Icon with Gradient */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 md:top-8 md:right-8 text-primary/10 group-hover:text-primary/20 transition-colors">
        <Quote className="h-10 w-10 sm:h-12 sm:w-12 md:h-16 md:w-16" fill="currentColor" />
      </div>

      {/* Gradient Corner Accent */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-2xl group-hover:w-40 group-hover:h-40 transition-all duration-500" />

      {/* Premium Star Rating with Gradient */}
      <div className="relative flex items-center space-x-0.5 sm:space-x-1 mb-4 sm:mb-5 md:mb-6">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="relative">
            <Star
              className={`h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 transition-all duration-300 ${
                index < rating
                  ? "text-yellow-400 fill-yellow-400 group-hover:scale-110"
                  : "text-gray-300 dark:text-gray-600"
              }`}
            />
            {index < rating && (
              <div className="absolute inset-0 bg-yellow-400/50 blur-sm rounded-full"></div>
            )}
          </div>
        ))}
        <span className="ml-1 sm:ml-2 text-xs sm:text-sm font-bold text-gray-600 dark:text-gray-400">
          {rating}.0
        </span>
      </div>

      {/* Content with Better Typography */}
      <p className="relative text-gray-700 dark:text-gray-300 leading-relaxed mb-4 sm:mb-6 md:mb-8 flex-grow text-sm sm:text-base md:text-lg font-medium">
        &ldquo;{content}&rdquo;
      </p>

      {/* Premium Author Section */}
      <div className="relative flex items-center space-x-3 sm:space-x-4 pt-4 sm:pt-5 md:pt-6 border-t border-gray-200 dark:border-gray-700">
        <div className="flex-shrink-0 relative">
          <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center text-white font-bold text-lg sm:text-xl md:text-2xl shadow-lg group-hover:shadow-2xl group-hover:scale-110 transition-all duration-300">
            {name.charAt(0)}
          </div>
          {/* Small Sparkle Badge */}
          <div className="absolute -bottom-0.5 -right-0.5 sm:-bottom-1 sm:-right-1 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center shadow-md">
            <span className="text-white text-[10px] sm:text-xs">✓</span>
          </div>
        </div>
        <div className="flex-grow">
          <h4 className="font-bold text-gray-900 dark:text-gray-100 text-sm sm:text-base md:text-lg mb-0.5 sm:mb-1">{name}</h4>
          <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">
            {role}
          </p>
          <p className="text-[10px] sm:text-xs font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            @ {company}
          </p>
        </div>
      </div>

      {/* Bottom Shine Effect */}
      <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-gradient-to-tr from-secondary/20 to-accent/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </div>
  )
}

