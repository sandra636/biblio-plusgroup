<script setup>
import { ref, watch, nextTick } from 'vue'

const props = defineProps({ open: Boolean, title: String })
const emit = defineEmits(['close'])
const dialog = ref(null)

watch(() => props.open, async (isOpen) => {
  if (isOpen) { await nextTick(); dialog.value?.focus() }
})
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="open" class="modal" @click.self="emit('close')"
        @keydown.esc="emit('close')">
        <div ref="dialog" class="modal__dialog" role="dialog" aria-modal="true"
          aria-labelledby="modal-title" tabindex="-1">
          <h2 id="modal-title">{{ title }}</h2>
          <slot />
          <button type="button" @click="emit('close')">Fermer</button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style>
.fade-enter-active, .fade-leave-active { transition: opacity .25s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>

<style>
.modal {
  position: fixed; inset: 0; z-index: 100;
  display: grid; place-items: center;
  background: rgba(0, 0, 0, .5);
}
.modal__dialog {
  width: 90%; max-width: 28rem;
  padding: var(--space-6);
  background: var(--color-surface);
  border-radius: var(--radius);
}
</style>
