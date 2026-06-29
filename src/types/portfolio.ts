export interface SocialLink {
  label: string
  href: string
  handle: string
}

export interface Profile {
  name: string
  title: string
  summary: string
  shortBio: string
  location: string
  phone: string
  email: string
  avatar: string
  github: string
  linkedin: string
  resumeUrl?: string
  stats: { label: string; value: string }[]
}

export interface ExperienceItem {
  company: string
  role: string
  location: string
  period: string
  start: string
  current?: boolean
  highlights: string[]
  stack: string[]
}

export interface SkillGroup {
  category: string
  skills: string[]
}

export interface Project {
  name: string
  description: string
  tags: string[]
  language?: string
  repo?: string
  demo?: string
  featured?: boolean
}

export interface EducationItem {
  degree: string
  institution: string
  period: string
  detail?: string
}

export interface Certification {
  name: string
  issuer: string
}
