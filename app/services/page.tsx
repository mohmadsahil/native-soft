import type { Metadata } from "next"
import SectionHeading from "@/components/SectionHeading"
import ServiceCard from "@/components/ServiceCard"
import CTASection from "@/components/CTASection"
import { Code, Smartphone, Palette, Search, Share2, Target } from "lucide-react"
import servicesData from "@/data/services.json"

export const metadata: Metadata = {
  title: "Services",
  description: "Explore our comprehensive range of services including web development, mobile apps, UI/UX design, SEO, social media marketing, and branding.",
}

const iconMap: Record<string, any> = {
  Code,
  Smartphone,
  Palette,
  Search,
  Share2,
  Target,
}

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 dark:from-primary/20 dark:via-secondary/20 dark:to-accent/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Our <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Services</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
              Comprehensive digital solutions designed to elevate your business and drive measurable results in today's competitive landscape.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service, index) => {
              const IconComponent = iconMap[service.icon]
              
              return (
                <ServiceCard
                  key={index}
                  icon={IconComponent}
                  title={service.title}
                  description={service.description}
                  features={service.features}
                />
              )
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50 dark:bg-dark-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Our Process"
            title="How We Work"
            description="A proven methodology that ensures success from concept to delivery"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {[
              {
                step: "01",
                title: "Discovery",
                description: "We start by understanding your business goals, challenges, and target audience.",
              },
              {
                step: "02",
                title: "Strategy",
                description: "We develop a comprehensive strategy tailored to your specific needs and objectives.",
              },
              {
                step: "03",
                title: "Execution",
                description: "Our expert team brings your vision to life with precision and attention to detail.",
              },
              {
                step: "04",
                title: "Launch & Support",
                description: "We ensure a smooth launch and provide ongoing support for continued success.",
              },
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-white dark:bg-dark-surface rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:border-primary/50 transition-all duration-300 h-full">
                  <div className="text-5xl font-bold text-primary/20 mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-primary/30" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Technologies"
            title="Tools We Master"
            description="We leverage the latest technologies to build robust, scalable solutions"
          />

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            {[
              "React", "Next.js", "Node.js", "TypeScript", "Python", "Flutter",
              "React Native", "Vue.js", "Angular", "AWS", "Docker", "MongoDB",
              "PostgreSQL", "GraphQL", "Tailwind CSS", "Figma"
            ].map((tech, index) => (
              <div
                key={index}
                className="px-6 py-3 bg-white dark:bg-dark-surface rounded-full shadow-md border border-gray-200 dark:border-gray-700 hover:border-primary hover:shadow-lg transition-all duration-300 text-gray-900 dark:text-gray-100 font-medium"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        title="Ready to Start Your Next Project?"
        description="Let's discuss how our services can help you achieve your business goals and drive growth."
        primaryButtonText="Get in Touch"
        primaryButtonHref="/contact"
        secondaryButtonText="View Our Work"
        secondaryButtonHref="/#testimonials"
      />
    </div>
  )
}
