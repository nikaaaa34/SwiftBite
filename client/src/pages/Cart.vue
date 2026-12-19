<template>
  <div class="cart-page">
    <h1 class="page-title">Корзина</h1>

    <div v-if="cartStore.items.length === 0" class="empty">
      <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#ccc" stroke-width="1.5">
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
        <line x1="3" y1="6" x2="21" y2="6"/>
        <path d="M16 10a4 4 0 0 1-8 0"/>
      </svg>
      <p class="empty__text">Ваша корзина пуста</p>
      <router-link to="/" class="btn btn-primary">Перейти в каталог</router-link>
    </div>

    <div v-else class="cart-content">
      <div class="cart-items">
        <div v-for="item in cartStore.items" :key="item.id" class="cart-item">
          <div class="cart-item__image">
            <img v-if="item.image" :src="item.image" :alt="item.name" />
            <div v-else class="cart-item__placeholder"></div>
          </div>
          <div class="cart-item__info">
            <h3>{{ item.name }}</h3>
            <p class="price">{{ item.price }} ₽ / шт</p>
          </div>
          <div class="cart-item__controls">
            <button @click="cartStore.changeQuantity(item.id, -1)" class="qty-btn">−</button>
            <span class="qty-value">{{ item.quantity }}</span>
            <button @click="cartStore.changeQuantity(item.id, 1)" class="qty-btn">+</button>
            <button @click="cartStore.removeItem(item.id)" class="btn-remove">Удалить</button>
          </div>
          <div class="cart-item__total">
            {{ item.price * item.quantity }} ₽
          </div>
        </div>
      </div>

      <div class="cart-summary">
        <div class="summary-row">
          <span>Товаров:</span>
          <strong>{{ cartStore.totalItems }} шт</strong>
        </div>
        <div class="summary-row summary-row--total">
          <span>Итого:</span>
          <strong>{{ cartStore.totalPrice }} ₽</strong>
        </div>

        <div class="form-group">
          <label for="address">Адрес доставки</label>
          <input id="address" v-model="address" type="text" placeholder="Улица, дом, квартира" />
        </div>

        <div class="form-group">
          <label for="comment">Комментарий</label>
          <textarea id="comment" v-model="comment" placeholder="Пожелания к заказу"></textarea>
        </div>

        <button @click="checkout" class="btn btn-primary btn-checkout" :disabled="!address">
          Оформить заказ
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()
const address = ref('')
const comment = ref('')

const checkout = () => {
  if (!address.value) return
  alert('Заказ оформлен! (Сервер пока не подключён)')
  cartStore.clear()
}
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
  margin: 1rem 0 1.5rem;
  font-size: 1.1rem;
}

.cart-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 2rem;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.cart-item {
  display: grid;
  grid-template-columns: 80px 1fr auto auto;
  gap: 1rem;
  align-items: center;
  background: #fff;
  padding: 1rem;
  border-radius: 10px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
}

.cart-item__image {
  width: 80px;
  height: 80px;
  border-radius: 8px;
  overflow: hidden;
  background: #f5f5f5;
}

.cart-item__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cart-item__placeholder {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #f5f5f5, #e8e8e8);
}

.cart-item__info h3 {
  font-size: 1rem;
  margin-bottom: 0.3rem;
}

.price {
  color: #888;
  font-size: 0.85rem;
}

.cart-item__controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.qty-btn {
  width: 28px;
  height: 28px;
  border: 1px solid #ddd;
  background: #fff;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
}

.qty-btn:hover {
  border-color: #d32f2f;
  color: #d32f2f;
}

.qty-value {
  min-width: 24px;
  text-align: center;
  font-weight: 600;
}

.btn-remove {
  background: none;
  border: none;
  color: #999;
  cursor: pointer;
  font-size: 0.85rem;
  margin-left: 0.5rem;
}

.btn-remove:hover {
  color: #d32f2f;
}

.cart-item__total {
  font-weight: 700;
  color: #d32f2f;
  font-size: 1.05rem;
  min-width: 80px;
  text-align: right;
}

.cart-summary {
  background: #fff;
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
  height: fit-content;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  color: #555;
}

.summary-row--total {
  font-size: 1.2rem;
  color: #222;
  border-top: 1px solid #eee;
  margin-top: 0.5rem;
  padding-top: 1rem;
}

.summary-row--total strong {
  color: #d32f2f;
}

.form-group {
  margin-top: 1rem;
}

.form-group label {
  display: block;
  font-size: 0.85rem;
  color: #555;
  margin-bottom: 0.3rem;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 0.6rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 0.9rem;
  font-family: inherit;
}

.form-group textarea {
  resize: vertical;
  min-height: 60px;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #d32f2f;
}

.btn {
  padding: 0.7rem 1.2rem;
  border: none;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  text-decoration: none;
  display: inline-block;
  font-size: 0.9rem;
  transition: all 0.2s;
  text-align: center;
}

.btn-primary {
  background: #d32f2f;
  color: #fff;
}

.btn-primary:hover:not(:disabled) {
  background: #b71c1c;
}

.btn-primary:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.btn-checkout {
  width: 100%;
  margin-top: 1rem;
  padding: 0.9rem;
  font-size: 1rem;
}

@media (max-width: 900px) {
  .cart-content {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 796px) {
  .cart-item {
    grid-template-columns: 60px 1fr;
    grid-template-rows: auto auto;
  }
  .cart-item__controls,
  .cart-item__total {
    grid-column: 2;
  }
}
</style>