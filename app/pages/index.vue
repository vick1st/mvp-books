<template>
  <main class="container home-page">
    <section class="hero-section">
      <h1 class="hero-title">Explore nosso acervo</h1>
      <SearchBar v-model="searchQuery" class="main-search" />
      <CategoryTabs 
        :categories="categories" 
        v-model="activeCategory" 
        class="main-categories"
      />
    </section>

    <section class="books-section">
      <div class="section-header">
        <h2>{{ activeCategory ? `Livros de ${activeCategory}` : 'Livros em destaque' }}</h2>
      </div>
      
      <div v-if="pending" class="loading">Carregando livros...</div>
      
      <div v-else-if="filteredBooks.length === 0" class="empty-state">
        Nenhum livro encontrado.
      </div>
      
      <div v-else class="books-grid">
        <BookCard 
          v-for="book in filteredBooks" 
          :key="book.path" 
          :book="book" 
        />
      </div>
    </section>
  </main>
</template>

<script setup>
const searchQuery = ref('')
const activeCategory = ref('')
const categories = ['Produtividade', 'Negócios', 'Tecnologia', 'Clássicos', 'Infanto-Juvenil']

const { data: books, pending } = await useAsyncData('books', () => queryCollection('books').all())

const filteredBooks = computed(() => {
  if (!books.value) return []
  return books.value.filter(book => {
    const searchMatch = book.title.toLowerCase().includes(searchQuery.value.toLowerCase()) || 
                        (book.subtitle && book.subtitle.toLowerCase().includes(searchQuery.value.toLowerCase()))
    const categoryMatch = activeCategory.value === '' || book.category === activeCategory.value
    return searchMatch && categoryMatch
  })
})
</script>

<style scoped>
.home-page {
  padding-top: 40px;
  padding-bottom: 60px;
}
.hero-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin-bottom: 60px;
}
.hero-title {
  font-size: 2.5rem;
  margin-bottom: 30px;
  background: linear-gradient(90deg, #fff, var(--text-main));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.main-search {
  margin-bottom: 30px;
}
.main-categories {
  justify-content: center;
}
.section-header {
  margin-bottom: 30px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--border-color);
}
.books-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 24px;
}
.loading, .empty-state {
  text-align: center;
  padding: 40px;
  color: var(--text-main);
  background: rgba(0,0,0,0.2);
  border-radius: var(--radius-md);
}
</style>
