import type { Metadata } from "next"
import SectionHeading from "@/components/SectionHeading"
import { Users, Target, Eye, Award, TrendingUp, Heart } from "lucide-react"
import teamData from "@/data/team.json"

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Navite Soft - our story, mission, vision, and the talented team behind our success.",
}

const stats = [
  { icon: Users, value: "200+", label: "Happy Clients" },
  { icon: Award, value: "500+", label: "Projects Completed" },
  { icon: TrendingUp, value: "98%", label: "Client Satisfaction" },
  { icon: Heart, value: "15+", label: "Years Experience" },
]

const values = [
  {
    icon: Target,
    title: "Innovation First",
    description: "We embrace cutting-edge technologies and creative solutions to stay ahead of the curve.",
  },
  {
    icon: Users,
    title: "Client-Centric",
    description: "Your success is our success. We prioritize understanding and exceeding client expectations.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We maintain the highest standards in every project, ensuring top-quality deliverables.",
  },
  {
    icon: Heart,
    title: "Integrity",
    description: "We build trust through transparency, honesty, and ethical business practices.",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 dark:from-primary/20 dark:via-secondary/20 dark:to-accent/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              About <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Navite Soft</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
              We are a passionate team of digital innovators dedicated to transforming businesses through cutting-edge technology and strategic digital solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <SectionHeading
              subtitle="Our Story"
              title="Building the Future, One Project at a Time"
              centered={false}
            />
            <div className="mt-8 space-y-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              <p>
                Founded in 2010, Navite Soft emerged from a simple vision: to bridge the gap between innovative technology and business success. What started as a small team of passionate developers has grown into a full-service digital agency with a global presence.
              </p>
              <p>
                Over the years, we've had the privilege of working with startups, SMEs, and Fortune 500 companies across various industries. Our journey has been marked by continuous learning, adaptation, and an unwavering commitment to excellence.
              </p>
              <p>
                Today, we stand proud as a team of 50+ talented professionals who share a common goal: delivering exceptional digital experiences that drive real business results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50 dark:bg-dark-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 dark:bg-primary/20 text-primary mb-4">
                  <stat.icon className="h-8 w-8" />
                </div>
                <div className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 dark:text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Mission */}
            <div className="bg-white dark:bg-dark-surface rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 dark:bg-primary/20 text-primary mb-6">
                <Target className="h-7 w-7" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Our Mission</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                To empower businesses with innovative digital solutions that drive growth, enhance user experiences, and create lasting impact in the digital landscape.
              </p>
            </div>

            {/* Vision */}
            <div className="bg-white dark:bg-dark-surface rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-secondary/10 dark:bg-secondary/20 text-secondary mb-6">
                <Eye className="h-7 w-7" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Our Vision</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                To be the world's most trusted digital partner, recognized for excellence, innovation, and our ability to turn ambitious ideas into digital reality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50 dark:bg-dark-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Our Values"
            title="What Drives Us"
            description="The principles that guide every decision we make"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white dark:bg-dark-surface rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:border-primary/50 transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 dark:bg-primary/20 text-primary mb-4">
                  <value.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            subtitle="Our Team"
            title="Meet the People Behind Our Success"
            description="Talented professionals committed to your success"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {teamData.map((member, index) => (
              <div
                key={index}
                className="group bg-white dark:bg-dark-surface rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 text-center border border-gray-200 dark:border-gray-700 hover:border-primary/50"
              >
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-3xl font-bold">
                  {member.name.charAt(0)}
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-1">
                  {member.name}
                </h3>
                <p className="text-sm text-primary mb-2">{member.role}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
