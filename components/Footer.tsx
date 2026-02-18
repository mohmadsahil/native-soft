import React from "react"
import Link from "next/link"
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Github, Sparkles, ArrowRight } from "lucide-react"

const footerLinks = {
  company: [
    { name: "About Us", href: "/about" },
    { name: "Careers", href: "/careers" },
    { name: "Team", href: "/about#team" },
    { name: "Blog", href: "#" },
  ],
  services: [
    { name: "Web Development", href: "/services" },
    { name: "Mobile Apps", href: "/services" },
    { name: "UI/UX Design", href: "/services" },
    { name: "Digital Marketing", href: "/services" },
  ],
  resources: [
    { name: "Documentation", href: "#" },
    { name: "Case Studies", href: "#" },
    { name: "Support", href: "/contact" },
    { name: "Privacy Policy", href: "#" },
  ],
}

const socialLinks = [
  { name: "Facebook", icon: Facebook, href: "#", gradient: "from-blue-600 to-blue-400" },
  { name: "Twitter", icon: Twitter, href: "#", gradient: "from-blue-400 to-sky-400" },
  { name: "Instagram", icon: Instagram, href: "#", gradient: "from-pink-600 via-purple-600 to-orange-500" },
  { name: "Linkedin", icon: Linkedin, href: "#", gradient: "from-blue-700 to-blue-500" },
  { name: "Github", icon: Github, href: "#", gradient: "from-gray-700 to-gray-500" },
]

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-dark-bg border-t border-gray-200 dark:border-gray-800 overflow-hidden">
      {/* Premium Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-gradient-to-tr from-accent/10 to-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Premium Brand Section */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block group">
              <div className="relative">
                <div className="text-3xl font-black bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent mb-4 group-hover:scale-105 transition-transform duration-300">
                  Navite Soft
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-accent rounded-lg blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
              </div>
            </Link>
            
            <div className="flex items-start space-x-2 mb-4">
              <Sparkles className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed max-w-sm">
                We create <span className="font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">innovative digital solutions</span> that drive business growth. Your success is our mission.
              </p>
            </div>

            {/* Contact Info with Premium Icons */}
            <div className="space-y-3">
              <a href="mailto:info@navitesoft.com" className="flex items-center space-x-3 text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors group">
                <div className="p-2 rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 group-hover:from-primary/20 group-hover:to-secondary/20 transition-colors">
                  <Mail className="h-4 w-4 text-primary" />
                </div>
                <span className="text-sm font-medium">info@navitesoft.com</span>
              </a>
              
              <a href="tel:+15551234567" className="flex items-center space-x-3 text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors group">
                <div className="p-2 rounded-lg bg-gradient-to-br from-secondary/10 to-accent/10 group-hover:from-secondary/20 group-hover:to-accent/20 transition-colors">
                  <Phone className="h-4 w-4 text-secondary" />
                </div>
                <span className="text-sm font-medium">+1 (555) 123-4567</span>
              </a>
              
              <div className="flex items-center space-x-3 text-gray-600 dark:text-gray-400">
                <div className="p-2 rounded-lg bg-gradient-to-br from-accent/10 to-primary/10">
                  <MapPin className="h-4 w-4 text-accent" />
                </div>
                <span className="text-sm font-medium">123 Business Street, Tech City, TC 12345</span>
              </div>
            </div>
          </div>

          {/* Company Links with Premium Hover */}
          <div>
            <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-6 text-lg">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors flex items-center group"
                  >
                    <ArrowRight className="h-3 w-3 mr-2 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links with Premium Hover */}
          <div>
            <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-6 text-lg">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors flex items-center group"
                  >
                    <ArrowRight className="h-3 w-3 mr-2 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links with Premium Hover */}
          <div>
            <h3 className="font-bold text-gray-900 dark:text-gray-100 mb-6 text-lg">Resources</h3>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors flex items-center group"
                  >
                    <ArrowRight className="h-3 w-3 mr-2 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" />
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Premium Bottom Section */}
        <div className="border-t border-gray-200 dark:border-gray-800 mt-16 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
            <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">
              © {new Date().getFullYear()} <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent font-bold">Navite Soft</span>. All rights reserved.
            </p>
            
            {/* Premium Social Links with Gradient Backgrounds */}
            <div className="flex space-x-3">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative"
                    aria-label={social.name}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${social.gradient} rounded-xl blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300`} />
                    <div className="relative p-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 group-hover:border-transparent group-hover:scale-110 transition-all duration-300">
                      <div className={`absolute inset-0 bg-gradient-to-br ${social.gradient} opacity-0 group-hover:opacity-100 rounded-xl transition-opacity duration-300`} />
                      <Icon className="h-5 w-5 text-gray-600 dark:text-gray-400 group-hover:text-white relative z-10 transition-colors duration-300" />
                    </div>
                  </a>
                )
              })}
            </div>
          </div>

          {/* Premium Trust Badges */}
          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-800">
            <div className="flex flex-wrap justify-center items-center gap-6 text-xs text-gray-500 dark:text-gray-500">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 animate-pulse" />
                <span>ISO 9001 Certified</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 animate-pulse" />
                <span>GDPR Compliant</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 animate-pulse" />
                <span>24/7 Support</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-orange-500 to-red-500 animate-pulse" />
                <span>100% Secure</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
