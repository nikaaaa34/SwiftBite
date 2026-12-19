<template>
  <div class="sys-page">
    <div class="sys-page__code">403</div>
    <h1 class="sys-page__title">Доступ запрещён</h1>
    <p class="sys-page__text">У вас нет прав для просмотра этой страницы.</p>
    <router-link to="/" class="sys-page__link">Вернуться в каталог</router-link>
  </div>
</template>

<script setup>
</script>

<style scoped>
.sys-page {
  text-align: center;
  padding: 4rem 1rem;
}

.sys-page__code {
  font-size: 6rem;
  font-weight: 700;
  color: #d32f2f;
  line-height: 1;
}

.sys-page__title {
  font-size: 1.5rem;
  margin: 1rem 0 0.5rem;
  color: #222;
}

.sys-page__text {
  color: #666;
  margin-bottom: 2rem;
}

.sys-page__link {
  display: inline-block;
  color: #d32f2f;
  text-decoration: none;
  font-weight: 500;
  padding: 0.6rem 1.5rem;
  border: 1px solid #d32f2f;
  border-radius: 6px;
  transition: background 0.2s, color 0.2s;
}

.sys-page__link:hover {
  background: #d32f2f;
  color: #fff;
}
</style>