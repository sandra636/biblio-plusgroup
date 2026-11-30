<script setup>
import { ref } from 'vue'
import { useFavoritesStore } from '@/stores/favorites'
import NavDropdown from './NavDropdown.vue'

const favorites = useFavoritesStore()
const menuOpen = ref(false)
</script>

<template>
  <header class="app-header">
    <RouterLink to="/" class="app-header__logo">Biblio+</RouterLink>
    <button class="nav__toggle" type="button" aria-controls="main-nav"
      :aria-expanded="menuOpen" @click="menuOpen = !menuOpen">Menu</button>
    <nav id="main-nav" class="nav" :class="{ 'is-open': menuOpen }"
      aria-label="Navigation principale">
      <ul class="app-header__nav" @click="menuOpen = false">
        <li><RouterLink to="/">Accueil</RouterLink></li>
        <li><RouterLink to="/catalogue">Catalogue</RouterLink></li>
        <NavDropdown />
        <li><RouterLink to="/contact">Contact</RouterLink></li>
        <li>
          <RouterLink to="/favoris">
            Favoris
            <span class="badge" aria-label="nombre de favoris">{{ favorites.count }}</span>
          </RouterLink>
        </li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
.app-header { display: flex; flex-wrap: wrap; justify-content: space-between;
  align-items: center; gap: var(--space-2); padding: var(--space-4) var(--space-6);
  background: var(--color-primary); color: var(--color-primary-contrast); }
.app-header a { color: inherit; text-decoration: none; }
.app-header__logo { font-weight: 700; font-size: var(--fs-300); }
.app-header__nav { display: flex; flex-direction: column; gap: var(--space-4);
  list-style: none; margin: 0; padding: 0; }
.app-header__nav a.router-link-active { font-weight: 700; border-bottom: 2px solid currentColor; }
.badge { display: inline-block; min-width: 1.5rem; padding: 0 0.4rem; border-radius: 1rem;
  background: var(--color-primary-contrast); color: var(--color-primary);
  text-align: center; font-size: 0.875rem; }
.nav { display: none; width: 100%; }
.nav.is-open { display: block; }
.nav__toggle { min-height: 44px; min-width: 44px; background: transparent;
  color: inherit; border: 1px solid currentColor; border-radius: var(--radius); }
@media (min-width: 64em) {
  .nav { display: block; width: auto; }
  .nav__toggle { display: none; }
  .app-header__nav { flex-direction: row; align-items: center; }
}
</style>
