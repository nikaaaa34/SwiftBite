 <template>
  <div class="empty">
    <div class="empty__icon">
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
        <line x1="12" y1="22.08" x2="12" y2="12"/>
      </svg>
    </div>
    <p class="empty__text">{{ message }}</p>
    <router-link v-if="link" :to="link" class="empty__link">{{ linkText }}</router-link>
  </div>
</template>

<script setup>
defineProps({
  message: { type: String, default: 'Ничего не найдено' },
  link: { type: String, default: '' },
  linkText: { type: String, default: 'Перейти' }
})
</script>

<style scoped>
.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 3rem;
  color: #888;
}

.empty__icon {
  color: #ccc;
}

.empty__text {
  font-size: 0.95rem;
}

.empty__link {
  color: #d32f2f;
  text-decoration: none;
  font-weight: 500;
  padding: 0.5rem 1.2rem;
  border: 1px solid #d32f2f;
  border-radius: 6px;
  transition: background 0.2s, color 0.2s;
}

.empty__link:hover {
  background: #d32f2f;
  color: #fff;
}
</style>
