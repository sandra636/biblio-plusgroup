<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useBooks } from '@/composables/useBooks'
import { useReservationsStore } from '@/stores/reservations'
import { useFavoritesStore } from '@/stores/favorites'
import BaseButton from '@/components/BaseButton.vue'
import BaseModal from '@/components/BaseModal.vue'

const props = defineProps({ id: String })
const router = useRouter()
const { books, loading, load } = useBooks()
const reservations = useReservationsStore()
const favorites = useFavoritesStore()

const book = computed(() =>
  books.value.find(b => b.id === Number(props.id)))

onMounted(async () => {
  await load()
  if (!book.value) router.replace({ name: 'not-found' })
})

const open = ref(false)
const sent = ref(false)
const form = reactive({ name: '', email: '', date: '' })
const touched = reactive({ name: false, email: false, date: false })
const errors = computed(() => ({
  name: form.name.trim().length < 2 ? 'Votre nom est requis.' : '',
  email: /^\S+@\S+\.\S+$/.test(form.email) ? '' : 'Adresse e-mail invalide.',
  date: form.date ? '' : 'Choisissez une date de retrait.',
}))
const isValid = computed(() => Object.values(errors.value).every(e => !e))

function submit() {
  Object.keys(touched).forEach(k => (touched[k] = true))
  if (!isValid.value) return
  reservations.add({ bookId: book.value.id, name: form.name, email: form.email, pickupDate: form.date })
  sent.value = true
  open.value = false
}
</script>

<template>
  <p v-if="loading" role="status">Chargement…</p>
  <article v-else-if="book" class="book">
    <div class="book__info">
      <p class="book__category">{{ book.category }}</p>
      <h1>{{ book.title }}</h1>
      <p class="book__meta">{{ book.author }} · {{ book.year }}</p>
      <p class="book__summary">{{ book.summary }}</p>
      <p class="book__status" :class="{ 'book__status--off': !book.available }">
        {{ book.available ? 'Disponible' : 'Emprunté' }}
      </p>
      <p v-if="sent" role="status">Réservation enregistrée. Merci !</p>
      <div class="book__actions">
        <BaseButton :disabled="!book.available" @click="open = true">Réserver</BaseButton>
        <BaseButton variant="ghost" :aria-pressed="favorites.has(book.id)"
          @click="favorites.toggle(book.id)">
          {{ favorites.has(book.id) ? '★ Retirer des favoris' : '☆ Ajouter aux favoris' }}
        </BaseButton>
        <BaseButton variant="ghost" to="/catalogue">← Retour au catalogue</BaseButton>
      </div>
    </div>
    <img class="book__cover" :src="book.cover" width="200" height="300"
      :alt="'Couverture de ' + book.title" />

    <BaseModal :open="open" title="Réserver ce livre" @close="open = false">
      <form novalidate @submit.prevent="submit">
        <div class="field">
          <label for="r-name">Nom</label>
          <input id="r-name" v-model="form.name" @blur="touched.name = true"
            :aria-invalid="touched.name && !!errors.name" aria-describedby="r-name-err" />
          <p id="r-name-err" class="field__error" v-if="touched.name && errors.name">{{ errors.name }}</p>
        </div>
        <div class="field">
          <label for="r-email">E-mail</label>
          <input id="r-email" v-model="form.email" type="email" @blur="touched.email = true"
            :aria-invalid="touched.email && !!errors.email" aria-describedby="r-email-err" />
          <p id="r-email-err" class="field__error" v-if="touched.email && errors.email">{{ errors.email }}</p>
        </div>
        <div class="field">
          <label for="r-date">Date de retrait</label>
          <input id="r-date" v-model="form.date" type="date" @blur="touched.date = true"
            :aria-invalid="touched.date && !!errors.date" aria-describedby="r-date-err" />
          <p id="r-date-err" class="field__error" v-if="touched.date && errors.date">{{ errors.date }}</p>
        </div>
        <BaseButton type="submit">Confirmer</BaseButton>
      </form>
    </BaseModal>
  </article>
</template>

<style scoped>
.book { display: grid; gap: var(--space-6); }
.book__cover { order: -1; justify-self: center; width: min(14rem, 70%);
  aspect-ratio: 2 / 3; object-fit: cover; border-radius: var(--radius);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.2); }
.book__category { margin: 0; text-transform: uppercase; letter-spacing: 0.05em;
  font-size: 0.875rem; color: var(--color-primary); font-weight: 600; }
.book__meta { font-size: var(--fs-300); }
.book__summary { max-width: 40rem; }
.book__status { font-weight: 700; color: var(--color-primary); }
.book__status--off { color: var(--color-danger); }
.book__actions { display: flex; flex-wrap: wrap; gap: var(--space-2); }
@media (min-width: 48em) {
  .book { grid-template-columns: minmax(0, 1fr) 18rem; align-items: start; }
  .book__cover { order: 0; width: 100%; }
}
</style>
