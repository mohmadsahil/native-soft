import React from "react"
import Link from "next/link"
import { Button } from "./ui/button"
import { ArrowRight, Sparkles, Zap, Star, Check } from "lucide-react"

interface CTASectionProps {
  title: string
  description: string
  primaryButtonText?: string
  primaryButtonHref?: string
  secondaryButtonText?: string
  secondaryButtonHref?: string
}

export default function CTASection({
  title,
  description,
  primaryButtonText = "Get Started",
  primaryButtonHref = "/contact",
  secondaryButtonText,
  secondaryButtonHref,
}: CTASectionProps) {
  return (
    <section className="py-12 sm:py-16 md:py-24 relative overflow-hidden">
      {/* Ambient Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 dark:from-purple-950/20 dark:via-blue-950/20 dark:to-pink-950/20" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl md:rounded-[2.5rem] bg-gradient-to-br from-primary via-secondary to-accent p-0.5 sm:p-1 shadow-2xl animate-fade-in">
          {/* Inner Content Container */}
          <div className="relative overflow-hidden rounded-[1.8rem] sm:rounded-[2.3rem] bg-gradient-to-br from-primary via-secondary to-accent bg-[length:200%_200%] animate-gradient p-8 sm:p-10 md:p-14 lg:p-20 xl:p-24">
            {/* Animated Grid Pattern */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
            
            {/* Floating Orbs - Enhanced for Mobile */}
            <div className="absolute -top-12 sm:-top-24 -right-12 sm:-right-24 w-40 sm:w-80 md:w-96 h-40 sm:h-80 md:h-96 bg-white/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute -bottom-12 sm:-bottom-24 -left-12 sm:-left-24 w-40 sm:w-80 md:w-96 h-40 sm:h-80 md:h-96 bg-white/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-56 sm:w-96 md:w-[500px] h-56 sm:h-96 md:h-[500px] bg-white/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />

            {/* Sparkle Decorations - Visible on Mobile */}
            <div className="absolute top-4 right-4 sm:top-10 sm:right-20 animate-bounce" style={{ animationDuration: '3s' }}>
              <Sparkles className="h-4 w-4 sm:h-6 sm:w-6 md:h-8 md:w-8 text-white/50" />
            </div>
            <div className="absolute top-1/4 left-4 sm:left-10 animate-pulse">
              <Star className="h-3 w-3 sm:h-5 sm:w-5 text-white/40" />
            </div>
            <div className="absolute bottom-4 left-4 sm:bottom-10 sm:left-20 animate-bounce" style={{ animationDelay: '1s', animationDuration: '4s' }}>
              <Zap className="h-4 w-4 sm:h-6 sm:w-6 md:h-8 md:w-8 text-white/50" />
            </div>
            <div className="absolute bottom-1/3 right-6 sm:right-16 animate-pulse" style={{ animationDelay: '1.5s' }}>
              <Star className="h-3 w-3 sm:h-4 sm:w-4 text-white/40" />
            </div>

            {/* Content */}
            <div className="relative z-10 text-center max-w-4xl mx-auto">
              {/* Premium Badge - Enhanced Animation */}
              <div className="inline-flex items-center space-x-1.5 sm:space-x-2 px-4 sm:px-4 md:px-6 py-2.5 sm:py-2.5 md:py-3 rounded-full backdrop-blur-xl bg-white/25 border border-white/40 mb-5 sm:mb-6 md:mb-8 shadow-xl animate-bounce-in hover:scale-105 transition-transform active:scale-95">
                <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 text-white animate-pulse" />
                <span className="text-white text-xs sm:text-xs md:text-sm font-bold uppercase tracking-wider">Limited Time Offer</span>
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black text-white mb-4 sm:mb-6 md:mb-8 leading-tight drop-shadow-2xl animate-slide-up px-2">
                {title}
              </h2>
              <p className="text-base sm:text-base md:text-lg lg:text-xl xl:text-2xl text-white/95 mb-8 sm:mb-8 md:mb-12 leading-relaxed font-medium drop-shadow-lg px-2 sm:px-0 animate-fade-in">
                {description}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 sm:gap-4 md:gap-6 px-2 sm:px-0">
                <Link href={primaryButtonHref} className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-white text-white hover:bg-white/95 shadow-2xl hover:shadow-white/50 px-8 sm:px-8 md:px-12 py-6 sm:py-5 md:py-7 text-base sm:text-base md:text-lg font-bold group hover:scale-105 active:scale-95 transition-all rounded-xl"
                  >
                    <span className="flex items-center justify-center">
                      {primaryButtonText}
                      <ArrowRight className="ml-2 sm:ml-3 h-5 w-5 sm:h-5 sm:w-5 md:h-6 md:w-6 group-hover:translate-x-2 transition-transform" />
                    </span>
                  </Button>
                </Link>
                {secondaryButtonText && secondaryButtonHref && (
                  <Link href={secondaryButtonHref} className="w-full sm:w-auto">
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full sm:w-auto border-2 border-white/60 text-white hover:bg-white/20 hover:border-white backdrop-blur-xl px-8 sm:px-8 md:px-12 py-6 sm:py-5 md:py-7 text-base sm:text-base md:text-lg font-bold hover:scale-105 active:scale-95 transition-all rounded-xl"
                    >
                      {secondaryButtonText}
                    </Button>
                  </Link>
                )}
              </div>

              {/* Trust Indicators - Mobile Optimized Cards */}
              <div className="mt-8 sm:mt-8 md:mt-12 grid grid-cols-1 sm:flex sm:flex-row items-center justify-center gap-3 sm:gap-6 md:gap-8 text-white/95 px-2 sm:px-0">
                <div className="flex items-center gap-3 p-3 sm:p-0 rounded-xl sm:rounded-none bg-white/10 sm:bg-transparent backdrop-blur-sm sm:backdrop-blur-none border border-white/20 sm:border-0 hover:bg-white/15 sm:hover:bg-transparent transition-colors">
                  <div className="w-10 h-10 sm:w-8 sm:h-8 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center shadow-lg flex-shrink-0">
                    <Check className="h-5 w-5 sm:h-4 sm:w-4 text-white stroke-[3]" />
                  </div>
                  <span className="text-sm sm:text-sm md:text-base font-bold whitespace-nowrap">Free Consultation</span>
                </div>
                <div className="hidden sm:block w-px h-6 bg-white/30" />
                <div className="flex items-center gap-3 p-3 sm:p-0 rounded-xl sm:rounded-none bg-white/10 sm:bg-transparent backdrop-blur-sm sm:backdrop-blur-none border border-white/20 sm:border-0 hover:bg-white/15 sm:hover:bg-transparent transition-colors">
                  <div className="w-10 h-10 sm:w-8 sm:h-8 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center shadow-lg flex-shrink-0">
                    <Check className="h-5 w-5 sm:h-4 sm:w-4 text-white stroke-[3]" />
                  </div>
                  <span className="text-sm sm:text-sm md:text-base font-bold whitespace-nowrap">24/7 Support</span>
                </div>
                <div className="hidden sm:block w-px h-6 bg-white/30" />
                <div className="flex items-center gap-3 p-3 sm:p-0 rounded-xl sm:rounded-none bg-white/10 sm:bg-transparent backdrop-blur-sm sm:backdrop-blur-none border border-white/20 sm:border-0 hover:bg-white/15 sm:hover:bg-transparent transition-colors">
                  <div className="w-10 h-10 sm:w-8 sm:h-8 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center shadow-lg flex-shrink-0">
                    <Check className="h-5 w-5 sm:h-4 sm:w-4 text-white stroke-[3]" />
                  </div>
                  <span className="text-sm sm:text-sm md:text-base font-bold whitespace-nowrap">Money-back Guarantee</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

