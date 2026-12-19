<template>
  <div class="home">
    <section class="hero">
      <div class="hero__content">
        <h1 class="hero__title">Напиток в подарок</h1>
        <p class="hero__subtitle">При любом заказе от 1000 ₽</p>
        <router-link to="#catalog" class="hero__btn">Перейти в меню</router-link>
      </div>
      <div class="hero__image">
        <div class="hero__placeholder"></div>
      </div>
    </section>

    <section class="intro">
      <h2 class="intro__title">Доставка пиццы и роллов</h2>
      <p class="intro__text">
        Бесплатная доставка еды: пицца, суши и роллы. Мы готовим только из качественных
        продуктов. Закажите еду на дом или в офис — наши курьеры доставят ваш заказ в течение часа.
      </p>
    </section>

    <section id="catalog" class="catalog">
      <div class="filters">
        <div class="filters__search">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            v-model="search"
            @input="debouncedFetch"
            type="text"
            placeholder="Поиск по названию"
          />
        </div>

        <div class="filters__price">
          <label>
            Цена от
            <input v-model.number="minPrice" @change="fetchProducts" type="number" min="0" />
          </label>
          <label>
            до
            <input v-model.number="maxPrice" @change="fetchProducts" type="number" min="0" />
          </label>
        </div>

        <button @click="resetFilters" class="btn-reset">Сбросить</button>
      </div>

      <LoadingState v-if="loading" />

      <ErrorState
        v-else-if="error"
        :message="error"
        @retry="fetchProducts"
      />

      <EmptyState
        v-else-if="filteredProducts.length === 0"
        message="Товары не найдены. Попробуйте изменить фильтры."
      />

      <div v-else class="grid">
        <ProductCard
          v-for="product in filteredProducts"
          :key="product.id"
          :product="product"
          @add="addToCart"
        />
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useCartStore } from '../stores/cart'
import ProductCard from '../components/catalog/ProductCard.vue'
import LoadingState from '../components/common/LoadingState.vue'
import ErrorState from '../components/common/ErrorState.vue'
import EmptyState from '../components/common/EmptyState.vue'

const cartStore = useCartStore()

const search = ref('')
const minPrice = ref('')
const maxPrice = ref('')
const loading = ref(false)
const error = ref(null)

let debounceTimer = null

const products = ref([
  {
    id: 1,
    name: 'Пицца Маргарита',
    description: 'Томатный соус, моцарелла, базилик',
    price: 450,
    image: 'пицца пеперони.webp',
    isAvailable: true
  },
  {
    id: 2,
    name: 'Пицца Пепперони',
    description: 'Томатный соус, моцарелла, пепперони',
    price: 550,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400',
    isAvailable: true
  },
  {
    id: 3,
    name: 'Ролл Филадельфия',
    description: 'Лосось, сливочный сыр, огурец',
    price: 380,
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400',
    isAvailable: true
  },
  {
    id: 4,
    name: 'Ролл Калифорния',
    description: 'Краб, авокадо, огурец, тобико',
    price: 420,
    image: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=400',
    isAvailable: true
  },
  {
    id: 5,
    name: 'Сет "Для двоих"',
    description: '8 роллов Филадельфия + 8 роллов Калифорния',
    price: 750,
    image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400',
    isAvailable: true
  },
  {
    id: 6,
    name: 'Суши с лососем',
    description: 'Свежий лосось на рисе',
    price: 180,
    image: 'https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=400',
    isAvailable: true
  },
  {
    id: 7,
    name: 'Вок с курицей',
    description: 'Лапша удон, курица, овощи, соус терияки',
    price: 320,
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400',
    isAvailable: true
  },
  {
    id: 8,
    name: 'Салат Цезарь',
    description: 'Курица, салат романо, пармезан, соус цезарь',
    price: 280,
    image: 'цезарь.webp',
    isAvailable: true
  },
  {
    id: 9,
    name: 'Картофель фри',
    description: 'Хрустящий картофель с солью',
    price: 150,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400',
    isAvailable: true
  },
  {
    id: 10,
    name: 'Кока-Кола 0.5л',
    description: 'Газированный напиток',
    price: 120,
    image: 'кола.webp',
    isAvailable: true
  },
  {
    id: 11,
    name: 'Морс клюквенный',
    description: 'Натуральный морс из клюквы',
    price: 180,
    image: 'https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?w=400',
    isAvailable: false
  }
])

const filteredProducts = computed(() => {
  return products.value.filter((p) => {
    const matchesSearch = !search.value || p.name.toLowerCase().includes(search.value.toLowerCase())
    const matchesMin = !minPrice.value || p.price >= minPrice.value
    const matchesMax = !maxPrice.value || p.price <= maxPrice.value
    return matchesSearch && matchesMin && matchesMax
  })
})

const fetchProducts = () => {
  loading.value = true
  error.value = null
  setTimeout(() => { loading.value = false }, 400)
}

const debouncedFetch = () => {
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(fetchProducts, 300)
}

const resetFilters = () => {
  search.value = ''
  minPrice.value = ''
  maxPrice.value = ''
}

const addToCart = (product) => {
  cartStore.addItem(product)
}

onMounted(fetchProducts)
</script>

<style scoped>
.hero {
  background: #ff6b35;
  color: #fff;
  border-radius: 12px;
  padding: 3rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 2.5rem;
  overflow: hidden;
}

.hero__content { max-width: 500px; }

.hero__title {
  font-size: 2.5rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 0.5rem;
}

.hero__subtitle {
  font-size: 1.1rem;
  opacity: 0.95;
  margin-bottom: 1.5rem;
}

.hero__btn {
  display: inline-block;
  background: #fff;
  color: #ff6b35;
  padding: 0.8rem 1.8rem;
  border-radius: 6px;
  text-decoration: none;
  font-weight: 600;
  transition: transform 0.2s;
}

.hero__btn:hover { transform: translateY(-2px); }

.hero__image {
  width: 280px;
  height: 200px;
  flex-shrink: 0;
}

.hero__placeholder {
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
}

.intro {
  text-align: center;
  margin-bottom: 2.5rem;
  padding: 0 1rem;
}

.intro__title {
  color: #1a2332;
  font-size: 1.6rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 0.8rem;
}

.intro__text {
  color: #000;
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.6;
  opacity: 0.7;
}

.filters {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  align-items: center;
  background: #fff;
  padding: 1rem;
  border-radius: 10px;
  margin-bottom: 2rem;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
  border: 1px solid #e0e0e0;
}

.filters__search {
  flex: 1;
  min-width: 220px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  padding: 0.5rem 0.8rem;
}

.filters__search:focus-within {
  border-color: #1a2332;
  outline: none;
}

.filters__search input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 0.95rem;
  color: #000;
}

.filters__price {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  font-size: 0.9rem;
  color: #000;
}

.filters__price input {
  width: 80px;
  padding: 0.4rem;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
}

.btn-reset {
  padding: 0.5rem 1rem;
  background: #f5f5f5;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  color: #000;
  font-size: 0.9rem;
  transition: background 0.2s;
}

.btn-reset:hover { background: #e0e0e0; }

.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

@media (max-width: 1100px) { .grid { grid-template-columns: repeat(3, 1fr); } }
@media (max-width: 900px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
  .hero { flex-direction: column; text-align: center; gap: 1.5rem; }
  .hero__image { width: 200px; height: 150px; }
}
@media (max-width: 796px) {
  .grid { grid-template-columns: 1fr; }
  .hero { padding: 2rem 1rem; }
  .hero__title { font-size: 1.6rem; }
  .filters { flex-direction: column; align-items: stretch; }
  .filters__search { min-width: 100%; }
}
</style>