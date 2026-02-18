"use client"

import React, { useState, useEffect, useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "./ui/button"

interface CardSliderProps {
  children: React.ReactNode[]
  autoplay?: boolean
  autoplayInterval?: number
  showDots?: boolean
  className?: string
}

export default function CardSlider({
  children,
  autoplay = false,
  autoplayInterval = 5000,
  showDots = true,
  className = "",
}: CardSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [touchStart, setTouchStart] = useState(0)
  const [touchEnd, setTouchEnd] = useState(0)
  const sliderRef = useRef<HTMLDivElement>(null)

  const totalSlides = children.length

  const goToSlide = (index: number) => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex(index)
    setTimeout(() => setIsAnimating(false), 500)
  }

  const nextSlide = () => {
    const next = currentIndex === totalSlides - 1 ? 0 : currentIndex + 1
    goToSlide(next)
  }

  const prevSlide = () => {
    const prev = currentIndex === 0 ? totalSlides - 1 : currentIndex - 1
    goToSlide(prev)
  }

  // Autoplay
  useEffect(() => {
    if (!autoplay) return
    const interval = setInterval(nextSlide, autoplayInterval)
    return () => clearInterval(interval)
  }, [autoplay, currentIndex, autoplayInterval])

  // Touch/Swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 75) {
      nextSlide()
    }
    if (touchStart - touchEnd < -75) {
      prevSlide()
    }
  }

  return (
    <div className={`relative w-full ${className}`}>
      {/* Slider Container */}
      <div
        ref={sliderRef}
        className="relative overflow-hidden rounded-3xl"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {children.map((child, index) => (
            <div key={index} className="w-full flex-shrink-0 px-2">
              {child}
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Arrows - Hidden on Mobile */}
      {totalSlides > 1 && (
        <>
          <Button
            variant="ghost"
            size="icon"
            onClick={prevSlide}
            disabled={isAnimating}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 hidden md:flex bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl hover:bg-white dark:hover:bg-gray-800 shadow-2xl shadow-primary/20 border-2 border-primary/20 hover:border-primary/40 h-12 w-12 rounded-full z-10 disabled:opacity-50"
          >
            <ChevronLeft className="h-6 w-6 text-primary" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={nextSlide}
            disabled={isAnimating}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 hidden md:flex bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl hover:bg-white dark:hover:bg-gray-800 shadow-2xl shadow-primary/20 border-2 border-primary/20 hover:border-primary/40 h-12 w-12 rounded-full z-10 disabled:opacity-50"
          >
            <ChevronRight className="h-6 w-6 text-primary" />
          </Button>
        </>
      )}

      {/* Dots Indicator */}
      {showDots && totalSlides > 1 && (
        <div className="flex justify-center items-center space-x-2 mt-8">
          {children.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              disabled={isAnimating}
              className={`transition-all duration-300 rounded-full disabled:opacity-50 ${
                index === currentIndex
                  ? "w-8 h-3 bg-gradient-to-r from-primary via-secondary to-accent"
                  : "w-3 h-3 bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Mobile Swipe Indicator */}
      <div className="md:hidden flex justify-center items-center mt-4 text-xs text-gray-500 dark:text-gray-400">
        <span className="flex items-center space-x-2 animate-pulse">
          <ChevronLeft className="h-3 w-3" />
          <span>Swipe to navigate</span>
          <ChevronRight className="h-3 w-3" />
        </span>
      </div>
    </div>
  )
}
