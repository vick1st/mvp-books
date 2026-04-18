<template>
  <main class="container product-page">
    <div v-if="pending" class="loading">Carregando livro...</div>
    <div v-else-if="!book" class="error">
      <h1>Livro não encontrado</h1>
      <NuxtLink to="/">Voltar para a página inicial</NuxtLink>
    </div>
    
    <div v-else class="book-grid">
      <!-- Left Column: Cover -->
      <div class="book-cover-col">
        <div class="glass-card cover-wrapper">
          <img :src="book.cover_image || 'https://via.placeholder.com/400x600'" :alt="book.title" class="main-cover" />
        </div>
      </div>

      <!-- Right Column: Details -->
      <div class="book-details-col">
        <h1 class="book-title">{{ book.title }}</h1>
        <p class="book-subtitle" v-if="book.subtitle">{{ book.subtitle }}</p>
        
        <div class="price-section">
          <h2>{{ book.price }}</h2>
        </div>

        <ul class="benefits-list" v-if="book.benefits && book.benefits.length">
          <li v-for="benefit in book.benefits" :key="benefit">
            <span class="check-icon">✔</span> {{ benefit }}
          </li>
        </ul>

        <ButtonCta 
          class="buy-button" 
          :href="book.amazon_link || '#'"
        >
          COMPRAR AGORA
        </ButtonCta>

        <hr class="divider" />

        <section class="learning-section">
          <h3>O que você vai aprender:</h3>
          <div class="markdown-body">
            <ContentRenderer v-if="book" :value="book" />
          </div>
        </section>

        <hr class="divider" v-if="book.reviews" />

        <section class="reviews-section" v-if="book.reviews">
          <h3>Avaliações</h3>
          <div class="review-stars">
            <span class="stars">★★★★★</span>
            <span class="rating">{{ book.reviews.rating }} / 5</span>
          </div>
          <blockquote class="review-quote">"{{ book.reviews.quote }}"</blockquote>
        </section>
      </div>
    </div>
  </main>
</template>

<script setup>
const route = useRoute()

const { data: book, pending } = await useAsyncData(`book-${route.path}`, () => {
  return queryCollection('books').path(route.path).first()
})
</script>

<style scoped>
.product-page {
  padding-top: 40px;
  padding-bottom: 60px;
}
.book-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
}
@media(min-width: 768px) {
  .book-grid {
    grid-template-columns: 1fr 1.5fr;
  }
}

.book-cover-col {
  display: flex;
  flex-direction: column;
}
.cover-wrapper {
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.main-cover {
  width: 100%;
  border-radius: var(--radius-sm);
  box-shadow: 0 4px 20px rgba(0,0,0,0.5);
  object-fit: cover;
}

.book-details-col {
  display: flex;
  flex-direction: column;
}
.book-title {
  font-size: 2.5rem;
  margin-bottom: 8px;
}
.book-subtitle {
  font-size: 1.2rem;
  color: var(--text-main);
  margin-bottom: 24px;
}
.price-section h2 {
  font-size: 2.2rem;
  color: var(--accent-color);
  margin-bottom: 24px;
}
.benefits-list {
  margin-bottom: 32px;
}
.benefits-list li {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
  font-size: 1.1rem;
}
.check-icon {
  color: var(--accent-color);
  font-weight: bold;
}
.buy-button {
  font-size: 1.2rem;
  padding: 16px 32px;
  width: 100%;
  max-width: 400px;
}

.divider {
  border: none;
  border-top: 1px solid var(--border-color);
  margin: 40px 0;
}

.learning-section h3 {
  margin-bottom: 20px;
  font-size: 1.5rem;
}
.markdown-body {
  color: var(--text-light);
  line-height: 1.8;
}
.markdown-body :deep(h1),
.markdown-body :deep(h2),
.markdown-body :deep(h3) {
  margin-top: 24px;
  margin-bottom: 16px;
}
.markdown-body :deep(ul) {
  list-style-type: disc;
  padding-left: 20px;
  margin-bottom: 16px;
}
.markdown-body :deep(p) {
  margin-bottom: 16px;
}

.reviews-section h3 {
  margin-bottom: 16px;
}
.review-stars {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
  font-size: 1.2rem;
}
.stars {
  color: #fbbf24;
}
.review-quote {
  font-style: italic;
  color: var(--text-main);
  border-left: 4px solid var(--primary-color);
  padding-left: 16px;
  font-size: 1.1rem;
}
</style>
