import { createRouter, createWebHistory } from 'vue-router'

import Home from '@/pages/Home.vue'
import Analytic from '@/pages/Analytic.vue'
import Reports from '@/pages/Reports.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {path:'/', component:Home},
    { path: '/analytics', component: Analytic },
    { path: '/reports', component: Reports }
  ],
})

export default router
