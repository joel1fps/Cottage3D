<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Search, ShoppingBag, ChevronDown, ArrowRight, ArrowUpRight } from '@lucide/vue'
import { AnimatePresence, LayoutGroup, motion } from 'motion-v'
import logo from '../assets/cottage3d-logo.png'
import { useQuoteStore } from '../stores/quote'
import AnimatedNumber from './AnimatedNumber.vue'
import { products } from '../data/products'

const open = ref(false)
const megaOpen = ref(false)
let closeTimer

const route = useRoute()
const quote = useQuoteStore()

const links = [
  ['Personalizados', '/personalizados'],
  ['Sobre', '/sobre'],
  ['Contato', '/contato'],
]
const mobileLinks = [
  ['Cottage 3D', '/'],
  ['Catálogo', '/catalogo'],
  ...links,
  ['Orçamento', '/orcamento'],
]

const featured = products.find((product) => product.id === 'charizard')
const activeMobilePath = computed(() => {
  if (route.path.startsWith('/produto/')) return '/catalogo'
  return mobileLinks.find(([, href]) => href !== '/' && route.path.startsWith(href))?.[1] || '/'
})

function openMega() {
  window.clearTimeout(closeTimer)
  megaOpen.value = true
}

function scheduleCloseMega() {
  closeTimer = window.setTimeout(() => {
    megaOpen.value = false
  }, 140)
}

function closeMenus() {
  open.value = false
  megaOpen.value = false
}

function selectMobileLink() {
  // Give the shared layout highlight a brief moment to glide to the selected tab
  // before the compact mobile sheet closes.
  window.setTimeout(() => {
    open.value = false
  }, 170)
}

watch(open, (isOpen) => {
  document.documentElement.classList.toggle('mobile-menu-open', isOpen)
})

onBeforeUnmount(() => {
  document.documentElement.classList.remove('mobile-menu-open')
})
</script>

<template>
  <header class="site-header">
    <div class="container header-inner">
      <a href="/" class="brand" aria-label="Cottage 3D — recarregar início" @click="closeMenus">
        <img :src="logo" alt="Cottage 3D" class="brand-logo" />
        <span class="brand-wordmark">COTTAGE 3D</span>
      </a>

      <nav class="desktop-nav" aria-label="Principal">
        <div class="catalog-nav-trigger" @mouseenter="openMega" @mouseleave="scheduleCloseMega">
          <RouterLink
            to="/catalogo"
            :class="{ active: route.path.startsWith('/catalogo') || route.path.startsWith('/produto/') }"
            @focus="openMega"
            @click="megaOpen = false"
          >
            Catálogo <ChevronDown :size="14" :class="['nav-chevron', { rotated: megaOpen }]" />
          </RouterLink>
        </div>

        <RouterLink
          v-for="([label, href]) in links"
          :key="href"
          :to="href"
          :class="{ active: route.path.startsWith(href) }"
          @mouseenter="megaOpen = false"
        >
          {{ label }}
        </RouterLink>
      </nav>

      <div class="header-actions">
        <RouterLink to="/catalogo" class="icon-button desktop-only" aria-label="Buscar no catálogo" @mouseenter="megaOpen = false">
          <Search :size="18" />
        </RouterLink>
        <RouterLink to="/orcamento" class="quote-button" data-basket-target aria-label="Abrir orçamento" @mouseenter="megaOpen = false">
          <ShoppingBag :size="18" />
          <span class="desktop-only">Orçamento</span>
          <span v-if="quote.totalItems" class="quote-count"><AnimatedNumber :value="quote.totalItems" /></span>
        </RouterLink>
        <button class="menu-button smooth-menu-button" type="button" :aria-expanded="open" aria-label="Abrir menu" @click="open = !open">
          <span :class="['hamburger-lines', { open }]" aria-hidden="true">
            <i></i><i></i><i></i>
          </span>
        </button>
      </div>
    </div>

    <AnimatePresence>
      <motion.div
        v-if="megaOpen"
        key="mega-menu"
        class="mega-menu-wrap desktop-only"
        :initial="{ opacity: 0, y: -10, clipPath: 'inset(0 0 100% 0)' }"
        :animate="{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }"
        :exit="{ opacity: 0, y: -8, clipPath: 'inset(0 0 100% 0)' }"
        :transition="{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }"
        @mouseenter="openMega"
        @mouseleave="scheduleCloseMega"
      >
        <div class="container mega-menu">
          <div class="mega-column mega-intro">
            <span class="mega-label">CATÁLOGO</span>
            <h3>Explore o que já saiu da tela.</h3>
            <p>Peças reais da Cottage 3D, organizadas para você encontrar rápido e pedir orçamento pelo WhatsApp.</p>
            <RouterLink to="/catalogo" class="mega-all" @click="closeMenus">Ver catálogo completo <ArrowRight :size="16" /></RouterLink>
          </div>

          <div class="mega-column">
            <span class="mega-label">CATEGORIAS</span>
            <RouterLink to="/catalogo?categoria=Colecionáveis" @click="closeMenus">Colecionáveis <span>→</span></RouterLink>
            <RouterLink to="/catalogo?categoria=Personalizados" @click="closeMenus">Personalizados <span>→</span></RouterLink>
            <RouterLink to="/catalogo?categoria=Chaveiros" @click="closeMenus">Chaveiros <span>→</span></RouterLink>
          </div>

          <div class="mega-column">
            <span class="mega-label">POR ONDE COMEÇAR</span>
            <RouterLink to="/personalizados" @click="closeMenus">Criar peça sob medida <span>→</span></RouterLink>
            <RouterLink to="/orcamento" @click="closeMenus">Montar orçamento <span>→</span></RouterLink>
            <RouterLink to="/contato" @click="closeMenus">Falar com a Cottage 3D <span>→</span></RouterLink>
          </div>

          <RouterLink :to="`/produto/${featured.slug}`" class="mega-featured" data-cursor-target @click="closeMenus">
            <img :src="featured.image" :alt="featured.name" />
            <div>
              <span>EM DESTAQUE</span>
              <strong>{{ featured.name }}</strong>
            </div>
          </RouterLink>
        </div>
      </motion.div>
    </AnimatePresence>

    <AnimatePresence>
      <motion.div
        v-if="open"
        key="mobile-menu"
        class="mobile-nav-wrap smooth-mobile-menu"
        :initial="{ opacity: 0 }"
        :animate="{ opacity: 1 }"
        :exit="{ opacity: 0 }"
        :transition="{ duration: 0.22 }"
        @click.self="open = false"
      >
        <motion.div
          class="mobile-menu-panel"
          :initial="{ opacity: 0, y: -18, scale: 0.985 }"
          :animate="{ opacity: 1, y: 0, scale: 1 }"
          :exit="{ opacity: 0, y: -12, scale: 0.99 }"
          :transition="{ type: 'spring', stiffness: 360, damping: 34, mass: 0.78 }"
        >
          <div class="mobile-menu-meta">
            <span>NAVEGAÇÃO</span>
            <span>{{ mobileLinks.find(([, href]) => href === activeMobilePath)?.[0] || 'Cottage 3D' }}</span>
          </div>

          <LayoutGroup id="mobile-smooth-tabs">
            <nav class="mobile-nav mobile-smooth-tabs" aria-label="Menu móvel">
              <RouterLink
                v-for="([label, href], index) in mobileLinks"
                :key="href"
                :to="href"
                :class="['mobile-tab-link', { active: activeMobilePath === href, 'is-quote': href === '/orcamento' }]"
                @click="selectMobileLink"
              >
                <motion.span
                  v-if="activeMobilePath === href"
                  layoutId="mobile-active-tab"
                  class="mobile-tab-active"
                  :transition="{ type: 'spring', stiffness: 430, damping: 35, mass: 0.7 }"
                />
                <span class="mobile-tab-label">
                  <small>0{{ index + 1 }}</small>
                  <strong>{{ label }}</strong>
                </span>
                <ArrowUpRight class="mobile-tab-arrow" :size="17" :stroke-width="1.7" />
              </RouterLink>
            </nav>
          </LayoutGroup>

          <div class="mobile-menu-foot">
            <span>COTTAGE 3D</span>
            <span>IMPRESSÃO • PERSONALIZAÇÃO</span>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  </header>
</template>
