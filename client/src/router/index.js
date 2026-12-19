 import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'Home', component: () => import('../pages/Home.vue') },
  { path: '/login', name: 'Login', component: () => import('../pages/Login.vue') },
  { path: '/register', name: 'Register', component: () => import('../pages/Register.vue') },
  { path: '/cart', name: 'Cart', component: () => import('../pages/Cart.vue') },
  { path: '/orders', name: 'Orders', component: () => import('../pages/Orders.vue'),
    meta: { requiresAuth: true, roles: ['client'] } },
  { path: '/orders/:id', name: 'OrderDetails', component: () => import('../pages/OrderDetails.vue'),
    meta: { requiresAuth: true, roles: ['client', 'courier', 'admin'] } },
  { path: '/courier', name: 'CourierDashboard', component: () => import('../pages/CourierDashboard.vue'),
    meta: { requiresAuth: true, roles: ['courier'] } },
  { path: '/admin', name: 'AdminDashboard', component: () => import('../pages/AdminDashboard.vue'),
    meta: { requiresAuth: true, roles: ['admin'] } },
  { path: '/admin/products', name: 'AdminProducts', component: () => import('../pages/AdminProducts.vue'),
    meta: { requiresAuth: true, roles: ['admin'] } },
  { path: '/admin/orders', name: 'AdminOrders', component: () => import('../pages/AdminOrders.vue'),
    meta: { requiresAuth: true, roles: ['admin'] } },
  { path: '/403', name: 'Forbidden', component: () => import('../pages/Forbidden.vue') },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: () => import('../pages/NotFound.vue') }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to) => {
  const token = localStorage.getItem('token')
  const role = localStorage.getItem('userRole')

  if (to.meta.requiresAuth && !token) {
    return { name: 'Login' }
  }

  if (to.meta.roles && !to.meta.roles.includes(role)) {
    return { name: 'Forbidden' }
  }

  return true
})

export default router

