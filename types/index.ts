export interface Service {
  icon: string
  title: string
  description: string
  features: string[]
}

export interface Testimonial {
  name: string
  role: string
  company: string
  content: string
  rating: number
  image?: string
}

export interface Job {
  title: string
  department: string
  location: string
  type: string
  description: string
  skills: string[]
}

export interface TeamMember {
  name: string
  role: string
  bio: string
}
