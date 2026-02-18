import React from "react"
import { cn } from "@/lib/utils"
import { Sparkles } from "lucide-react"

interface SectionHeadingProps {
  title: string
  subtitle?: string
  description?: string
  centered?: boolean
  className?: string
  highlight?: boolean
}

export default function SectionHeading({
  title,
  subtitle,
  description,
  centered = true,
  className,
  highlight = false,
}: SectionHeadingProps) {
  return (
    <div className={cn("space-y-3 sm:space-y-4 md:space-y-5", centered && "text-center", className)}>
      {subtitle && (
        <div className="inline-flex items-center space-x-1 sm:space-x-2">
          {highlight && <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-primary animate-pulse" />}
          <p className="text-xs sm:text-sm font-bold text-primary uppercase tracking-wider bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            {subtitle}
          </p>
          {highlight && <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-secondary animate-pulse" />}
        </div>
      )}
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black text-gray-900 dark:text-gray-100 leading-tight px-4 sm:px-0">
        {title.split(' ').map((word, index) => {
          // Highlight specific keywords with gradient
          const highlightWords = ['Digital', 'Premium', 'Solutions', 'Success', 'Innovation', 'Services', 'Excellence', 'Clients', 'Work', 'Future', 'Team']
          if (highlightWords.some(hw => word.includes(hw))) {
            return (
              <span key={index} className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                {word}{' '}
              </span>
            )
          }
          return <span key={index}>{word} </span>
        })}
      </h2>
      {description && (
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 dark:text-gray-400 max-w-4xl mx-auto leading-relaxed font-medium px-4 sm:px-0">
          {description}
        </p>
      )}
      {/* Decorative Line */}
      {centered && (
        <div className="flex items-center justify-center pt-2 sm:pt-4">
          <div className="h-1 w-16 sm:w-20 bg-gradient-to-r from-primary via-secondary to-accent rounded-full animate-pulse" />
        </div>
      )}
    </div>
  )
}

