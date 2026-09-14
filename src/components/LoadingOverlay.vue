<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const emit = defineEmits(['done'])
const lineReady = ref(false)
const opening = ref(false)

const sleep = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms))

onMounted(async () => {
  document.body.classList.add('is-loading')

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    await sleep(120)
    document.body.classList.remove('is-loading')
    emit('done')
    return
  }

  await sleep(140)
  lineReady.value = true
  await sleep(650)
  opening.value = true
  await sleep(900)
  document.body.classList.remove('is-loading')
  emit('done')
})

onBeforeUnmount(() => {
  document.body.classList.remove('is-loading')
})
</script>

<template>
  <div :class="['loading-overlay loading-line-reveal', { 'line-ready': lineReady, opening }]" role="status" aria-label="Carregando Cottage 3D">
    <div class="loading-split loading-split-left"></div>
    <div class="loading-split loading-split-right"></div>
    <div class="loading-reveal-line"></div>
    <span class="loading-line-wordmark">COTTAGE 3D</span>
  </div>
</template>
