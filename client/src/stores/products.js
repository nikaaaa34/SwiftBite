 import { defineStore } from 'pinia'
import api from '../services/api'

export const useProductsStore = defineStore('products', {
  state: () => ({
    products: [],
    loading: false,
    error: null
  }),

  actions: {
    async fetchProducts(params = {}) {
      this.loading = true
      this.error = null
      try {
        const response = await api.get('/products', { params })
        this.products = response.data
      } catch (err) {
        this.error = 'Не удалось загрузить товары. Попробуйте позже.'
        this.products = []
      } finally {
        this.loading = false
      }
    }
  }
})
