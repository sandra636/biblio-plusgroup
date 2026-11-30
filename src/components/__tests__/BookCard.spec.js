import { describe, it, expect } from 'vitest'
import { mount, RouterLinkStub } from '@vue/test-utils'
import BookCard from '../BookCard.vue'

const book = { id: 1, title: 'Germinal', author: 'Zola',
  available: true, cover: '/covers/germinal.jpg' }
const global = { stubs: { RouterLink: RouterLinkStub } }

describe('BookCard', () => {
  it('affiche le titre et le statut', () => {
    const wrapper = mount(BookCard, { props: { book }, global })
    expect(wrapper.text()).toContain('Germinal')
    expect(wrapper.text()).toContain('Disponible')
  })

  it('émet toggle-favorite au clic', async () => {
    const wrapper = mount(BookCard, { props: { book }, global })
    await wrapper.get('button').trigger('click')
    expect(wrapper.emitted('toggle-favorite')[0]).toEqual([1])
  })
})
