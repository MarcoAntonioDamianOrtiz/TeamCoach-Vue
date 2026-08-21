import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import TeamDataView from '@/views/TeamDataView.vue'
import QuestionnaireView from '@/views/QuestionnaireView.vue'
import ResultsView from '@/views/ResultsView.vue'

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/equipo', name: 'team', component: TeamDataView },
    { path: '/cuestionario/:moduleIndex?', name: 'questionnaire', component: QuestionnaireView },
    { path: '/resultados', name: 'results', component: ResultsView },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior: () => ({ top: 0 }),
})
