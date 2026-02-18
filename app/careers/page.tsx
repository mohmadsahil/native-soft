import type { Metadata } from "next"
import Link from "next/link"
import SectionHeading from "@/components/SectionHeading"
import { Button } from "@/components/ui/button"
import { MapPin, Clock, Briefcase, Users, Heart, Zap, ArrowRight } from "lucide-react"
import jobsData from "@/data/jobs.json"

export const metadata: Metadata = {
  title: "Careers",
  description: "Join our talented team at Navite Soft. Explore exciting career opportunities and grow your skills in a dynamic, innovative environment.",
}

const perks = [
  {
    icon: Users,
    title: "Collaborative Culture",
    description: "Work with talented professionals in a supportive, team-oriented environment.",
  },
  {
    icon: Zap,
    title: "Growth Opportunities",
    description: "Continuous learning and career development programs to help you excel.",
  },
  {
    icon: Heart,
    title: "Work-Life Balance",
    description: "Flexible working hours and remote work options for better balance.",
  },
  {
    icon: Briefcase,
    title: "Exciting Projects",
    description: "Work on cutting-edge projects for clients across diverse industries.",
  },
]

export default function CareersPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 dark:from-primary/20 dark:via-secondary/20 dark:to-accent/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              Join Our <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Team</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
              Be part of a dynamic team that's shaping the future of digital innovation. Explore exciting opportunities to grow your career with us.
            </p>
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Our Culture"
            title="Why Work With Us"
            description="We believe in creating an environment where talent thrives and innovation flourishes"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {perks.map((perk, index) => (
              <div
                key={index}
                className="bg-white dark:bg-dark-surface rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:border-primary/50 transition-all duration-300 text-center"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 dark:bg-primary/20 text-primary mb-4">
                  <perk.icon className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">
                  {perk.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {perk.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50 dark:bg-dark-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Benefits"
            title="What We Offer"
            description="Comprehensive benefits package designed to support your wellbeing and growth"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 max-w-5xl mx-auto">
            {[
              "Competitive salary packages",
              "Health insurance coverage",
              "Flexible working hours",
              "Remote work options",
              "Professional development budget",
              "Performance bonuses",
              "Paid time off & holidays",
              "Modern office amenities",
              "Team building activities",
            ].map((benefit, index) => (
              <div
                key={index}
                className="flex items-center space-x-3 bg-white dark:bg-dark-surface rounded-lg p-4 shadow-sm"
              >
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>
                <span className="text-gray-900 dark:text-gray-100 font-medium">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Listings Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Open Positions"
            title="Current Opportunities"
            description="Find your next career move with exciting roles across our organization"
          />

          <div className="space-y-6 mt-12 max-w-4xl mx-auto">
            {jobsData.map((job, index) => (
              <div
                key={index}
                className="bg-white dark:bg-dark-surface rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-200 dark:border-gray-700 hover:border-primary/50 transition-all duration-300 group"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex-grow">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2 group-hover:text-primary transition-colors">
                      {job.title}
                    </h3>
                    
                    <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
                      <div className="flex items-center space-x-2">
                        <Briefcase className="h-4 w-4 text-primary" />
                        <span>{job.department}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4 text-primary" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-primary" />
                        <span>{job.type}</span>
                      </div>
                    </div>

                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                      {job.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {job.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-3 py-1 bg-primary/10 dark:bg-primary/20 text-primary text-sm rounded-full font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex-shrink-0">
                    <Link href="/contact">
                      <Button size="lg" className="group/btn w-full lg:w-auto">
                        Apply Now
                        <ArrowRight className="ml-2 h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* No Position Found */}
          <div className="mt-12 text-center">
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Don't see a position that fits your profile?
            </p>
            <Link href="/contact">
              <Button variant="outline" size="lg">
                Send Us Your Resume
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
