import { diagnosticModules } from '@/data/modules'
import type { ModuleResult, ResultLevel, Score } from '@/types/diagnosis'

export function getLevel(percentage: number): ResultLevel {
  if (percentage < 40) return 'Área crítica'
  if (percentage < 60) return 'En desarrollo'
  if (percentage < 80) return 'Nivel favorable'
  return 'Fortaleza'
}

export function getInterpretation(name: string, percentage: number): string {
  const level = getLevel(percentage)
  const messages: Record<ResultLevel, string> = {
    'Área crítica': `${name} requiere atención inmediata. Las respuestas muestran condiciones que pueden limitar el funcionamiento del equipo.`,
    'En desarrollo': `${name} presenta avances, pero todavía existen dificultades importantes que necesitan acciones consistentes.`,
    'Nivel favorable': `${name} funciona de manera adecuada. Conviene fortalecer los aspectos con menor puntuación para consolidar el resultado.`,
    Fortaleza: `${name} es una fortaleza del equipo. Se observan prácticas sólidas que deben mantenerse y compartirse.`,
  }
  return messages[level]
}

export function calculateResults(answers: Record<string, Score>): ModuleResult[] {
  return diagnosticModules.map((module) => {
    let obtained = 0
    let maximum = 0
    module.questions.forEach((question) => {
      const answer = answers[question.id] ?? 1
      const adjusted = question.reverse ? 6 - answer : answer
      obtained += adjusted * question.weight
      maximum += 5 * question.weight
    })
    const percentage = Math.round((obtained / maximum) * 100)
    return {
      moduleId: module.id,
      name: module.name,
      shortName: module.shortName,
      percentage,
      level: getLevel(percentage),
      interpretation: getInterpretation(module.name, percentage),
    }
  })
}

export function calculateGeneral(results: ModuleResult[]): number {
  if (!results.length) return 0
  return Math.round(results.reduce((sum, result) => sum + result.percentage, 0) / results.length)
}
