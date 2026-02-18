"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, Sparkles } from "lucide-react"
import { ThemeToggle } from "./ThemeToggle"
import { Button } from "./ui/button"
import { cn } from "@/lib/utils"

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Careers", href: "/careers" },
  { name: "Contact", href: "/contact" },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  return (
    <>
      <nav className={cn(
        "sticky top-0 z-50 w-full border-b transition-all duration-500",
        isScrolled 
          ? "bg-white/80 dark:bg-dark-bg/80 backdrop-blur-2xl border-purple-200 dark:border-purple-900/30 shadow-lg shadow-primary/5" 
          : "bg-white/60 dark:bg-dark-bg/60 backdrop-blur-xl border-gray-200 dark:border-gray-700"
      )}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Premium Logo with Gradient */}
            <Link href="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <div className="text-3xl font-black bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                  Navite Soft
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-accent rounded-lg blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
              </div>
              <div className="hidden sm:block">
                <Sparkles className="h-5 w-5 text-primary animate-pulse" />
              </div>
            </Link>

            {/* Desktop Navigation with Premium Styling */}
            <div className="hidden md:flex items-center space-x-2">
              {navItems.map((item) => (
                <Link key={item.name} href={item.href}>
                  <div className="relative group/nav px-4 py-2">
                    <span
                      className={cn(
                        "text-sm font-semibold transition-colors duration-300 relative z-10",
                        pathname === item.href
                          ? "text-primary"
                          : "text-gray-700 dark:text-gray-300 group-hover/nav:text-primary"
                      )}
                    >
                      {item.name}
                    </span>
                    {pathname === item.href && (
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-lg" />
                    )}
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-primary via-secondary to-accent group-hover/nav:w-full transition-all duration-300" />
                  </div>
                </Link>
              ))}
            </div>

            {/* Desktop CTA & Theme Toggle with Premium Effects */}
            <div className="hidden md:flex items-center space-x-4">
              <ThemeToggle />
              <Link href="/contact">
                <Button size="default" className="relative overflow-hidden group shadow-lg hover:shadow-primary/50">
                  <span className="relative z-10 font-bold">Get Started</span>
                  <Sparkles className="ml-2 h-4 w-4 relative z-10" />
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button with Premium Styling */}
            <div className="flex md:hidden items-center space-x-3">
              <ThemeToggle />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(!isOpen)}
                className="relative"
              >
                {isOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Navigation with Premium Styling - Slide from Left */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 w-72 md:hidden bg-white/95 dark:bg-dark-bg/95 backdrop-blur-2xl shadow-2xl transform transition-transform duration-500 ease-out z-[70] border-r border-purple-200 dark:border-purple-900/30",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Close Button */}
        <div className="absolute top-6 right-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(false)}
            className="rounded-full hover:bg-primary/10"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Menu Content */}
        <div className="h-full overflow-y-auto py-20 px-4">
          <div className="space-y-2">
            {navItems.map((item) => (
              <Link key={item.name} href={item.href} onClick={() => setIsOpen(false)}>
                <div
                  className={cn(
                    "block px-6 py-4 text-base font-semibold rounded-2xl transition-all duration-300 relative overflow-hidden group",
                    pathname === item.href
                      ? "bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 text-primary"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-primary/5 hover:to-secondary/5"
                  )}
                >
                  <span className="relative z-10">{item.name}</span>
                  {pathname === item.href && (
                    <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-primary via-secondary to-accent rounded-r-full" />
                  )}
                </div>
              </Link>
            ))}
          </div>
          <div className="px-2 pt-6">
            <Link href="/contact" onClick={() => setIsOpen(false)}>
              <Button className="w-full font-bold shadow-lg">
                Get Started
                <Sparkles className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}

