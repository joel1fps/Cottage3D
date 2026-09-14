<script setup>
import { ref } from 'vue'
import { motion, useScroll, useTransform } from 'motion-v'

const props = defineProps({
  z: { type: Number, default: 1 },
  tone: { type: String, default: 'dark' },
})

const scene = ref(null)
const { scrollYProgress } = useScroll({
  target: scene,
  offset: ['start start', 'end start'],
  trackContentSize: true,
})

// The current panel stays fully present for most of its scene, then softly
// lifts/fades away so the next panel, already sitting underneath, is uncovered.
const opacity = useTransform(scrollYProgress, [0, 0.64, 0.84, 1], [1, 1, 0.93, 0.18])
const scale = useTransform(scrollYProgress, [0, 0.7, 1], [1, 1, 0.965])
const y = useTransform(scrollYProgress, [0, 0.7, 1], ['0px', '0px', '-46px'])
const filter = useTransform(scrollYProgress, [0, 0.76, 1], ['blur(0px)', 'blur(0px)', 'blur(5px)'])
</script>

<template>
  <div
    ref="scene"
    :class="['home-reveal-scene', `home-reveal-${tone}`]"
    :style="{ '--home-scene-z': props.z }"
  >
    <motion.div class="home-reveal-sticky" :style="{ opacity, scale, y, filter }">
      <slot />
    </motion.div>
  </div>
</template>
