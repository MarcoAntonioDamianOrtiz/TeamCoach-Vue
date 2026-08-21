<script setup lang="ts">
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft, ArrowRight, AlertCircle } from 'lucide-vue-next'
import QuestionCard from '@/components/QuestionCard.vue'
import StepProgress from '@/components/StepProgress.vue'
import { diagnosticModules } from '@/data/modules'
import { useDiagnosisStore } from '@/stores/diagnosis'
import type { Score } from '@/types/diagnosis'

const route = useRoute()
const router = useRouter()
const store = useDiagnosisStore()
const moduleIndex = computed(() => Math.min(Math.max(Number(route.params.moduleIndex ?? 0), 0), diagnosticModules.length - 1))
const currentModule = computed(() => diagnosticModules[moduleIndex.value])
const answeredInModule = computed(() => currentModule.value.questions.filter((question) => store.answers[question.id]).length)
const moduleComplete = computed(() => answeredInModule.value === currentModule.value.questions.length)

watch(() => route.params.moduleIndex, () => window.scrollTo({ top: 0, behavior: 'smooth' }))

function answer(questionId: string, value: Score) { store.setAnswer(questionId, value) }
function next() {
  if (!moduleComplete.value) return
  if (moduleIndex.value < diagnosticModules.length - 1) router.push(`/cuestionario/${moduleIndex.value + 1}`)
  else router.push('/resultados')
}
function previous() {
  if (moduleIndex.value > 0) router.push(`/cuestionario/${moduleIndex.value - 1}`)
  else router.push('/equipo')
}
</script>

<template>
  <main class="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
    <StepProgress :current="store.answeredQuestions" :total="store.totalQuestions" :label="`Progreso general · ${store.progress}%`" />
    <div class="mt-8 rounded-2xl bg-slate-900 p-6 text-white sm:p-8">
      <div class="flex items-start justify-between gap-5"><div><p class="text-xs font-bold uppercase tracking-widest text-indigo-300">Módulo {{ moduleIndex + 1 }} de {{ diagnosticModules.length }}</p><h1 class="mt-2 text-2xl font-black sm:text-3xl">{{ currentModule.name }}</h1><p class="mt-2 max-w-2xl text-sm leading-6 text-slate-300">{{ currentModule.description }}</p></div><span class="hidden rounded-xl bg-white/10 px-3 py-2 text-sm font-bold sm:block">{{ answeredInModule }}/{{ currentModule.questions.length }}</span></div>
    </div>
    <div class="mt-6 space-y-4">
      <QuestionCard v-for="(question, index) in currentModule.questions" :key="question.id" :question="question" :number="index + 1" :model-value="store.answers[question.id]" @update:model-value="answer(question.id, $event)" />
    </div>
    <div v-if="!moduleComplete" class="mt-5 flex items-center gap-2 rounded-xl bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800"><AlertCircle :size="18" /> Responde todas las preguntas para continuar.</div>
    <div class="mt-8 flex flex-col-reverse justify-between gap-3 sm:flex-row"><button class="secondary-btn" @click="previous"><ArrowLeft :size="18" /> Anterior</button><button class="primary-btn" :disabled="!moduleComplete" @click="next">{{ moduleIndex === diagnosticModules.length - 1 ? 'Ver resultados' : 'Siguiente módulo' }} <ArrowRight :size="18" /></button></div>
    <div class="mt-8 flex flex-wrap justify-center gap-2" aria-label="Navegación entre módulos"><RouterLink v-for="(module, index) in diagnosticModules" :key="module.id" :to="`/cuestionario/${index}`" class="grid h-9 w-9 place-items-center rounded-full text-xs font-bold transition" :class="index === moduleIndex ? 'bg-indigo-600 text-white' : module.questions.every(q => store.answers[q.id]) ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-600'">{{ index + 1 }}</RouterLink></div>
  </main>
</template>
