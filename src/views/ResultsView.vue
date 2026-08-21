<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { AlertTriangle, Award, CheckCircle2, Lightbulb, Printer, RefreshCw, Target } from 'lucide-vue-next'
import ScoreBadge from '@/components/ScoreBadge.vue'
import { recommendations } from '@/data/recommendations'
import { getLevel } from '@/services/diagnosis'
import { useDiagnosisStore } from '@/stores/diagnosis'

const router = useRouter()
const store = useDiagnosisStore()
onMounted(() => { if (!store.isComplete) router.replace('/cuestionario/0') })

const sorted = computed(() => [...store.results].sort((a, b) => b.percentage - a.percentage))
const strengths = computed(() => sorted.value.slice(0, 3))
const opportunities = computed(() => [...sorted.value].reverse().slice(0, 3))
const selectedRecommendations = computed(() => opportunities.value.map((result) => recommendations.find((item) => item.moduleId === result.moduleId)).filter(Boolean))
const generalLevel = computed(() => getLevel(store.generalScore))
const generalText = computed(() => {
  if (store.generalScore < 40) return 'El equipo requiere una intervención prioritaria y seguimiento cercano en varias áreas.'
  if (store.generalScore < 60) return 'El equipo muestra bases de trabajo, aunque necesita fortalecer prácticas esenciales de coordinación.'
  if (store.generalScore < 80) return 'El equipo presenta condiciones favorables y puede avanzar mediante acciones focalizadas.'
  return 'El equipo presenta condiciones sólidas cercanas al alto rendimiento; debe mantenerlas y mejorarlas continuamente.'
})

function restart() {
  if (window.confirm('¿Deseas borrar las respuestas y comenzar un diagnóstico nuevo?')) {
    store.reset(); router.push('/equipo')
  }
}

function printReport() {
  window.print()
}
</script>

<template>
  <main v-if="store.isComplete" class="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
    <div class="no-print mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div><p class="text-sm font-bold uppercase tracking-widest text-indigo-600">Reporte integral</p><h1 class="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Diagnóstico de {{ store.team.teamName }}</h1><p class="mt-2 text-slate-600">{{ store.team.teamType }} · {{ store.team.memberCount }} integrantes · {{ store.team.timeTogether }}</p></div>
      <div class="flex gap-2"><button class="secondary-btn px-4" @click="printReport"><Printer :size="18" /> Imprimir</button><button class="secondary-btn px-4" @click="restart"><RefreshCw :size="18" /> Nuevo</button></div>
    </div>

    <section class="overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700 to-slate-950 p-6 text-white shadow-xl shadow-indigo-200 sm:p-9">
      <div class="grid items-center gap-8 md:grid-cols-[220px_1fr]">
        <div class="mx-auto grid h-44 w-44 place-items-center rounded-full border-[12px] border-white/15 bg-white/10 text-center shadow-inner"><div><span class="text-5xl font-black">{{ store.generalScore }}</span><span class="text-xl">%</span><p class="mt-1 text-xs font-bold uppercase tracking-wider text-indigo-200">Resultado general</p></div></div>
        <div><div class="mb-4"><ScoreBadge :level="generalLevel" /></div><h2 class="text-2xl font-black">Interpretación general</h2><p class="mt-3 max-w-2xl leading-7 text-indigo-100">{{ generalText }}</p><p class="mt-4 text-sm text-indigo-200">El porcentaje es el promedio de los siete indicadores. Debe interpretarse junto con los resultados de cada módulo.</p></div>
      </div>
    </section>

    <section class="mt-8"><div class="mb-4"><h2 class="text-2xl font-black">Resultados por área</h2><p class="mt-1 text-sm text-slate-600">Cada porcentaje se obtiene al comparar los puntos logrados con el máximo posible.</p></div>
      <div class="grid gap-4 md:grid-cols-2">
        <article v-for="result in store.results" :key="result.moduleId" class="card p-5 sm:p-6">
          <div class="flex items-start justify-between gap-4"><div><h3 class="font-bold">{{ result.name }}</h3><ScoreBadge class="mt-2 inline-block" :level="result.level" /></div><span class="text-3xl font-black text-slate-900">{{ result.percentage }}%</span></div>
          <div class="mt-4 h-2 overflow-hidden rounded-full bg-slate-100"><div class="h-full rounded-full" :class="result.percentage < 40 ? 'bg-red-500' : result.percentage < 60 ? 'bg-amber-500' : result.percentage < 80 ? 'bg-sky-500' : 'bg-emerald-500'" :style="{ width: `${result.percentage}%` }" /></div>
          <p class="mt-4 text-sm leading-6 text-slate-600">{{ result.interpretation }}</p>
        </article>
      </div>
    </section>

    <section class="mt-8 grid gap-5 lg:grid-cols-2">
      <article class="card p-6"><div class="flex items-center gap-3"><span class="grid h-10 w-10 place-items-center rounded-xl bg-emerald-100 text-emerald-700"><Award :size="22" /></span><div><p class="text-xs font-bold uppercase tracking-wider text-emerald-700">Aspectos destacados</p><h2 class="text-xl font-black">Fortalezas principales</h2></div></div><ul class="mt-5 space-y-3"><li v-for="item in strengths" :key="item.moduleId" class="flex items-center justify-between rounded-xl bg-emerald-50 px-4 py-3"><span class="flex items-center gap-2 text-sm font-semibold"><CheckCircle2 :size="17" class="text-emerald-600" /> {{ item.name }}</span><strong class="text-emerald-700">{{ item.percentage }}%</strong></li></ul></article>
      <article class="card p-6"><div class="flex items-center gap-3"><span class="grid h-10 w-10 place-items-center rounded-xl bg-amber-100 text-amber-700"><Target :size="22" /></span><div><p class="text-xs font-bold uppercase tracking-wider text-amber-700">Atención prioritaria</p><h2 class="text-xl font-black">Áreas de oportunidad</h2></div></div><ul class="mt-5 space-y-3"><li v-for="item in opportunities" :key="item.moduleId" class="flex items-center justify-between rounded-xl bg-amber-50 px-4 py-3"><span class="flex items-center gap-2 text-sm font-semibold"><AlertTriangle :size="17" class="text-amber-600" /> {{ item.name }}</span><strong class="text-amber-700">{{ item.percentage }}%</strong></li></ul></article>
    </section>

    <section class="mt-8"><div class="mb-4 flex items-center gap-3"><span class="grid h-10 w-10 place-items-center rounded-xl bg-indigo-100 text-indigo-700"><Lightbulb :size="22" /></span><div><p class="text-xs font-bold uppercase tracking-wider text-indigo-700">Plan de orientación</p><h2 class="text-2xl font-black">Recomendaciones prioritarias</h2></div></div>
      <div class="space-y-4"><article v-for="recommendation in selectedRecommendations" :key="recommendation!.moduleId" class="card overflow-hidden"><div class="border-l-4 border-indigo-600 p-5 sm:p-6"><div class="flex flex-col justify-between gap-2 sm:flex-row"><div><p class="text-xs font-bold uppercase tracking-wider text-indigo-600">Área detectada: {{ recommendation!.area }}</p><h3 class="mt-1 text-lg font-black">{{ recommendation!.title }}</h3></div><span v-if="recommendation!.technique" class="h-fit rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700">Técnica: {{ recommendation!.technique }}</span></div><div class="mt-4 grid gap-4 text-sm leading-6 md:grid-cols-2"><div class="rounded-xl bg-slate-50 p-4"><strong class="block text-slate-900">Fundamento</strong><span class="text-slate-600">{{ recommendation!.foundation }}</span></div><div class="rounded-xl bg-indigo-50 p-4"><strong class="block text-indigo-900">Acción sugerida</strong><span class="text-indigo-800">{{ recommendation!.action }}</span></div></div></div></article></div>
    </section>

    <div class="no-print mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl bg-slate-900 p-6 text-white sm:flex-row"><div><h2 class="font-black">El diagnóstico es un punto de partida</h2><p class="mt-1 text-sm text-slate-300">Analiza los resultados con el equipo y da seguimiento a las acciones acordadas.</p></div><button class="primary-btn shrink-0" @click="restart"><RefreshCw :size="18" /> Realizar otro diagnóstico</button></div>
  </main>
</template>
