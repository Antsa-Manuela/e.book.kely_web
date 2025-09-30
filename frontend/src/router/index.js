// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'

// Vues Hôte
import HostLogin from '../views/HostLogin.vue'
import HostRegister from '../views/HostRegister.vue'
import HostDashboard from '../views/HostDashboard.vue'

// Vues Admin
import AdminLogin from '../views/AdminLogin.vue'
import AdminDashboard from '../views/AdminDashboard.vue'

// Autres vues (si besoin)
// import NotFound from '../views/NotFound.vue'

const routes = [
  // 👇 Redirection vers login hôte par défaut
  {
    path: '/',
    redirect: '/host/login'
  },

  // 🔐 Authentification Hôte
  {
    path: '/host/login',
    name: 'HostLogin',
    component: HostLogin
  },
  {
    path: '/host/register',
    name: 'HostRegister',
    component: HostRegister
  },

  // 🏠 Dashboard Hôte
  {
    path: '/host/dashboard',
    name: 'HostDashboard',
    component: HostDashboard
  },

  // 🔐 Authentification Admin
  {
    path: '/admin/login',
    name: 'AdminLogin',
    component: AdminLogin
  },

  // 🛠️ Dashboard Admin
  {
    path: '/admin/dashboard',
    name: 'AdminDashboard',
    component: AdminDashboard
  },

]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
