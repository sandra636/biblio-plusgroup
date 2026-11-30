<script setup>
defineProps({
  variant: { type: String, default: 'primary' }, // primary | ghost | light
  to: { type: [String, Object], default: null }, // lien interne si renseigné
})
</script>

<template>
  <component :is="to ? 'RouterLink' : 'button'" :to="to"
    :class="['btn', 'btn--' + variant]">
    <slot />
  </component>
</template>

<style scoped>
.btn { display: inline-flex; align-items: center; justify-content: center;
  min-height: 44px; min-width: 44px; padding: var(--space-2) var(--space-4);
  border-radius: var(--radius); border: 2px solid var(--color-primary);
  font-size: var(--fs-400); cursor: pointer; text-decoration: none; }
.btn--primary { background: var(--color-primary); color: var(--color-primary-contrast); }
.btn--ghost { background: transparent; color: var(--color-primary); }
/* pour les fonds colorés (ex. bandeau d'accueil vert) */
.btn--light { background: var(--color-surface); color: var(--color-primary);
  border-color: var(--color-surface); font-weight: 600; }
.btn:disabled { opacity: 0.5; cursor: not-allowed; }
</style>