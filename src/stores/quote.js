import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'

const STORAGE_KEY = 'cottage3d-quote'

export const useQuoteStore = defineStore('quote', () => {
  const items = ref([])

  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) items.value = JSON.parse(saved)
  } catch {
    items.value = []
  }

  const totalItems = computed(() => items.value.reduce((total, item) => total + item.quantity, 0))

  function add(product, quantity = 1) {
    const existing = items.value.find((item) => item.id === product.id)
    if (existing) {
      existing.quantity += quantity
      return
    }

    items.value.push({
      id: product.id,
      slug: product.slug,
      name: product.name,
      image: product.image,
      quantity,
    })
  }

  function setQuantity(id, quantity) {
    const item = items.value.find((current) => current.id === id)
    if (!item) return
    if (quantity <= 0) {
      remove(id)
      return
    }
    item.quantity = quantity
  }

  function remove(id) {
    items.value = items.value.filter((item) => item.id !== id)
  }

  function clear() {
    items.value = []
  }

  watch(
    items,
    (value) => localStorage.setItem(STORAGE_KEY, JSON.stringify(value)),
    { deep: true },
  )

  return { items, totalItems, add, setQuantity, remove, clear }
})
