<template>
  <div class="auth-page">
    <div class="auth-card">
      <h1 class="auth-page__title">Вход в систему</h1>

      <form @submit.prevent="handleLogin" class="form">
        <div class="form-group">
          <label for="email">Email</label>
          <input
            id="email"
            v-model="email"
            type="email"
            placeholder="example@mail.com"
            required
          />
        </div>

        <div class="form-group">
          <label for="password">Пароль</label>
          <input
            id="password"
            v-model="password"
            type="password"
            placeholder="Введите пароль"
            required
          />
        </div>

        <div v-if="error" class="message message--error">{{ error }}</div>
        <div v-if="success" class="message message--success">{{ success }}</div>

        <button type="submit" class="btn btn-primary">
          Войти
        </button>

        <p class="auth-footer">
          Нет аккаунта?
          <router-link to="/register">Зарегистрироваться</router-link>
        </p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const email = ref('')
const password = ref('')
const error = ref('')
const success = ref('')

const handleLogin = async () => {
  error.value = ''
  success.value = ''

  await new Promise((resolve) => setTimeout(resolve, 500))

  const users = JSON.parse(localStorage.getItem('users') || '[]')
  const user = users.find(
    (u) => u.email === email.value && u.password === password.value
  )

  if (!user) {
    error.value = 'Неверный email или пароль'
    return
  }

  localStorage.setItem('token', 'local-token-' + user.id)
  localStorage.setItem('user', JSON.stringify(user))
  localStorage.setItem('userRole', user.role)

  success.value = 'Вход выполнен!'

  setTimeout(() => {
    if (user.role === 'admin') router.push('/admin')
    else if (user.role === 'courier') router.push('/courier')
    else router.push('/')
  }, 500)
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
}

.form-group input:focus {
  outline: none;
  border-color: #ff6b35;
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
}

.btn-primary {
  background: #ff6b35;
  color: #fff;
}

.btn-primary:hover {
  background: #e55a2b;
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
</style>