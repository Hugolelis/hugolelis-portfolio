interface LocalizedText {
  pt: string
  en: string
}

interface LocalizedList {
  pt: string[]
  en: string[]
}

export interface Project {
  id: number
  title: LocalizedText
  tag: string
  type: 'API' | 'APP' | 'CLI' | 'WEB' | 'LIB' | 'TOOL' | 'STUDY' | 'AI' | 'OTHER'
  description: LocalizedList
  year: string
  link?: string
  deploy?: string
  /** backdrop of the screenshots, a muted tone taken from them */
  color: string
  /** screenshots, first one is the cover */
  images?: string[]
  /** shown instead of a screenshot when the project has none */
  banner?: LocalizedText
  features: LocalizedList
  caseStudy: {
    problem: LocalizedText
    decision: LocalizedText
    facts: string[]
  }
}

export interface Certificate {
  name: Record<Lang, string>
  issuer: string
  year: string
  file: string
}

export type TimelineCategory = 'work' | 'education' | 'competition'

export interface TimelineEntry {
  id: string
  role: LocalizedText
  org: LocalizedText
  period: LocalizedText
  current?: boolean
  description: LocalizedList
  /** what was done, in more depth */
  details?: LocalizedList
  skills?: string[]
  category: TimelineCategory
}

export type Theme = 'dark' | 'light'
export type Lang = 'pt' | 'en'
