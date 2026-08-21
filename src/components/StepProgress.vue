<script setup lang="ts">
defineProps<{ current: number; total: number; label: string }>()
</script>

<template>
  <div>
    <div class="mb-2 flex items-center justify-between text-xs font-semibold text-slate-600">
      <span>{{ label }}</span><span>{{ current }} de {{ total }}</span>
    </div>
    <div class="h-2 overflow-hidden rounded-full bg-slate-200" role="progressbar" :aria-valuenow="current" aria-valuemin="0" :aria-valuemax="total">
      <div class="h-full rounded-full bg-indigo-600 transition-all duration-500" :style="{ width: `${Math.round((current / total) * 100)}%` }" />
    </div>
  </div>
</template>
