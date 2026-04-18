<template>
  <nav
    class="fixed top-4 left-1/2 -translate-x-1/2 w-[90%] max-w-7xl rounded-full px-6 py-3 z-50 border border-white/10 bg-surface-container-highest/60 backdrop-blur-xl shadow-[0px_24px_48px_rgba(228,225,233,0.06)] flex justify-between items-center transition-transform"
  >
    <!-- Logo -->
    <NuxtLink to="/" class="flex items-center">
      <img
        src="/logo.wrn.png"
        alt="Madeirart Academy"
        class="h-10 sm:h-12 w-auto object-contain"
      />
    </NuxtLink>

    <!-- Links -->
    <div class="hidden md:flex space-x-8">
      <a
        v-for="link in links"
        :key="link.label"
        :href="link.href"
        class="text-slate-300 font-medium font-headline tracking-tight hover:text-white transition-colors duration-300"
      >
        {{ link.label }}
      </a>
    </div>

    <!-- CTA -->
    <a
      href="https://pay.kiwify.com.br/NNvkPcf"
      target="_blank"
      rel="noopener noreferrer"
      class="btn-shine bg-primary-container text-white px-4 py-1.5 sm:px-6 sm:py-2 rounded-full font-headline font-bold text-xs sm:text-sm hover:bg-primary-container/90 transition-all hover:-translate-y-0.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]"
    >
      Quero Começar
    </a>
  </nav>
</template>

<script setup lang="ts">
const links = [
  { label: 'Curso', href: '#curso' },
  { label: 'Como Funciona', href: '#como-funciona' },
  { label: 'Módulos', href: '#modulos' },
  { label: 'Preço', href: '#preco' },
]
</script>
