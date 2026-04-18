<template>
  <header class="app-header glass">
    <div class="container header-content">
      <NuxtLink to="/" class="logo">READLY BOOKS</NuxtLink>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: 100;
  border-radius: 0;
  border-left: none;
  border-right: none;
  border-top: none;
}
.header-content {
  display: flex;
  align-items: center;
  height: 70px;
}
.logo {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primary-color);
  letter-spacing: 2px;
}
</style>
