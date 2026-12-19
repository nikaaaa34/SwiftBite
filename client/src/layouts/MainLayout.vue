<template>
  <div class="layout">
    <header class="header">
      <div class="header__container">
        <router-link to="/" class="logo">SwiftBite</router-link>

        <nav class="nav" :class="{ 'nav--open': menuOpen }">
          <router-link to="/" @click="menuOpen = false">Меню</router-link>
          <router-link v-if="isAuthenticated && role === 'client'" to="/orders" @click="menuOpen = false">Мои заказы</router-link>
          <router-link v-if="isAuthenticated && role === 'courier'" to="/courier" @click="menuOpen = false">Заказы курьера</router-link>
          <router-link v-if="isAuthenticated && role === 'admin'" to="/admin" @click="menuOpen = false">Админ-панель</router-link>
        </nav>

        <div class="header__actions">
          <span class="phone">8 900 123-45-67</span>

          <router-link v-if="!isAuthenticated" to="/login" class="text-link">
            Войти
          </router-link>

          <router-link v-else :to="dashboardLink" class="text-link">
            Личный кабинет
          </router-link>

          <router-link to="/cart" class="cart-btn">
            Корзина
            <span v-if="cartCount > 0" class="cart-count">{{ cartCount }}</span>
          </router-link>

          <button v-if="isAuthenticated" @click="handleLogout" class="text-link">
            Выйти
          </button>

          <router-link v-if="!isAuthenticated" to="/register" class="btn-register">
            Регистрация
          </router-link>

          <button class="burger" @click="menuOpen = !menuOpen">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="3" y1="6" x2="21" y2="6"/>
              <line x1="3" y1="12" x2="21" y2="12"/>
              <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
        </div>
      </div>

      <div class="header__categories">
        <div class="header__container">
          <nav class="categories-nav">
            <router-link to="/?category=pizza">Пицца</router-link>
            <router-link to="/?category=rolls">Роллы</router-link>
            <router-link to="/?category=sets">Сеты</router-link>
            <router-link to="/?category=sushi">Суши</router-link>
            <router-link to="/?category=wok">Вок</router-link>
            <router-link to="/?category=salads">Салаты</router-link>
            <router-link to="/?category=snacks">Закуски</router-link>
            <router-link to="/?category=drinks">Напитки</router-link>
          </nav>
        </div>
      </div>
    </header>

    <main class="main">
      <router-view />
    </main>

    <footer class="footer">
      <div class="footer__container">
        <p>© 2026 SwiftBite - доставка еды. Все права защищены.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useCartStore } from '../stores/cart'

const router = useRouter()
const authStore = useAuthStore()
const cartStore = useCartStore()

const menuOpen = ref(false)

const isAuthenticated = computed(() => authStore.isAuthenticated)
const role = computed(() => authStore.role)
const cartCount = computed(() => cartStore.totalItems)

const dashboardLink = computed(() => {
  if (role.value === 'admin') return '/admin'
  if (role.value === 'courier') return '/courier'
  return '/orders'
})

const handleLogout = () => {
  authStore.logout()
  router.push('/')
}
</script>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #fff;
}

.header {
  background: #1a2332;
  color: #fff;
  position: sticky;
  top: 0;
  z-index: 100;
}

.header__container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
}

.logo {
  text-decoration: none;
  font-size: 1.6rem;
  font-weight: 700;
  color: #ff6b35;
  white-space: nowrap;
}

.nav {
  display: flex;
  gap: 1.5rem;
}

.nav a {
  text-decoration: none;
  color: #fff;
  font-size: 0.9rem;
  font-weight: 500;
  transition: color 0.2s;
  white-space: nowrap;
}

.nav a:hover,
.nav a.router-link-active {
  color: #ff6b35;
}

.header__actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.phone {
  font-weight: 600;
  color: #fff;
  font-size: 0.95rem;
  white-space: nowrap;
}

.text-link {
  background: none;
  border: none;
  color: #fff;
  cursor: pointer;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  transition: color 0.2s;
  white-space: nowrap;
}

.text-link:hover {
  color: #ff6b35;
}

.cart-btn {
  background: #ff6b35;
  color: #fff;
  padding: 0.55rem 1.1rem;
  border-radius: 6px;
  text-decoration: none;
  font-weight: 500;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  position: relative;
  transition: background 0.2s;
  white-space: nowrap;
}

.cart-btn:hover {
  background: #e55a2b;
}

.cart-count {
  position: absolute;
  top: -6px;
  right: -6px;
  background: #fff;
  color: #ff6b35;
  font-size: 0.7rem;
  font-weight: 700;
  min-width: 18px;
  height: 18px;
  border-radius: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
}

.btn-register {
  padding: 0.55rem 1.1rem;
  background: transparent;
  border: 1px solid #fff;
  color: #fff;
  border-radius: 6px;
  text-decoration: none;
  font-weight: 500;
  font-size: 0.9rem;
  transition: all 0.2s;
  white-space: nowrap;
}

.btn-register:hover {
  background: #fff;
  color: #1a2332;
}

.burger {
  display: none;
  background: none;
  border: none;
  color: #fff;
  cursor: pointer;
  padding: 0.4rem;
}

.header__categories {
  background: #ff6b35;
  padding: 0.75rem 0;
}

.categories-nav {
  display: flex;
  gap: 1.5rem;
  overflow-x: auto;
  scrollbar-width: none;
}

.categories-nav::-webkit-scrollbar {
  display: none;
}

.categories-nav a {
  text-decoration: none;
  color: #fff;
  font-size: 0.95rem;
  font-weight: 600;
  white-space: nowrap;
  padding-bottom: 2px;
  border-bottom: 2px solid transparent;
  transition: border-color 0.2s;
}

.categories-nav a:hover {
  border-bottom-color: #fff;
}

.main {
  flex: 1;
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  width: 100%;
}

.footer {
  background: #1a2332;
  color: #fff;
  text-align: center;
  padding: 1.5rem;
  font-size: 0.9rem;
}

.footer__container {
  max-width: 1200px;
  margin: 0 auto;
}

@media (max-width: 1000px) {
  .phone { display: none; }
}

@media (max-width: 900px) {
  .nav {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: #1a2332;
    flex-direction: column;
    padding: 1rem 2rem;
    gap: 1rem;
    border-top: 1px solid #2a3547;
  }

  .nav--open {
    display: flex;
  }

  .burger {
    display: flex;
  }

  .btn-register {
    display: none;
  }
}

@media (max-width: 796px) {
  .header__container {
    padding: 1rem;
    gap: 1rem;
  }

  .main {
    padding: 1rem;
  }

  .categories-nav {
    gap: 1rem;
    padding: 0 1rem;
  }
}
</style>