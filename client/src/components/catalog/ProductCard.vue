<template>
  <article class="card">
    <div class="card__image">
      <img v-if="product.image" :src="product.image" :alt="product.name" />
      <div v-else class="card__placeholder"></div>
    </div>
    <div class="card__body">
      <h3 class="card__title">{{ product.name }}</h3>
      <p class="card__description">{{ product.description || 'Вкусное блюдо' }}</p>
      <div class="card__footer">
        <span class="card__price">{{ product.price }} ₽</span>
        <button
          @click="$emit('add', product)"
          :disabled="!product.isAvailable"
          class="btn-add"
        >
          {{ product.isAvailable ? 'В корзину' : 'Нет в наличии' }}
        </button>
      </div>
    </div>
  </article>
</template>

<script setup>
defineProps({ product: { type: Object, required: true } })
defineEmits(['add'])
</script>

<style scoped>
.card {
  background: #fff;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s, box-shadow 0.2s;
  display: flex;
  flex-direction: column;
  border: 1px solid #e0e0e0;
}

.card:hover {
  transform: translateY(-3px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}

.card__image {
  height: 160px;
  background: #f5f5f5;
  overflow: hidden;
}

.card__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card__placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #f5f5f5, #e0e0e0);
}

.card__body {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
}

.card__title {
  font-size: 1rem;
  font-weight: 600;
  color: #1a2332;
}

.card__description {
  font-size: 0.85rem;
  color: #000;
  opacity: 0.6;
  flex: 1;
  line-height: 1.4;
}

.card__footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 0.5rem;
}

.card__price {
  font-size: 1.15rem;
  font-weight: 700;
  color: #ff6b35;
}

.btn-add {
  padding: 0.5rem 1rem;
  background: #1a2332;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  font-size: 0.85rem;
  transition: background 0.2s;
}

.btn-add:hover:not(:disabled) {
  background: #2a3547;
}

.btn-add:disabled {
  background: #e0e0e0;
  color: #000;
  cursor: not-allowed;
}
</style>