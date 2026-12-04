<script setup>
import { ArrowLeft, LayoutGrid } from '@lucide/vue'
import WhatsAppIcon from '../components/WhatsAppIcon.vue'
import { getWhatsAppUrl } from '../utils/whatsapp'

const whatsappUrl = getWhatsAppUrl('Olá, Cottage 3D! Não encontrei uma página no site, podem me ajudar?')
</script>

<template>
  <section class="not-found section-pad">
    <div class="container">
      <span class="not-found-code">404</span>
      <h1>Essa página não ganhou <em>forma.</em></h1>
      <p>O endereço pode ter mudado ou não existe mais. Volte para o início, explore o catálogo ou fale com a gente.</p>
      <div class="not-found-actions">
        <RouterLink to="/" class="button button-primary"><ArrowLeft :size="18" /> Voltar ao início</RouterLink>
        <RouterLink to="/catalogo" class="button button-ghost"><LayoutGrid :size="18" /> Ver catálogo</RouterLink>
        <a :href="whatsappUrl" target="_blank" rel="noopener" class="button button-ghost"><WhatsAppIcon /> WhatsApp</a>
      </div>
    </div>
  </section>
</template>
