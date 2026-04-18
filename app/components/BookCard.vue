<template>
  <div class="book-card glass-card">
    <div class="cover-wrapper">
      <img :src="book.cover_image || 'https://via.placeholder.com/150x220'" :alt="book.title" class="book-cover" />
    </div>
    <div class="book-info">
      <h3 class="book-title">{{ book.title }}</h3>
      <p class="book-price">{{ book.price }}</p>
      <ButtonCta :to="book.path" class="full-width view-link">Ver livro</ButtonCta>
    </div>
  </div>
</template>

<script setup>
defineProps({
  book: { type: Object, required: true }
})
</script>

<style scoped>
.book-card {
  display: flex;
  flex-direction: column;
  padding: 16px;
  gap: 16px;
  height: 100%;
}
.cover-wrapper {
  width: 100%;
  aspect-ratio: 2 / 3;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0,0,0,0.2);
  border-radius: var(--radius-sm);
  overflow: hidden;
}
.book-cover {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: var(--transition);
}
.book-card:hover .book-cover {
  transform: scale(1.05);
}
.book-info {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}
.book-title {
  font-size: 1.1rem;
  margin-bottom: 8px;
}
.book-price {
  font-weight: 600;
  color: var(--accent-color);
  margin-bottom: 16px;
  font-size: 1.2rem;
}
.view-link {
  margin-top: auto;
}
.full-width {
  width: 100%;
}
</style>
