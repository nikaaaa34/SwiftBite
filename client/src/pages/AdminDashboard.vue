<template>
  <div class="admin-page">
    <h1 class="page-title">Панель администратора</h1>

    <div class="stats-grid">
      <div class="stat-card stat-card--new">
        <span class="stat-card__value">0</span>
        <span class="stat-card__label">Новые заказы</span>
      </div>
      <div class="stat-card stat-card--processing">
        <span class="stat-card__value">0</span>
        <span class="stat-card__label">В работе</span>
      </div>
      <div class="stat-card stat-card--delivered">
        <span class="stat-card__value">0</span>
        <span class="stat-card__label">Доставлены</span>
      </div>
      <div class="stat-card stat-card--canceled">
        <span class="stat-card__value">0</span>
        <span class="stat-card__label">Отменены</span>
      </div>
    </div>

    <div class="quick-links">
      <router-link to="/admin/products" class="quick-link">
        Управление товарами
      </router-link>
      <router-link to="/admin/orders" class="quick-link">
        Управление заказами
      </router-link>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.page-title {
  font-size: 1.8rem;
  margin-bottom: 2rem;
  color: #222;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.stat-card {
  background: #fff;
  padding: 1.5rem;
  border-radius: 10px;
  text-align: center;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
  border-left: 4px solid;
}

.stat-card--new { border-left-color: #e65100; }
.stat-card--processing { border-left-color: #1565c0; }
.stat-card--delivered { border-left-color: #2e7d32; }
.stat-card--canceled { border-left-color: #c62828; }

.stat-card__value {
  display: block;
  font-size: 2.5rem;
  font-weight: 700;
  color: #222;
  margin-bottom: 0.3rem;
}

.stat-card__label {
  color: #666;
  font-size: 0.9rem;
}

.quick-links {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.quick-link {
  padding: 1rem 2rem;
  background: #d32f2f;
  color: #fff;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 500;
  transition: background 0.2s;
}

.quick-link:hover {
  background: #b71c1c;
}

@media (max-width: 900px) {
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 796px) {
  .stats-grid { grid-template-columns: 1fr; }
  .quick-link { flex: 1; text-align: center; }
}
</style>