<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useBooks } from '@/composables/useBooks'
import { useFavoritesStore } from '@/stores/favorites'
import SearchBar from '@/components/SearchBar.vue'
import BookCarousel from '@/components/BookCarousel.vue'
import BaseButton from '@/components/BaseButton.vue'

const router = useRouter()
const { books, loading, error, load } = useBooks()
const favorites = useFavoritesStore()
const query = ref('')
onMounted(load)

const categories = computed(() => [...new Set(books.value.map(b => b.category))])
const availableCount = computed(() => books.value.filter(b => b.available).length)

function goSearch() {
  const q = query.value.trim()
  router.push({ name: 'catalogue', query: q ? { q } : {} })
}
</script>

<template>
  <section class="hero" aria-labelledby="titre-accueil">
    <h1 id="titre-accueil">Bienvenue à la bibliothèque</h1>
    <p class="hero__lead">
      Trouvez un livre par titre ou auteur et vérifiez s'il est disponible.
    </p>
    <SearchBar v-model="query" @search="goSearch" />
    <ul v-if="categories.length" class="hero__chips" aria-label="Parcourir par catégorie">
      <li v-for="c in categories" :key="c">
        <RouterLink class="chip" :to="{ name: 'catalogue', query: { category: c } }">{{ c }}</RouterLink>
      </li>
    </ul>
    <p v-if="books.length" class="hero__stats">
      {{ books.length }} livres au catalogue · {{ availableCount }} disponibles
    </p>
  </section>

  <p v-if="loading" role="status">Chargement…</p>
  <div v-else-if="error" role="alert">
    <p>{{ error }}</p>
    <button type="button" @click="load">Réessayer</button>
  </div>
  <section v-else-if="books.length" aria-labelledby="coeur">
    <h2 id="coeur">Coups de cœur</h2>
    <BookCarousel :items="books.slice(0, 8)" :favorites="favorites.ids"
      @toggle-favorite="favorites.toggle" />
    <p class="more"><BaseButton to="/catalogue">Voir tout le catalogue</BaseButton></p>
  </section>
</template>

<style scoped>
.hero { background: var(--color-primary); color: var(--color-primary-contrast);
  border-radius: var(--radius); padding: var(--space-6); margin-bottom: var(--space-6); }
.hero h1 { color: inherit; margin-bottom: var(--space-2); }
.hero__lead { margin: 0 0 var(--space-4); font-size: var(--fs-300); }
.hero__chips { display: flex; flex-wrap: wrap; gap: var(--space-2); list-style: none;
  margin: var(--space-4) 0 0; padding: 0; }
.chip { display: inline-flex; align-items: center; min-height: 44px; padding: 0 var(--space-4);
  border: 2px solid currentColor; border-radius: 999px; color: inherit; text-decoration: none; }
.chip:hover { background: var(--color-primary-contrast); color: var(--color-primary); }
.hero__stats { margin: var(--space-4) 0 0; }
.more { text-align: center; margin-top: var(--space-4); }
</style>
