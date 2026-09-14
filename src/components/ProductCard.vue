<script setup>
import { computed } from 'vue'
import { ArrowUpRight, Plus } from '@lucide/vue'
import { AnimatePresence, motion } from 'motion-v'
import { useQuoteStore } from '../stores/quote'
import AnimatedNumber from './AnimatedNumber.vue'
import { flyProductToBasket } from '../utils/basketAnimation'

const props = defineProps({ product: { type: Object, required: true } })
const quote = useQuoteStore()

const quantityInQuote = computed(() => quote.items.find((item) => item.id === props.product.id)?.quantity || 0)

function addToQuote(event) {
  const card = event.currentTarget.closest('.product-card')
  const image = card?.querySelector('.product-media img')
  quote.add(props.product)
  requestAnimationFrame(() => flyProductToBasket(image))
}
</script>

<template>
  <motion.article
    class="product-card"
    layout
    :initial="{ opacity: 0, scale: 0.97, y: 14 }"
    :animate="{ opacity: 1, scale: 1, y: 0 }"
    :exit="{ opacity: 0, scale: 0.96, y: -8 }"
    :transition="{ layout: { duration: 0.42, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 0.24 }, scale: { duration: 0.3 }, y: { duration: 0.3 } }"
  >
    <RouterLink :to="`/produto/${product.slug}`" class="product-media" data-cursor-target>
      <img :src="product.image" :alt="product.name" loading="lazy" />
      <span class="product-category">{{ product.category }}</span>
      <span class="media-arrow"><ArrowUpRight :size="19" /></span>
    </RouterLink>
    <div class="product-info">
      <div>
        <p class="product-eyebrow">{{ product.eyebrow }}</p>
        <RouterLink :to="`/produto/${product.slug}`" class="product-name">{{ product.name }}</RouterLink>
        <span class="product-price">{{ product.priceLabel }}</span>
      </div>
      <motion.button
        class="add-quote"
        type="button"
        :class="{ 'has-quantity': quantityInQuote > 0 }"
        :aria-label="`Adicionar ${product.name} ao orçamento`"
        :whileTap="{ scale: 0.84 }"
        :whileHover="{ scale: 1.06 }"
        @click="addToQuote"
      >
        <AnimatePresence mode="popLayout" :initial="false">
          <motion.span v-if="!quantityInQuote" key="plus" :initial="{ opacity: 0, scale: 0.7 }" :animate="{ opacity: 1, scale: 1 }" :exit="{ opacity: 0, scale: 0.7 }">
            <Plus :size="20" />
          </motion.span>
          <motion.span v-else key="count" class="card-number-counter" :initial="{ opacity: 0, scale: 0.7 }" :animate="{ opacity: 1, scale: 1 }" :exit="{ opacity: 0, scale: 0.7 }">
            <AnimatedNumber :value="quantityInQuote" min-width="1.4ch" />
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </div>
  </motion.article>
</template>
