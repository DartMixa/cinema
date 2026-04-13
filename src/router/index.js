import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import MovieFormView from '../views/MovieFormView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/add', name: 'add', component: MovieFormView },
  { path: '/edit/:id', name: 'edit', component: MovieFormView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
