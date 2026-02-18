import React from "react"
import Link from "next/link"
import { LucideIcon, ArrowRight, Sparkles } from "lucide-react"
import { Button } from "./ui/button"
import { cn } from "@/lib/utils"

interface ServiceCardProps {
  icon: LucideIcon
  title: string
  description: string
  features?: string[]
  href?: string
  className?: string
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  features,
  href = "/services",
  className,
}: ServiceCardProps) {
  return (
    <div
      className={cn(
        "group relative bg-white/90 dark:bg-dark-surface/90 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 lg:p-10 shadow-xl hover:shadow-2xl transition-all duration-500 border border-purple-100 dark:border-purple-900/30 hover:border-primary/50 hover:-translate-y-2 sm:hover:-translate-y-3 overflow-hidden",
        className
      )}
    >
      {/* Animated Gradient Background on Hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Top Corner Accent */}
      <div className="absolute -top-12 -right-12 w-32 h-32 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-2xl group-hover:w-40 group-hover:h-40 transition-all duration-500" />

      {/* Icon with Enhanced Gradient */}
      <div className="relative mb-4 sm:mb-6 md:mb-8">
        <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-xl sm:rounded-2xl bg-gradient-to-br from-primary to-secondary text-white shadow-lg group-hover:shadow-2xl group-hover:scale-110 transition-all duration-500 group-hover:rotate-6">
          <Icon className="h-7 w-7 sm:h-8 sm:w-8 md:h-10 md:w-10" />
        </div>
        <div className="absolute -bottom-1 -right-1 sm:-bottom-2 sm:-right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-secondary" />
        </div>
      </div>

      {/* Content */}
      <div className="relative">
        <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2 sm:mb-3 md:mb-4 group-hover:text-primary transition-colors duration-300">
          {title}
        </h3>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 mb-4 sm:mb-5 md:mb-6 leading-relaxed">
          {description}
        </p>

        {/* Premium Features List */}
        {features && features.length > 0 && (
          <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6 md:mb-8">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start text-xs sm:text-sm text-gray-600 dark:text-gray-400 group/item hover:text-primary transition-colors">
                <span className="flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-[10px] sm:text-xs font-bold mr-2 sm:mr-3 mt-0.5 shadow-sm">
                  ✓
                </span>
                <span className="font-medium">{feature}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Premium CTA with Gradient */}
        <Link href={href}>
          <Button variant="ghost" className="group/btn p-0 h-auto font-bold text-sm sm:text-base hover:bg-transparent relative overflow-hidden">
            <span className="relative z-10 flex items-center">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Learn More
              </span>
              <ArrowRight className="ml-1 sm:ml-2 h-4 w-4 sm:h-5 sm:w-5 text-primary group-hover/btn:translate-x-2 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 opacity-0 group-hover/btn:opacity-100 transition-opacity rounded-lg" />
          </Button>
        </Link>
      </div>

      {/* Bottom Corner Shine Effect */}
      <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-gradient-to-tr from-secondary/20 to-accent/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </div>
  )
}

