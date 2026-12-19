 <template>
  <div class="error">
    <div class="error__icon">
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10"/>
        <line x1="12" y1="8" x2="12" y2="12"/>
        <line x1="12" y1="16" x2="12.01" y2="16"/>
      </svg>
    </div>
    <p class="error__text">{{ message }}</p>
    <button @click="$emit('retry')" class="btn-retry">Попробовать снова</button>
  </div>
</template>

<script setup>
defineProps({
  message: { type: String, default: 'Произошла ошибка при загрузке данных' }
})
defineEmits(['retry'])
</script>

<style scoped>
.error {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 3rem;
}

.error__icon {
  color: #d32f2f;
}

.error__text {
  color: #555;
  font-size: 0.95rem;
}

.btn-retry {
  padding: 0.6rem 1.5rem;
  background: #d32f2f;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  transition: background 0.2s;
}

.btn-retry:hover {
  background: #b71c1c;
}
</style>
