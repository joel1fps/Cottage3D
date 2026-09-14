<script setup>
import { computed, ref } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import QuoteDock from './components/QuoteDock.vue'
import LoadingOverlay from './components/LoadingOverlay.vue'
import FloatingCursor from './components/FloatingCursor.vue'

const loading = ref(true)
const route = useRoute()
const isHome = computed(() => route.name === 'home')
</script>

<template>
  <div :class="['site-shell', { 'home-footer-reveal': isHome }]">
    <LoadingOverlay v-if="loading" @done="loading = false" />
    <FloatingCursor />
    <SiteHeader />
    <main class="route-stage">
      <RouterView v-slot="{ Component, route: currentRoute }">
        <Transition :name="currentRoute.meta.transition || 'page-soft'" mode="out-in" appear>
          <div :key="currentRoute.fullPath" class="route-page">
            <component :is="Component" />
          </div>
        </Transition>
      </RouterView>
    </main>
    <SiteFooter />
    <QuoteDock />
  </div>
</template>
