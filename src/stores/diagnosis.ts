import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { diagnosticModules } from '@/data/modules'
import { calculateGeneral, calculateResults } from '@/services/diagnosis'
import type { Score, TeamData } from '@/types/diagnosis'

const STORAGE_KEY = 'teamcoach-diagnosis-v1'
const emptyTeam: TeamData = {
  teamName: '', organization: '', teamType: '', memberCount: null, timeTogether: '', respondentRole: '',
}

function loadStored(): { team: TeamData; answers: Record<string, Score> } | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export const useDiagnosisStore = defineStore('diagnosis', () => {
  const stored = loadStored()
  const team = ref<TeamData>(stored?.team ?? { ...emptyTeam })
  const answers = ref<Record<string, Score>>(stored?.answers ?? {})

  const totalQuestions = computed(() => diagnosticModules.reduce((sum, module) => sum + module.questions.length, 0))
  const answeredQuestions = computed(() => Object.keys(answers.value).length)
  const progress = computed(() => Math.round((answeredQuestions.value / totalQuestions.value) * 100))
  const isComplete = computed(() => answeredQuestions.value === totalQuestions.value)
  const results = computed(() => (isComplete.value ? calculateResults(answers.value) : []))
  const generalScore = computed(() => calculateGeneral(results.value))

  function setAnswer(questionId: string, value: Score) {
    answers.value[questionId] = value
  }

  function reset() {
    team.value = { ...emptyTeam }
    answers.value = {}
    localStorage.removeItem(STORAGE_KEY)
  }

  watch([team, answers], () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ team: team.value, answers: answers.value }))
  }, { deep: true })

  return { team, answers, totalQuestions, answeredQuestions, progress, isComplete, results, generalScore, setAnswer, reset }
})
