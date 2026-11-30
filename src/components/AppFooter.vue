<template>
  <footer class="app-footer">
    <p>Bibliothèque municipale Biblio+ — ouvert du mardi au samedi, 9h–18h</p>
    <p><RouterLink to="/contact">Nous contacter</RouterLink></p>
  </footer>
</template>

<style scoped>
.app-footer { padding: var(--space-4) var(--space-6); text-align: center;
  background: var(--color-text); color: var(--color-primary-contrast); }
.app-footer p { margin: var(--space-2) 0; }
.app-footer a { color: inherit; }
</style>
