import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/ciudades',
      name: 'ciudades',
      component: () => import('../views/CiudadList.vue'),
    },
    {
      path: '/ciudades/:id',
      name: 'ciudades/:id',
      component: () => import('../views/CiudadForm.vue'),
    },
    {
      path: '/atletas',
      name: 'atletas',
      component: () => import('../views/AtletaList.vue'),
    },
    {
      path: '/atletas/nuevo',
      name: 'nuevo-atleta',
      component: () => import('../views/AtletaForm.vue'),
    },
    {
      path: '/atletas/editar/:id',
      name: 'editar-atleta',
      component: () => import('../views/AtletaForm.vue'),
      props: true,
    },
  ],
})

export default router
