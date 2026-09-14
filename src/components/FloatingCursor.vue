<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const visible = ref(false)
const targeted = ref(false)
const cursor = ref(null)

let pointerX = -100
let pointerY = -100
let currentX = -100
let currentY = -100
let currentW = 28
let currentH = 28
let desiredX = -100
let desiredY = -100
let desiredW = 28
let desiredH = 28
let activeTarget = null
let raf = 0
let enabled = false

function setTarget(target) {
  if (target === activeTarget) return
  activeTarget = target
  targeted.value = Boolean(target)
}

function readTarget() {
  if (!activeTarget || !document.documentElement.contains(activeTarget)) {
    setTarget(null)
    return
  }

  const rect = activeTarget.getBoundingClientRect()
  if (!rect.width || !rect.height) {
    setTarget(null)
    return
  }

  desiredX = rect.left + rect.width / 2
  desiredY = rect.top + rect.height / 2
  desiredW = Math.max(28, rect.width)
  desiredH = Math.max(28, rect.height)
}

function tick() {
  if (activeTarget) readTarget()
  else {
    desiredX = pointerX
    desiredY = pointerY
    desiredW = 28
    desiredH = 28
  }

  const positionEase = activeTarget ? 0.2 : 0.24
  const sizeEase = activeTarget ? 0.18 : 0.24
  currentX += (desiredX - currentX) * positionEase
  currentY += (desiredY - currentY) * positionEase
  currentW += (desiredW - currentW) * sizeEase
  currentH += (desiredH - currentH) * sizeEase

  if (cursor.value) {
    cursor.value.style.width = `${currentW}px`
    cursor.value.style.height = `${currentH}px`
    cursor.value.style.transform = `translate3d(${currentX - currentW / 2}px, ${currentY - currentH / 2}px, 0)`
  }

  raf = requestAnimationFrame(tick)
}

function handleMove(event) {
  pointerX = event.clientX
  pointerY = event.clientY
  visible.value = true

  // Only marked visual blocks attract the cursor. Text/nav links keep the
  // lightweight rotating square so there is no floating "ABRIR" bubble.
  setTarget(event.target?.closest?.('[data-cursor-target]') || null)
}

function handleLeave() {
  visible.value = false
  setTarget(null)
}

onMounted(() => {
  enabled = window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!enabled) return

  document.documentElement.classList.add('floating-cursor-enabled')
  window.addEventListener('pointermove', handleMove, { passive: true })
  window.addEventListener('scroll', readTarget, { passive: true })
  window.addEventListener('resize', readTarget, { passive: true })
  document.addEventListener('mouseleave', handleLeave)
  raf = requestAnimationFrame(tick)
})

onBeforeUnmount(() => {
  document.documentElement.classList.remove('floating-cursor-enabled')
  window.removeEventListener('pointermove', handleMove)
  window.removeEventListener('scroll', readTarget)
  window.removeEventListener('resize', readTarget)
  document.removeEventListener('mouseleave', handleLeave)
  cancelAnimationFrame(raf)
})
</script>

<template>
  <div ref="cursor" :class="['floating-cursor magnetic-square-cursor', { visible, targeted }]" aria-hidden="true">
    <div class="magnetic-square-rotor">
      <span class="magnetic-corner corner-tl"></span>
      <span class="magnetic-corner corner-tr"></span>
      <span class="magnetic-corner corner-br"></span>
      <span class="magnetic-corner corner-bl"></span>
    </div>
  </div>
</template>
