 import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: JSON.parse(localStorage.getItem('cart')) || []
  }),

  getters: {
    totalItems: (state) => state.items.reduce((sum, item) => sum + item.quantity, 0),
    totalPrice: (state) => state.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  },

  actions: {
    addItem(product) {
      const existing = this.items.find((i) => i.id === product.id)
      if (existing) {
        existing.quantity += 1
      } else {
        this.items.push({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: 1
        })
      }
      this.save()
    },

    removeItem(productId) {
      this.items = this.items.filter((i) => i.id !== productId)
      this.save()
    },

    changeQuantity(productId, delta) {
      const item = this.items.find((i) => i.id === productId)
      if (!item) return
      item.quantity += delta
      if (item.quantity <= 0) {
        this.removeItem(productId)
      } else {
        this.save()
      }
    },

    clear() {
      this.items = []
      this.save()
    },

    save() {
      localStorage.setItem('cart', JSON.stringify(this.items))
    }
  }
})
