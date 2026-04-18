<template>
  <div class="search-bar">
    <input 
      type="text" 
      class="input-field" 
      placeholder="Buscar livro __________________" 
      :value="modelValue"
      @input="$emit('update:modelValue', $event.target.value)"
    />
    <span class="icon">🔍</span>
  </div>
</template>

<script setup>
defineProps(['modelValue'])
defineEmits(['update:modelValue'])
</script>

<style scoped>
.search-bar {
  position: relative;
  max-width: 500px;
  width: 100%;
}
.icon {
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-main);
  pointer-events: none;
}
</style>
