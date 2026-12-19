import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

// === АВТО-СОЗДАНИЕ ТЕСТОВЫХ ПОЛЬЗОВАТЕЛЕЙ ===
function initTestUsers() {
  const users = JSON.parse(localStorage.getItem('users') || '[]')

  const testUsers = [
    {
      id: 1,
      name: 'Клиент Анна',
      email: 'client@mail.ru',
      phone: '+79001234567',
      password: '123456',
      role: 'client'
    },
    {
      id: 2,
      name: 'Курьер Иван',
      email: 'courier@mail.ru',
      phone: '+79001112233',
      password: '123456',
      role: 'courier'
    },
    {
      id: 3,
      name: 'Админ Петр',
      email: 'admin@mail.ru',
      phone: '+79009998877',
      password: '123456',
      role: 'admin'
    }
  ]

  testUsers.forEach((testUser) => {
    const exists = users.find((u) => u.email === testUser.email)
    if (!exists) {
      users.push(testUser)
    }
  })

  localStorage.setItem('users', JSON.stringify(users))
  console.log('✅ Тестовые пользователи готовы:')
  console.log('   client@mail.ru / 123456')
  console.log('   courier@mail.ru / 123456')
  console.log('   admin@mail.ru / 123456')
}

initTestUsers()
// === КОНЕЦ АВТО-СОЗДАНИЯ ===

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')