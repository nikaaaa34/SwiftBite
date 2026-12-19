<template>
  <div class="orders-page">
    <h1 class="page-title">Мои заказы</h1>

    <div class="filters">
      <button
        v-for="status in statusFilters"
        :key="status.value"
        @click="activeFilter = status.value"
        :class="['filter-btn', { 'filter-btn--active': activeFilter === status.value }]"
      >
        {{ status.label }}
      </button>
    </div>

    <div class="empty">
      <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#ccc" stroke-width="1.5">
        <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/>
        <rect x="9" y="3" width="6" height="4" rx="1"/>
      </svg>
      <p class="empty__text">У вас пока нет заказов</p>
      <router-link to="/" class="btn btn-primary">Перейти в каталог</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const activeFilter = ref('all')

const statusFilters = [
  { value: 'all', label: 'Все' },
  { value: 'NEW', label: 'Новые' },
  { value: 'PROCESSING', label: 'В работе' },
  { value: 'ASSIGNED', label: 'Назначен курьер' },
  { value: 'DELIVERED', label: 'Доставлены' },
  { value: 'CANCELED', label: 'Отменены' }
]
</script>

<style scoped>
.page-title {
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  color: #222;
}

.filters {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 2rem;
}

.filter-btn {
  padding: 0.5rem 1rem;
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
  color: #555;
  transition: all 0.2s;
}

.filter-btn:hover {
  border-color: #d32f2f;
  color: #d32f2f;
}

.filter-btn--active {
  background: #d32f2f;
  color: #fff;
  border-color: #d32f2f;
}

.empty {
  text-align: center;
  padding: 4rem 1rem;
  background: #fff;
  border-radius: 12px;
}

.empty__text {
  color: #666;
  margin: 1rem 0 1.5rem;
  font-size: 1.1rem;
}

.btn {
  padding: 0.7rem 1.5rem;
  border: none;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  text-decoration: none;
  display: inline-block;
  transition: all 0.2s;
}

.btn-primary {
  background: #d32f2f;
  color: #fff;
}

.btn-primary:hover {
  background: #b71c1c;
}
</style>