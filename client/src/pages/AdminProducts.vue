<template>
  <div class="admin-products">
    <div class="page-header">
      <h1 class="page-title">Управление товарами</h1>
      <button class="btn btn-primary">Добавить товар</button>
    </div>

    <div class="search-bar">
      <input type="text" placeholder="Поиск по названию" />
    </div>

    <div class="table-wrapper">
      <table class="table">
        <thead>
          <tr>
            <th>Название</th>
            <th>Цена</th>
            <th>Статус</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colspan="4" class="empty-row">Товары будут отображаться после подключения к серверу</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.page-title { font-size: 1.8rem; color: #222; }

.btn {
  padding: 0.6rem 1.2rem;
  border: none;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.2s;
}

.btn-primary { background: #d32f2f; color: #fff; }
.btn-primary:hover { background: #b71c1c; }

.search-bar { margin-bottom: 1rem; }

.search-bar input {
  width: 100%;
  max-width: 400px;
  padding: 0.6rem 1rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 0.95rem;
}

.search-bar input:focus {
  outline: none;
  border-color: #d32f2f;
}

.table-wrapper {
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
  overflow-x: auto;
}

.table {
  width: 100%;
  border-collapse: collapse;
}

.table th,
.table td {
  padding: 1rem;
  text-align: left;
  border-bottom: 1px solid #eee;
  font-size: 0.9rem;
}

.table th {
  background: #fafafa;
  font-weight: 600;
  color: #555;
}

.empty-row {
  text-align: center;
  color: #888;
  padding: 2rem;
}

@media (max-width: 796px) {
  .page-header { flex-direction: column; align-items: stretch; }
  .btn-primary { width: 100%; }
}
</style>