<template>
  <div class="admin-orders">
    <h1 class="page-title">Управление заказами</h1>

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

    <div class="table-wrapper">
      <table class="table">
        <thead>
          <tr>
            <th>№</th>
            <th>Клиент</th>
            <th>Сумма</th>
            <th>Статус</th>
            <th>Курьер</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colspan="6" class="empty-row">Заказы будут отображаться после подключения к серверу</td>
          </tr>
        </tbody>
      </table>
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
  { value: 'ASSIGNED', label: 'Назначен' },
  { value: 'DELIVERED', label: 'Доставлены' },
  { value: 'CANCELED', label: 'Отменены' }
]
</script>

<style scoped>
.page-title { font-size: 1.8rem; margin-bottom: 1.5rem; color: #222; }

.filters { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 1.5rem; }

.filter-btn {
  padding: 0.5rem 1rem;
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
  color: #555;
}

.filter-btn--active { background: #d32f2f; color: #fff; border-color: #d32f2f; }

.table-wrapper {
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
  overflow-x: auto;
}

.table { width: 100%; border-collapse: collapse; }

.table th, .table td {
  padding: 1rem;
  text-align: left;
  border-bottom: 1px solid #eee;
  font-size: 0.9rem;
}

.table th { background: #fafafa; font-weight: 600; color: #555; }

.empty-row {
  text-align: center;
  color: #888;
  padding: 2rem;
}
</style>