<template>
  <div class="category-tabs">
    <button 
      class="tab-btn"
      :class="{ active: modelValue === '' }"
      @click="$emit('update:modelValue', '')"
    >
      Todos
    </button>
    <button 
      v-for="cat in categories" 
      :key="cat"
      class="tab-btn"
      :class="{ active: modelValue === cat }"
      @click="$emit('update:modelValue', cat)"
    >
      {{ cat }}
    </button>
  </div>
</template>

<script setup>
defineProps({
  categories: { type: Array, required: true },
  modelValue: { type: String, required: true }
})
defineEmits(['update:modelValue'])
</script>

<style scoped>
.category-tabs {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
.tab-btn {
  background: var(--surface-color);
  border: 1px solid var(--border-color);
  color: var(--text-main);
  padding: 8px 16px;
  border-radius: 20px;
  cursor: pointer;
  transition: var(--transition);
  font-weight: 500;
}
.tab-btn:hover {
  background: var(--surface-hover);
}
.tab-btn.active {
  background: var(--primary-color);
  color: #fff;
  border-color: var(--primary-color);
}
</style>
