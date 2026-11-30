<script setup>
import { ref } from 'vue'
import BookCard from '@/components/BookCard.vue'

defineProps({
  items: { type: Array, required: true },
  favorites: { type: Array, default: () => [] },
})
defineEmits(['toggle-favorite'])

const track = ref(null)

function scroll(direction) {
  const el = track.value
  if (!el) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' })
}
</script>

<template>
  <section class="carousel" aria-roledescription="carrousel" aria-label="Coups de cœur">
    <button type="button" class="carousel__btn" aria-label="Livres précédents"
      @click="scroll(-1)">‹</button>
    <ul ref="track" class="carousel__track" tabindex="0"
      aria-label="Liste de livres, défilement horizontal"
      @keydown.left.prevent="scroll(-1)" @keydown.right.prevent="scroll(1)">
      <li v-for="book in items" :key="book.id" class="carousel__item">
        <BookCard :book="book" :favorite="favorites.includes(book.id)"
          @toggle-favorite="$emit('toggle-favorite', $event)" />
      </li>
    </ul>
    <button type="button" class="carousel__btn" aria-label="Livres suivants"
      @click="scroll(1)">›</button>
  </section>
</template>

<style scoped>
.carousel { display: grid; grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center; gap: var(--space-2); }
.carousel__track { display: flex; gap: var(--space-4); margin: 0; padding: var(--space-2);
  list-style: none; overflow-x: auto; scroll-snap-type: x mandatory; }
.carousel__item { flex: 0 0 15rem; scroll-snap-align: start; }
.carousel__btn { min-height: 44px; min-width: 44px; font-size: 1.5rem;
  background: var(--color-primary); color: var(--color-primary-contrast);
  border: 0; border-radius: var(--radius); cursor: pointer; }
</style>
