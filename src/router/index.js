import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import BusquedaView from '../views/BusquedaView.vue'
import DetalleView from '../views/DetalleView.vue'
import GeneroView from '../views/GeneroView.vue'
import FavoritosView from '../views/FavoritosView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/buscar/:query',
      name: 'busqueda',
      component: BusquedaView,
    },
    {
      path: '/pelicula/:id',
      name: 'detalle',
      component: DetalleView,
    },
    {
      path: '/genero/:id',
      name: 'genero',
      component: GeneroView,
    },
    {
      path: '/favoritos',
      name: 'favoritos',
      component: FavoritosView,
    }
  ],
})

export default router
