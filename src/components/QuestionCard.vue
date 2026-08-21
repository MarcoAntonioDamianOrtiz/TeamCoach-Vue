<script setup lang="ts">
import { answerOptions } from '@/data/modules'
import type { Question, Score } from '@/types/diagnosis'

defineProps<{ question: Question; number: number; modelValue?: Score }>()
const emit = defineEmits<{ 'update:modelValue': [value: Score] }>()
</script>

<template>
  <article class="card p-5 sm:p-6">
    <div class="flex gap-4">
      <span class="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-indigo-50 text-sm font-bold text-indigo-700">{{ number }}</span>
      <div class="min-w-0 flex-1">
        <h2 class="font-bold leading-6 text-slate-900">{{ question.text }}</h2>
        <p class="mt-1 text-xs text-slate-500">Variable: {{ question.variable }}</p>
      </div>
    </div>
    <div class="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-5" role="radiogroup" :aria-label="question.text">
      <label v-for="option in answerOptions" :key="option.value" class="cursor-pointer">
        <input class="peer sr-only" type="radio" :name="question.id" :value="option.value" :checked="modelValue === option.value" @change="emit('update:modelValue', option.value)" />
        <span class="focus-ring flex min-h-12 items-center justify-center rounded-xl border border-slate-200 px-2 py-2 text-center text-xs font-semibold text-slate-600 transition hover:border-indigo-300 peer-checked:border-indigo-600 peer-checked:bg-indigo-600 peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-indigo-200">
          {{ option.label }}
        </span>
      </label>
    </div>
  </article>
</template>
