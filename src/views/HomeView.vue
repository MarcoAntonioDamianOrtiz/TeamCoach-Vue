<script setup lang="ts">
import { ArrowRight, BarChart3, CheckCircle2, ClipboardList, Lightbulb, ShieldCheck, UsersRound } from 'lucide-vue-next'
import { diagnosticModules } from '@/data/modules'
</script>

<template>
  <main>
    <section class="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-indigo-800 text-white">
      <div class="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />
      <div class="absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-violet-400/20 blur-3xl" />
      <div class="relative mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1.15fr_.85fr] lg:px-8">
        <div>
          <div class="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-indigo-100">
            <ShieldCheck :size="15" /> Diagnóstico académico y orientativo
          </div>
          <h1 class="max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-6xl">Comprende a tu equipo.<br><span class="text-cyan-300">Transforma su desempeño.</span></h1>
          <p class="mt-6 max-w-2xl text-base leading-7 text-indigo-100 sm:text-lg">Responde un instrumento fundamentado en Dirección de Equipos de Alto Rendimiento y recibe indicadores, interpretaciones y acciones concretas.</p>
          <div class="mt-8 flex flex-col gap-3 sm:flex-row">
            <RouterLink to="/equipo" class="primary-btn bg-white text-indigo-800 shadow-indigo-950/30 hover:bg-indigo-50">Iniciar diagnóstico <ArrowRight :size="18" /></RouterLink>
            <a href="#como-funciona" class="secondary-btn border-white/30 bg-white/10 text-white hover:bg-white/20">Conocer el proceso</a>
          </div>
          <div class="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-indigo-100">
            <span class="flex items-center gap-2"><CheckCircle2 :size="16" class="text-cyan-300" /> 35 preguntas</span>
            <span class="flex items-center gap-2"><CheckCircle2 :size="16" class="text-cyan-300" /> 7 áreas de análisis</span>
            <span class="flex items-center gap-2"><CheckCircle2 :size="16" class="text-cyan-300" /> 10-15 minutos</span>
          </div>
        </div>
        <div class="card self-center border-white/10 bg-white p-5 text-slate-900 shadow-2xl shadow-slate-950/30 sm:p-7">
          <div class="mb-6 flex items-center justify-between"><div><p class="text-xs font-bold uppercase tracking-widest text-cyan-600">Vista del diagnóstico</p><p class="mt-1 font-bold">Áreas evaluadas</p></div><BarChart3 :size="28" class="text-cyan-500" /></div>
          <div class="space-y-4 text-slate-600">
            <div v-for="(module, index) in diagnosticModules" :key="module.id">
              <div class="mb-1.5 flex justify-between text-xs"><span>{{ module.shortName }}</span><span class="text-slate-400">Módulo {{ index + 1 }}</span></div>
              <div class="h-2 overflow-hidden rounded-full bg-slate-100"><div class="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" :style="{ width: `${90 - index * 5}%` }" /></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="como-funciona" class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center"><p class="text-sm font-bold uppercase tracking-widest text-indigo-600">Proceso</p><h2 class="mt-2 text-3xl font-black tracking-tight">Del cuestionario a un plan de mejora</h2><p class="mt-3 text-slate-600">El resultado no se limita a una puntuación: explica qué significa y qué puede hacer el equipo.</p></div>
      <div class="mt-10 grid gap-5 md:grid-cols-3">
        <article class="card p-6"><ClipboardList class="text-indigo-600" :size="28" /><p class="mt-5 text-xs font-bold text-indigo-600">PASO 1</p><h3 class="mt-1 text-lg font-bold">Responde</h3><p class="mt-2 text-sm leading-6 text-slate-600">Valora situaciones observables mediante una escala de frecuencia del 1 al 5.</p></article>
        <article class="card p-6"><BarChart3 class="text-teal-600" :size="28" /><p class="mt-5 text-xs font-bold text-teal-600">PASO 2</p><h3 class="mt-1 text-lg font-bold">Analiza</h3><p class="mt-2 text-sm leading-6 text-slate-600">El sistema calcula indicadores por módulo e identifica fortalezas y áreas de oportunidad.</p></article>
        <article class="card p-6"><Lightbulb class="text-amber-600" :size="28" /><p class="mt-5 text-xs font-bold text-amber-600">PASO 3</p><h3 class="mt-1 text-lg font-bold">Mejora</h3><p class="mt-2 text-sm leading-6 text-slate-600">Recibe recomendaciones fundamentadas y acciones específicas para orientar una intervención.</p></article>
      </div>
      <div class="mt-10 flex items-start gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-900"><UsersRound class="mt-0.5 shrink-0" :size="22" /><p><strong>Uso responsable:</strong> responde considerando el comportamiento general del equipo durante las últimas semanas. Los resultados son una orientación inicial que debe analizar un líder, coordinador o profesional.</p></div>
    </section>
  </main>
</template>
