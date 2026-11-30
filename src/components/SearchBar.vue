<script setup>
import BaseButton from './BaseButton.vue'

const model = defineModel({ type: String, default: '' })
const emit = defineEmits(['search'])
</script>

<template>
  <form class="search" role="search" @submit.prevent="emit('search', model)">
    <label for="q" class="sr-only">Rechercher un livre</label>
    <input id="q" v-model="model" type="search" placeholder="Titre, auteur…" />
    <BaseButton type="submit" variant="light">Rechercher</BaseButton>
  </form>
</template>

<style scoped>
.search { display: flex; flex-wrap: wrap; gap: var(--space-2); }
.search input { flex: 1 1 14rem; max-width: 28rem; }
</style>