export type Score = 1 | 2 | 3 | 4 | 5

export interface TeamData {
  teamName: string
  organization: string
  teamType: string
  memberCount: number | null
  timeTogether: string
  respondentRole: string
}

export interface Question {
  id: string
  text: string
  variable: string
  theory: string
  weight: number
  rationale: string
  reverse?: boolean
}

export interface DiagnosticModule {
  id: string
  shortName: string
  name: string
  description: string
  color: string
  questions: Question[]
}

export interface ModuleResult {
  moduleId: string
  name: string
  shortName: string
  percentage: number
  level: ResultLevel
  interpretation: string
}

export type ResultLevel = 'Área crítica' | 'En desarrollo' | 'Nivel favorable' | 'Fortaleza'

export interface Recommendation {
  moduleId: string
  area: string
  title: string
  foundation: string
  action: string
  technique?: string
}
