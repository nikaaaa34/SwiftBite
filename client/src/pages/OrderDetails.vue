<template>
  <div class="details-page">
    <button @click="$router.back()" class="btn-back">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="15 18 9 12 15 6"/>
      </svg>
      Назад
    </button>

    <div class="details-content">
      <div class="details-header">
        <h1>Заказ №12345</h1>
        <span class="status-badge status-badge--new">Новый</span>
      </div>

      <div class="details-grid">
        <div class="details-section">
          <h2>Информация</h2>
          <p><strong>Дата:</strong> 18 декабря 2026, 15:30</p>
          <p><strong>Адрес:</strong> ул. Баумана, д. 10, кв. 5</p>
          <p><strong>Комментарий:</strong> Позвоните за 10 минут</p>
          <p><strong>Курьер:</strong> не назначен</p>
        </div>

        <div class="details-section">
          <h2>Состав заказа</h2>
          <ul class="items-list">
            <li class="item-row">
              <span class="item-name">Пицца Маргарита</span>
              <span class="item-qty">1 x 450 ₽</span>
              <span class="item-total">450 ₽</span>
            </li>
            <li class="item-row">
              <span class="item-name">Ролл Филадельфия</span>
              <span class="item-qty">2 x 380 ₽</span>
              <span class="item-total">760 ₽</span>
            </li>
          </ul>
          <div class="total-row">
            <strong>Итого:</strong>
            <strong class="total-price">1210 ₽</strong>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.btn-back {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  background: none;
  border: none;
  color: #666;
  cursor: pointer;
  font-size: 0.9rem;
  margin-bottom: 1rem;
}

.btn-back:hover {
  color: #d32f2f;
}

.details-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.details-header h1 {
  font-size: 1.8rem;
  color: #222;
}

.status-badge {
  padding: 0.4rem 1rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
}

.status-badge--new { background: #fff3e0; color: #e65100; }
.status-badge--processing { background: #e3f2fd; color: #1565c0; }
.status-badge--assigned { background: #ede7f6; color: #4527a0; }
.status-badge--delivered { background: #e8f5e9; color: #2e7d32; }
.status-badge--canceled { background: #ffebee; color: #c62828; }

.details-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.details-section {
  background: #fff;
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
}

.details-section h2 {
  font-size: 1.1rem;
  margin-bottom: 1rem;
  color: #222;
}

.details-section p {
  margin-bottom: 0.5rem;
  color: #555;
  font-size: 0.95rem;
}

.items-list {
  list-style: none;
  padding: 0;
}

.item-row {
  display: grid;
  grid-template-columns: 1fr auto auto;
  gap: 1rem;
  padding: 0.75rem 0;
  border-bottom: 1px solid #eee;
  font-size: 0.9rem;
}

.item-name { color: #333; }
.item-qty { color: #888; }
.item-total { font-weight: 600; color: #222; }

.total-row {
  display: flex;
  justify-content: space-between;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 2px solid #eee;
  font-size: 1.1rem;
}

.total-price { color: #d32f2f; }

@media (max-width: 796px) {
  .details-grid { grid-template-columns: 1fr; }
  .details-header { flex-direction: column; gap: 1rem; align-items: flex-start; }
}
</style>