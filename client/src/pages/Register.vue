<template>
  <div class="auth-page">
    <div class="auth-card">
      <h1 class="auth-page__title">Регистрация</h1>

      <form @submit.prevent="handleRegister" class="form">
        <div class="form-group">
          <label for="name">Имя *</label>
          <input
            id="name"
            v-model="form.name"
            type="text"
            placeholder="Ваше имя"
            required
            :disabled="loading"
          />
        </div>

        <div class="form-group">
          <label for="email">Email *</label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            placeholder="example@mail.com"
            required
            :disabled="loading"
          />
        </div>

        <div class="form-group">
          <label for="phone">Телефон *</label>
          <input
            id="phone"
            v-model="form.phone"
            type="tel"
            placeholder="+7 (999) 123-45-67"
            required
            :disabled="loading"
          />
        </div>

        <div class="form-group">
          <label for="password">Пароль * (минимум 6 символов)</label>
          <input
            id="password"
            v-model="form.password"
            type="password"
            placeholder="Минимум 6 символов"
            required
            minlength="6"
            :disabled="loading"
          />
        </div>

        <div v-if="error" class="message message--error">{{ error }}</div>
        <div v-if="success" class="message message--success">{{ success }}</div>

        <button type="submit" class="btn btn-primary" :disabled="loading">
          {{ loading ? 'Регистрация...' : 'Зарегистрироваться' }}
        </button>

        <p class="auth-footer">
          Уже есть аккаунт?
          <router-link to="/login">Войти</router-link>
        </p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const form = ref({
  name: '',
  email: '',
  phone: '',
  password: ''
})
const error = ref('')
const success = ref('')
const loading = ref(false)

const handleRegister = async () => {
  error.value = ''
  success.value = ''

  // Валидация
  if (!form.value.name.trim()) {
    error.value = 'Введите имя'
    return
  }
  if (!form.value.email.includes('@')) {
    error.value = 'Некорректный email'
    return
  }
  if (form.value.phone.length < 10) {
    error.value = 'Некорректный телефон'
    return
  }
  if (form.value.password.length < 6) {
    error.value = 'Пароль должен содержать минимум 6 символов'
    return
  }

  loading.value = true

  // Имитация запроса к серверу (задержка 500мс)
  await new Promise((resolve) => setTimeout(resolve, 500))

  // Проверяем, не занят ли email (имитация)
  const existingUsers = JSON.parse(localStorage.getItem('users') || '[]')
  const exists = existingUsers.find((u) => u.email === form.value.email)

  if (exists) {
    error.value = 'Пользователь с таким email уже зарегистрирован'
    loading.value = false
    return
  }

  // Сохраняем пользователя в localStorage
  const newUser = {
    id: Date.now(),
    name: form.value.name,
    email: form.value.email,
    phone: form.value.phone,
    password: form.value.password, // В реальном проекте пароль хешируется на сервере!
    role: 'client'
  }

  existingUsers.push(newUser)
  localStorage.setItem('users', JSON.stringify(existingUsers))

  success.value = 'Регистрация успешна! Переход к входу...'

  setTimeout(() => {
    router.push('/login')
  }, 1500)

  loading.value = false
}
</script>

<style scoped>
.auth-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 60vh;
  padding: 2rem 1rem;
}

.auth-card {
  background: #fff;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  max-width: 420px;
  width: 100%;
}

.auth-page__title {
  text-align: center;
  font-size: 1.6rem;
  margin-bottom: 1.5rem;
  color: #1a2332;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.form-group label {
  font-weight: 500;
  font-size: 0.9rem;
  color: #333;
}

.form-group input {
  padding: 0.7rem;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  font-size: 1rem;
  font-family: inherit;
  transition: border-color 0.2s;
}

.form-group input:focus {
  outline: none;
  border-color: #ff6b35;
}

.form-group input:disabled {
  background: #f5f5f5;
  cursor: not-allowed;
}

.message {
  padding: 0.7rem;
  border-radius: 6px;
  font-size: 0.9rem;
}

.message--error {
  background: #ffebee;
  color: #c62828;
}

.message--success {
  background: #e8f5e9;
  color: #2e7d32;
}

.btn {
  padding: 0.8rem;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
}

.btn-primary {
  background: #ff6b35;
  color: #fff;
}

.btn-primary:hover:not(:disabled) {
  background: #e55a2b;
}

.btn-primary:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.auth-footer {
  text-align: center;
  font-size: 0.9rem;
  color: #666;
  margin-top: 0.5rem;
}

.auth-footer a {
  color: #ff6b35;
  text-decoration: none;
  font-weight: 500;
}

.auth-footer a:hover {
  text-decoration: underline;
}
</style>