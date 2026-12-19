<template>
  <div class="courier-page">
    <h1 class="page-title">Активные заказы</h1>

    <div class="empty">
      <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#ccc" stroke-width="1.5">
        <rect x="1" y="3" width="15" height="13"/>
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
        <circle cx="5.5" cy="18.5" r="2.5"/>
        <circle cx="18.5" cy="18.5" r="2.5"/>
      </svg>
      <p class="empty__text">Назначенных заказов пока нет</p>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.page-title {
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  color: #222;
}

.empty {
  text-align: center;
  padding: 4rem 1rem;
  background: #fff;
  border-radius: 12px;
}

.empty__text {
  color: #666;
  margin: 1rem 0;
  font-size: 1.1rem;
}
</style>