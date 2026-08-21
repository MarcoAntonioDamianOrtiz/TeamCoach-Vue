<script setup lang="ts">
import type { ResultLevel } from '@/types/diagnosis'

const props = defineProps<{ level: ResultLevel }>()
const styles: Record<ResultLevel, string> = {
  'Área crítica': 'bg-red-50 text-red-700 ring-red-200',
  'En desarrollo': 'bg-amber-50 text-amber-700 ring-amber-200',
  'Nivel favorable': 'bg-sky-50 text-sky-700 ring-sky-200',
  Fortaleza: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
}
</script>

<template><span class="rounded-full px-3 py-1 text-xs font-bold ring-1" :class="styles[props.level]">{{ level }}</span></template>
