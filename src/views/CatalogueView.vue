<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useBooks } from '@/composables/useBooks'
import { useDebounce } from '@/composables/useDebounce'
import { useFavoritesStore } from '@/stores/favorites'
import BookList from '@/components/BookList.vue'

const { books, loading, error, load } = useBooks()
const favorites = useFavoritesStore()
const route = useRoute()
onMounted(load)

const rawQuery = ref(String(route.query.q ?? ''))
const query = useDebounce(rawQuery, 300)
const category = ref(String(route.query.category ?? ''))
const sort = ref('title')
const page = ref(1)
const PER_PAGE = 8

const categories = computed(() =>
  [...new Set(books.value.map(b => b.category))])

const filtered = computed(() =>
  books.value
    .filter(b => !category.value || b.category === category.value)
    .filter(b => (b.title + ' ' + b.author).toLowerCase()
      .includes(query.value.trim().toLowerCase()))
    .sort((a, b) => a[sort.value] > b[sort.value] ? 1 : -1)
)
const pageCount = computed(() => Math.ceil(filtered.value.length / PER_PAGE))
const visible = computed(() =>
  filtered.value.slice((page.value - 1) * PER_PAGE, page.value * PER_PAGE)
)
watch([query, category, sort], () => (page.value = 1)) // retour page 1
watch(() => route.query, (q) => {
  rawQuery.value = String(q.q ?? '')
  category.value = String(q.category ?? '')
})
</script>

<template>
  <h1>Catalogue</h1>
  <div class="controls">
    <input v-model="rawQuery" type="search" aria-label="Rechercher" placeholder="Titre, auteur…" />
    <select v-model="category" aria-label="Catégorie">
      <option value="">Toutes</option>
      <option v-for="c in categories" :key="c">{{ c }}</option>
    </select>
    <select v-model="sort" aria-label="Trier par">
      <option value="title">Titre</option>
      <option value="year">Année</option>
    </select>
  </div>
  <p v-if="loading" role="status">Chargement…</p>
  <div v-else-if="error" role="alert">
    <p>{{ error }}</p>
    <button type="button" @click="load">Réessayer</button>
  </div>
  <p v-else-if="!filtered.length">Aucun résultat.</p>
  <BookList v-else :books="visible" :favorites="favorites.ids"
    @toggle-favorite="favorites.toggle" />
  <nav v-if="!loading && !error && filtered.length" class="pagination" aria-label="Pagination">
    <button type="button" :disabled="page === 1" @click="page--">Précédent</button>
    <span>Page {{ page }} / {{ pageCount }}</span>
    <button type="button" :disabled="page === pageCount" @click="page++">Suivant</button>
  </nav>
</template>
