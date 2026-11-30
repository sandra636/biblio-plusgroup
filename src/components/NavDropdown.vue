<script setup>
import { ref } from 'vue'
const open = ref(false)
</script>

<template>
  <li class="nav__item" @mouseenter="open = true" @mouseleave="open = false"
    @keydown.esc="open = false">
    <button type="button" aria-haspopup="true" :aria-expanded="open"
      @click="open = !open">
      Services
    </button>
    <Transition name="fade">
      <ul v-if="open" class="nav__submenu">
        <li><RouterLink to="/catalogue">Catalogue</RouterLink></li>
        <li><RouterLink to="/contact">Contact</RouterLink></li>
      </ul>
    </Transition>
  </li>
</template>

<style scoped>
.nav__item { position: relative; }
.nav__item > button { background: none; border: 0; color: inherit; cursor: pointer;
  padding: 0; min-height: 44px; }
.nav__submenu { position: absolute; top: 100%; left: 0; z-index: 50; min-width: 10rem;
  margin: 0; padding: var(--space-2); list-style: none;
  background: var(--color-surface); border-radius: var(--radius);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2); }
.nav__submenu a { display: block; padding: var(--space-2); color: var(--color-text);
  text-decoration: none; }
</style>
