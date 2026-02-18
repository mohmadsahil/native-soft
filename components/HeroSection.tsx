import React from "react"
import Link from "next/link"
import { Button } from "./ui/button"
import { ArrowRight, Sparkles, Zap, Award, TrendingUp, Users, Star, Shield, CheckCircle, Globe } from "lucide-react"

export default function HeroSection() {
  return (
    <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden">
      {/* Premium Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-100 via-white to-blue-50 dark:from-purple-950/40 dark:via-dark-bg dark:to-blue-950/20 animate-gradient" />
      
      {/* Multiple Animated Orbs with Gradient */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-br from-primary/40 to-secondary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-gradient-to-br from-secondary/40 to-accent/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-accent/20 to-primary/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      
      {/* Floating Elements */}
      <div className="absolute top-32 right-1/4 w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl opacity-20 float" />
      <div className="absolute bottom-40 left-1/4 w-16 h-16 bg-gradient-to-br from-secondary to-accent rounded-full opacity-20 float" style={{ animationDelay: '1s' }} />
      
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.02] dark:opacity-[0.05]" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 md:py-20 py-5">
        <div className="max-w-6xl mx-auto text-center space-y-10">
          {/* Premium Badge with Gradient Border */}
          <div className="inline-flex items-center space-x-1 sm:space-x-2 px-3 sm:px-6 py-2 sm:py-3 rounded-full text-xs sm:text-sm font-semibold animate-fade-in relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent rounded-full opacity-20 group-hover:opacity-30 transition-opacity" />
            <div className="absolute inset-0.5 bg-white dark:bg-dark-bg rounded-full" />
            <div className="relative flex items-center space-x-1 sm:space-x-2">
              <Sparkles className="h-3 w-3 sm:h-5 sm:w-5 text-primary" />
              <span className="gradient-text font-bold">Welcome to the Future of Digital Innovation</span>
              <Zap className="h-3 w-3 sm:h-5 sm:w-5 text-secondary" />
            </div>
          </div>

          {/* Main Premium Heading with Enhanced Gradient - Mobile Optimized */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-tight animate-slide-up">
            <span className="block mb-2 sm:mb-4 text-gray-900 dark:text-white">Transforming Ideas Into</span>
            <span className="block bg-gradient-to-r from-primary via-secondary via-accent to-primary bg-clip-text text-transparent animate-gradient bg-[length:200%_auto] drop-shadow-lg">
              Digital Reality
            </span>
          </h1>

          {/* Enhanced Subheading - Mobile Optimized */}
          <p className="text-sm sm:text-lg md:text-xl lg:text-2xl text-gray-700 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed animate-slide-up font-light px-4">
            We craft <span className="font-semibold text-primary">exceptional digital experiences</span> through innovative software development and <span className="font-semibold text-secondary">strategic digital marketing</span> solutions that drive real business growth.
          </p>

          {/* Enhanced CTA Buttons with Premium Effects - Mobile Optimized */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 md:pt-4 pt-0  sm:pt-6 animate-fade-in px-4">
            <Link href="/contact" className="w-full sm:w-auto">
              <Button size="lg" className="group w-full sm:w-auto px-6 sm:px-12 py-4 sm:py-7 text-sm sm:text-lg font-bold shadow-2xl hover:shadow-primary/50">
                Start Your Project
                <ArrowRight className="ml-2 sm:ml-3 h-4 w-4 sm:h-6 sm:w-6 group-hover:translate-x-2 transition-transform" />
              </Button>
            </Link>
            <Link href="/services" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full sm:w-auto px-6 sm:px-12 py-4 sm:py-7 text-sm sm:text-lg font-bold backdrop-blur-xl">
                Explore Services
              </Button>
            </Link>
          </div>

          {/* Premium Stats Section with Gradient Cards - Mobile Optimized */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 pt-8 sm:pt-16 max-w-5xl mx-auto px-4">
            {[
              { icon: Award, value: "500+", label: "Projects Delivered", color: "from-blue-500 to-cyan-500" },
              { icon: Users, value: "200+", label: "Happy Clients", color: "from-purple-500 to-pink-500" },
              { icon: TrendingUp, value: "50+", label: "Team Members", color: "from-orange-500 to-red-500" },
              { icon: Sparkles, value: "15+", label: "Countries Served", color: "from-green-500 to-emerald-500" },
            ].map((stat, index) => (
              <div
                key={index}
                className="group relative p-3 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl bg-white/80 dark:bg-dark-surface/80 backdrop-blur-xl border border-purple-100 dark:border-purple-900/30 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 rounded-2xl sm:rounded-3xl transition-opacity duration-500`} />
                
                <div className="relative">
                  <div className={`inline-flex items-center justify-center w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br ${stat.color} mb-2 sm:mb-4 shadow-lg group-hover:scale-110 transition-transform duration-500`}>
                    <stat.icon className="h-5 w-5 sm:h-7 sm:w-7 md:h-8 md:w-8 text-white" />
                  </div>
                  <div className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black bg-gradient-to-br ${stat.color} bg-clip-text text-transparent mb-1 sm:mb-2`}>
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-gray-600 dark:text-gray-400">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Trust Badges - Simple Auto-Scrolling Slider */}
          <div className="pt-6 sm:pt-12 space-y-3 sm:space-y-5 relative">
            <div className="flex items-center justify-center gap-2">
              <Shield className="h-4 w-4 text-primary" />
              <p className="text-xs sm:text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                Trusted by Leading Brands Worldwide
              </p>
            </div>
            
            {/* Auto-Scrolling Container */}
            <div className="relative overflow-hidden py-3 sm:py-4">
              {/* Gradient Overlays */}
              <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-r from-white dark:from-dark-bg to-transparent z-10 pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-l from-white dark:from-dark-bg to-transparent z-10 pointer-events-none" />
              
              {/* Scrolling Track */}
              <div className="flex animate-scroll-fast">
                {/* First Set of Brands */}
                {[
                  { name: 'Netflix', icon: Star, color: 'from-red-500 to-red-600' },
                  { name: 'Google', icon: Globe, color: 'from-blue-500 to-green-500' },
                  { name: 'Microsoft', icon: Award, color: 'from-blue-600 to-cyan-500' },
                  { name: 'Amazon', icon: Sparkles, color: 'from-orange-500 to-yellow-500' },
                  { name: 'Apple', icon: CheckCircle, color: 'from-gray-700 to-gray-900' },
                  { name: 'Meta', icon: Users, color: 'from-blue-500 to-purple-600' },
                  { name: 'Tesla', icon: Zap, color: 'from-red-500 to-gray-700' },
                  { name: 'Adobe', icon: TrendingUp, color: 'from-red-600 to-pink-600' },
                ].map((brand) => (
                  <div 
                    key={`first-${brand.name}`}
                    className="flex-shrink-0 mx-2 sm:mx-4"
                  >
                    <div className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 rounded-xl bg-white/60 dark:bg-dark-surface/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 hover:border-primary/50 transition-colors min-w-[100px] sm:min-w-[130px]">
                      <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-br ${brand.color} flex items-center justify-center flex-shrink-0`}>
                        <brand.icon className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                      </div>
                      <span className="text-xs sm:text-sm font-bold text-gray-700 dark:text-gray-300">
                        {brand.name}
                      </span>
                    </div>
                  </div>
                ))}
                
                {/* Duplicate Set for Seamless Loop */}
                {[
                  { name: 'Netflix', icon: Star, color: 'from-red-500 to-red-600' },
                  { name: 'Google', icon: Globe, color: 'from-blue-500 to-green-500' },
                  { name: 'Microsoft', icon: Award, color: 'from-blue-600 to-cyan-500' },
                  { name: 'Amazon', icon: Sparkles, color: 'from-orange-500 to-yellow-500' },
                  { name: 'Apple', icon: CheckCircle, color: 'from-gray-700 to-gray-900' },
                  { name: 'Meta', icon: Users, color: 'from-blue-500 to-purple-600' },
                  { name: 'Tesla', icon: Zap, color: 'from-red-500 to-gray-700' },
                  { name: 'Adobe', icon: TrendingUp, color: 'from-red-600 to-pink-600' },
                ].map((brand) => (
                  <div 
                    key={`second-${brand.name}`}
                    className="flex-shrink-0 mx-2 sm:mx-4"
                  >
                    <div className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 rounded-xl bg-white/60 dark:bg-dark-surface/60 backdrop-blur-sm border border-gray-200 dark:border-gray-700 hover:border-primary/50 transition-colors min-w-[100px] sm:min-w-[130px]">
                      <div className={`w-6 h-6 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-br ${brand.color} flex items-center justify-center flex-shrink-0`}>
                        <brand.icon className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                      </div>
                      <span className="text-xs sm:text-sm font-bold text-gray-700 dark:text-gray-300">
                        {brand.name}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Premium Gradient Fade */}
      <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-white dark:from-dark-bg to-transparent pointer-events-none" />
    </section>
  )
}

