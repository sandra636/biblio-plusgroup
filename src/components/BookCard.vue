<script setup>
defineProps({
  book: { type: Object, required: true },
  favorite: { type: Boolean, default: false },
})
const emit = defineEmits(['toggle-favorite'])
</script>

<template>
  <article class="book-card">
    <img class="book-card__cover" :src="book.cover" width="200" height="300"
      :alt="'Couverture de ' + book.title" loading="lazy" />
    <div class="book-card__body">
      <h3 class="book-card__title">
        <RouterLink :to="{ name: 'book', params: { id: book.id } }">
          {{ book.title }}
        </RouterLink>
      </h3>
      <p class="book-card__author">{{ book.author }}</p>
      <p class="book-card__status"
        :class="{ 'book-card__status--off': !book.available }">
        {{ book.available ? 'Disponible' : 'Emprunté' }}
      </p>
      <button class="book-card__fav" type="button"
        :aria-pressed="favorite"
        @click="emit('toggle-favorite', book.id)">
        {{ favorite ? '★ Retirer des favoris' : '☆ Ajouter aux favoris' }}
      </button>
      <slot name="actions" />
    </div>
  </article>
</template>

<style scoped>
.book-card { background: var(--color-surface); border-radius: var(--radius);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.15); overflow: hidden; height: 100%; }
.book-card__cover { display: block; width: 100%; aspect-ratio: 2 / 3;
  object-fit: cover; border-radius: var(--radius) var(--radius) 0 0; }
.book-card__body { padding: var(--space-4); }
.book-card__title { font-size: var(--fs-300); margin: 0 0 var(--space-2); }
.book-card__author { margin: 0; }
.book-card__status { font-weight: 600; }
.book-card__status--off { color: var(--color-danger); }
.book-card__fav { min-height: 44px; padding: var(--space-2) var(--space-4);
  background: var(--color-surface); border: 1px solid var(--color-primary);
  color: var(--color-primary); border-radius: var(--radius); cursor: pointer; }
.book-card__fav[aria-pressed='true'] { background: var(--color-primary); color: var(--color-primary-contrast); }
</style>
