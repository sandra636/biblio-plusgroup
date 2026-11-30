<script setup>
import { computed, onMounted } from 'vue'
import { useBooks } from '@/composables/useBooks'
import { useFavoritesStore } from '@/stores/favorites'
import BookList from '@/components/BookList.vue'

const { books, loading, error, load } = useBooks()
const favorites = useFavoritesStore()
onMounted(load)

const list = computed(() =>
  books.value.filter(b => favorites.has(b.id)))
</script>

<template>
  <h1>Mes favoris</h1>
  <p v-if="loading" role="status">Chargement…</p>
  <p v-else-if="error" role="alert">{{ error }}</p>
  <p v-else-if="!list.length">Aucun favori pour le moment.</p>
  <BookList v-else :books="list" :favorites="favorites.ids"
    @toggle-favorite="favorites.toggle" />
</template>
