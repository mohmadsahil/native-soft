import HeroSection from "@/components/HeroSection";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCard from "@/components/TestimonialCard";
import CTASection from "@/components/CTASection";
import CardSlider from "@/components/CardSlider";
import {
  Code,
  Smartphone,
  Palette,
  Search,
  Share2,
  Target,
  Check,
  Zap,
  Users,
  Award,
  TrendingUp,
  Shield,
  Rocket,
  Heart,
  Star,
  Sparkles,
} from "lucide-react";
import servicesData from "@/data/services.json";
import testimonialsData from "@/data/testimonials.json";

const whyChooseUs = [
  {
    icon: Zap,
    title: "Lightning Fast Delivery",
    description:
      "We deliver high-quality projects on time with agile methodologies and efficient workflows.",
    gradient: "from-yellow-400 to-orange-500",
  },
  {
    icon: Users,
    title: "Expert Team",
    description:
      "Our team of certified experts brings 15+ years of combined experience to your project.",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Target,
    title: "Results Driven",
    description:
      "We focus on delivering measurable ROI and business outcomes that matter.",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: Check,
    title: "Quality Assured",
    description:
      "Rigorous testing and QA processes ensure flawless performance and reliability.",
    gradient: "from-purple-500 to-pink-500",
  },
];

const processSteps = [
  {
    icon: Users,
    title: "Discovery & Planning",
    description:
      "We start by understanding your vision, goals, and requirements in depth.",
    gradient: "from-blue-500 to-indigo-500",
  },
  {
    icon: Palette,
    title: "Design & Prototype",
    description:
      "Creating stunning UI/UX designs that resonate with your target audience.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Code,
    title: "Development & Testing",
    description:
      "Building robust solutions with clean code and comprehensive testing.",
    gradient: "from-green-500 to-teal-500",
  },
  {
    icon: Rocket,
    title: "Launch & Scale",
    description:
      "Seamless deployment with ongoing support for continuous growth.",
    gradient: "from-orange-500 to-red-500",
  },
];

const achievements = [
  {
    icon: Award,
    value: "15+",
    label: "Industry Awards",
    gradient: "from-yellow-400 to-orange-500",
  },
  {
    icon: TrendingUp,
    value: "98%",
    label: "Client Satisfaction",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: Shield,
    value: "100%",
    label: "Data Security",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Heart,
    value: "24/7",
    label: "Support Available",
    gradient: "from-pink-500 to-rose-500",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Services Preview Section */}
      <section className="py-12 sm:py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-purple-50/30 to-white dark:from-dark-bg dark:via-purple-950/10 dark:to-dark-bg" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading
            subtitle="Our Services"
            title="Premium Digital Solutions"
            description="Comprehensive services tailored to transform your business and drive exponential growth"
            highlight={true}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mt-8 sm:mt-12 md:mt-16">
            {servicesData.slice(0, 6).map((service, index) => {
              const iconMap: Record<string, any> = {
                Code,
                Smartphone,
                Palette,
                Search,
                Share2,
                Target,
              };
              const IconComponent = iconMap[service.icon];

              return (
                <div
                  key={index}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <ServiceCard
                    icon={IconComponent}
                    title={service.title}
                    description={service.description}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-12 sm:py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-purple-950/20 dark:via-dark-bg dark:to-blue-950/20" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading
            subtitle="Why Choose Us"
            title="Your Success is Our Priority"
            description="We combine expertise, innovation, and dedication to deliver exceptional results that exceed expectations"
            highlight={true}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mt-8 sm:mt-12 md:mt-16">
            {whyChooseUs.map((item, index) => (
              <div
                key={index}
                className="group relative bg-white/90 dark:bg-dark-surface/90 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-purple-100 dark:border-purple-900/30 hover:border-primary/50 hover:-translate-y-3 text-center overflow-hidden animate-fade-in"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Gradient Background on Hover */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                />

                <div className="relative">
                  <div
                    className={`inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-xl sm:rounded-2xl bg-gradient-to-br ${item.gradient} shadow-lg mb-3 sm:mb-4 md:mb-6 group-hover:scale-110 transition-all duration-500 group-hover:rotate-6`}
                  >
                    <item.icon className="h-7 w-7 sm:h-8 sm:w-8 md:h-10 md:w-10 text-white" />
                  </div>
                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 dark:text-gray-100 mb-2 sm:mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-12 sm:py-16 md:py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading
            subtitle="Our Process"
            title="How We Work"
            description="A proven methodology that ensures success from concept to delivery and beyond"
            highlight={true}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mt-8 sm:mt-12 md:mt-16">
            {processSteps.map((step, index) => (
              <div
                key={index}
                className="group relative animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative bg-white/90 dark:bg-dark-surface/90 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-purple-100 dark:border-purple-900/30 hover:border-primary/50 hover:-translate-y-3 h-full overflow-hidden">
                  {/* Step Number Badge */}
                  <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-primary to-secondary rounded-xl sm:rounded-2xl shadow-lg flex items-center justify-center text-white font-black text-lg sm:text-2xl transform rotate-12 group-hover:rotate-0 transition-transform duration-500">
                    {index + 1}
                  </div>

                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl sm:rounded-2xl bg-gradient-to-br ${step.gradient} shadow-lg mb-3 sm:mb-4 md:mb-6 group-hover:scale-110 transition-all duration-500`}
                  >
                    <step.icon className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-white" />
                  </div>

                  <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 dark:text-gray-100 mb-2 sm:mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Connecting Arrow */}
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 z-20 transform -translate-y-1/2">
                    <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-white text-xl">→</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-12 sm:py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-blue-950/20 dark:via-purple-950/20 dark:to-pink-950/20" />

        {/* Decorative floating icons */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <Star className="absolute top-10 left-10 h-8 w-8 text-yellow-400/20 dark:text-yellow-400/10 animate-pulse" />
          <Sparkles
            className="absolute top-20 right-20 h-10 w-10 text-purple-400/20 dark:text-purple-400/10 animate-bounce"
            style={{ animationDuration: "3s" }}
          />
          <Award
            className="absolute bottom-20 left-20 h-12 w-12 text-blue-400/20 dark:text-blue-400/10 animate-pulse"
            style={{ animationDelay: "1s" }}
          />
          <TrendingUp
            className="absolute bottom-10 right-10 h-8 w-8 text-green-400/20 dark:text-green-400/10 animate-bounce"
            style={{ animationDuration: "4s" }}
          />
          <Shield
            className="absolute top-1/2 left-5 h-6 w-6 text-cyan-400/20 dark:text-cyan-400/10 animate-pulse"
            style={{ animationDelay: "0.5s" }}
          />
          <Heart
            className="absolute top-1/3 right-10 h-6 w-6 text-pink-400/20 dark:text-pink-400/10 animate-pulse"
            style={{ animationDelay: "1.5s" }}
          />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="group text-center animate-fade-in relative"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="absolute -top-2 -left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <Sparkles
                    className={`h-4 w-4 bg-gradient-to-br ${achievement.gradient} bg-clip-text text-transparent animate-pulse`}
                  />
                </div>
                <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <Star
                    className={`h-4 w-4 bg-gradient-to-br ${achievement.gradient} bg-clip-text text-transparent animate-pulse`}
                    style={{ animationDelay: "0.3s" }}
                  />
                </div>

                <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-xl sm:rounded-2xl bg-gradient-to-br from-white to-gray-100 dark:from-dark-surface dark:to-gray-900 shadow-xl mb-2 sm:mb-3 md:mb-4 group-hover:scale-110 transition-all duration-500 border border-purple-100 dark:border-purple-900/30 relative">
                  <achievement.icon
                    className={`h-7 w-7 sm:h-8 sm:w-8 md:h-10 md:w-10 bg-gradient-to-br ${achievement.gradient} bg-clip-text`}
                  />
                  <div
                    className={`absolute -bottom-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-br ${achievement.gradient} flex items-center justify-center group-hover:rotate-180 transition-transform duration-500`}
                  >
                    <Zap className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                  </div>
                </div>
                <div
                  className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black bg-gradient-to-br ${achievement.gradient} bg-clip-text text-transparent mb-1 sm:mb-2`}
                >
                  {achievement.value}
                </div>
                <div className="text-xs sm:text-sm font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                  {achievement.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 md:py-24 relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading
            subtitle="Testimonials"
            title="What Our Clients Say"
            description="Don't just take our word for it - hear from our satisfied clients who've experienced exceptional results"
            highlight={true}
          />

          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-8 sm:mt-12 md:mt-16">
            {testimonialsData.map((testimonial, index) => (
              <div
                key={index}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <TestimonialCard
                  name={testimonial.name}
                  role={testimonial.role}
                  company={testimonial.company}
                  content={testimonial.content}
                  rating={testimonial.rating}
                />
              </div>
            ))}
          </div>

          {/* Mobile: Slider View */}
          <div className="md:hidden mt-8 sm:mt-12">
            <CardSlider autoplay={true} autoplayInterval={4000} showDots={true}>
              {testimonialsData.map((testimonial, index) => (
                <TestimonialCard
                  key={index}
                  name={testimonial.name}
                  role={testimonial.role}
                  company={testimonial.company}
                  content={testimonial.content}
                  rating={testimonial.rating}
                />
              ))}
            </CardSlider>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        title="Ready to Transform Your Digital Presence?"
        description="Let's work together to bring your vision to life with cutting-edge technology and innovative strategies that deliver real results."
        primaryButtonText="Start Your Project Today"
        primaryButtonHref="/contact"
        secondaryButtonText="View Our Portfolio"
        secondaryButtonHref="/services"
      />
    </div>
  );
}
