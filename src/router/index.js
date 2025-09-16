import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import menuPencarian from '@/components/menuPencarian.vue'
import pesanan from '@/components/pesanan.vue'
import OrderPage from '@/views/orderPage.vue'
import Pembayaran from '@/components/pembayaran.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/order',
      name: 'order',
      component: OrderPage,
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/pencarian',
      name: 'pencarian',
      component: menuPencarian,
    },
    {
      path: '/pembayaran',
      name: 'pembayaran',
      component: Pembayaran,
    }
  ],
})

export default router
