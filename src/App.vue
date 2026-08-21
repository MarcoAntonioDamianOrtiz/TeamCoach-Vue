<script setup lang="ts">
import { BrainCircuit } from 'lucide-vue-next'
</script>

<template>
  <div class="min-h-screen bg-slate-50 text-slate-900">
    <header class="border-b border-slate-200 bg-white/90 backdrop-blur">
      <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <RouterLink to="/" class="flex items-center gap-3" aria-label="Ir al inicio de TeamCoach">
          <span class="grid h-10 w-10 place-items-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200">
            <BrainCircuit :size="22" />
          </span>
          <span>
            <strong class="block text-lg leading-none">TeamCoach</strong>
            <span class="text-xs text-slate-500">Diagnóstico de equipos</span>
          </span>
        </RouterLink>
        <span class="hidden rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 sm:block">Herramienta académica</span>
      </div>
    </header>
    <RouterView />
    <footer class="border-t border-slate-200 bg-white">
      <div class="mx-auto max-w-7xl px-4 py-6 text-center text-xs leading-5 text-slate-500 sm:px-6">
        TeamCoach ofrece orientación académica. No es una prueba psicológica, instrumento clínico ni sustituye el criterio de un profesional.
      </div>
    </footer>
  </div>
</template>
