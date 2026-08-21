<script setup lang="ts">
import { ArrowLeft, ArrowRight, Building2, Users } from 'lucide-vue-next'
import { computed } from 'vue'
import { useDiagnosisStore } from '@/stores/diagnosis'

const store = useDiagnosisStore()
const valid = computed(() => store.team.teamName.trim() && store.team.teamType && store.team.memberCount && store.team.memberCount >= 2 && store.team.timeTogether && store.team.respondentRole)
</script>

<template>
  <main class="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-16">
    <RouterLink to="/" class="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-indigo-700"><ArrowLeft :size="17" /> Regresar</RouterLink>
    <div class="mb-8"><p class="text-sm font-bold uppercase tracking-widest text-indigo-600">Antes de comenzar</p><h1 class="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Datos generales del equipo</h1><p class="mt-3 leading-7 text-slate-600">Esta información contextualiza el reporte. No solicites nombres ni datos sensibles de los integrantes.</p></div>
    <form class="card p-5 sm:p-8" @submit.prevent="$router.push('/cuestionario/0')">
      <div class="grid gap-6 sm:grid-cols-2">
        <label class="sm:col-span-2"><span class="mb-2 block text-sm font-bold">Nombre del equipo *</span><div class="relative"><Users class="pointer-events-none absolute left-4 top-3.5 text-slate-400" :size="19" aria-hidden="true" /><input v-model.trim="store.team.teamName" class="field field-with-icon" required maxlength="70" placeholder="Ej. Equipo de Desarrollo" /></div></label>
        <label><span class="mb-2 block text-sm font-bold">Organización</span><div class="relative"><Building2 class="pointer-events-none absolute left-4 top-3.5 text-slate-400" :size="19" aria-hidden="true" /><input v-model.trim="store.team.organization" class="field field-with-icon" maxlength="70" placeholder="Ej. Consultoría Nova" /></div></label>
        <label><span class="mb-2 block text-sm font-bold">Tipo de equipo *</span><select v-model="store.team.teamType" class="field" required><option value="" disabled>Selecciona una opción</option><option>Proyecto</option><option>Funcional</option><option>Multidisciplinario</option><option>Autodirigido</option><option>Virtual</option><option>Otro</option></select></label>
        <label><span class="mb-2 block text-sm font-bold">Número de integrantes *</span><input v-model.number="store.team.memberCount" class="field" type="number" min="2" max="100" required placeholder="Ej. 8" /></label>
        <label><span class="mb-2 block text-sm font-bold">Tiempo trabajando juntos *</span><select v-model="store.team.timeTogether" class="field" required><option value="" disabled>Selecciona una opción</option><option>Menos de 3 meses</option><option>De 3 a 6 meses</option><option>De 6 a 12 meses</option><option>De 1 a 3 años</option><option>Más de 3 años</option></select></label>
        <label class="sm:col-span-2"><span class="mb-2 block text-sm font-bold">Rol de quien responde *</span><select v-model="store.team.respondentRole" class="field" required><option value="" disabled>Selecciona una opción</option><option>Líder o coordinador</option><option>Supervisor</option><option>Integrante del equipo</option><option>Coach o consultor</option><option>Responsable de recursos humanos</option></select></label>
      </div>
      <div class="mt-8 flex justify-end"><button class="primary-btn w-full sm:w-auto" :disabled="!valid">Continuar al cuestionario <ArrowRight :size="18" /></button></div>
    </form>
  </main>
</template>
