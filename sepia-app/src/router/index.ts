import { createRouter, createWebHistory } from 'vue-router'
import { authService } from '../services/auth.service'
import LoginPage from '../pages/LoginPage.vue'
import NotesPage from '../pages/NotesPage.vue'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: LoginPage,
    meta: { requiresAuth: false }
  },
  {
    path: '/notes',
    name: 'Notes',
    component: NotesPage,
    meta: { requiresAuth: true }
  },
  {
    path: '/',
    redirect: () => {
      return authService.isAuthenticated() ? '/notes' : '/login'
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const isAuthenticated = authService.isAuthenticated()
  
  if (to.meta.requiresAuth && !isAuthenticated) {
    next('/login')
  } else if (to.path === '/login' && isAuthenticated) {
    next('/notes')
  } else {
    next()
  }
})

export default router

