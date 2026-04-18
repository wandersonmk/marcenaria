<template>
  <footer class="w-full border-t border-white/10 py-12 bg-black/50 backdrop-blur-sm">
    <div
      class="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
    >
      <!-- Marca -->
      <div>
        <NuxtLink to="/" class="inline-block mb-2">
          <img
            src="/logo.wrn.png"
            alt="Madeirart Academy"
            class="h-10 w-auto object-contain"
          />
        </NuxtLink>
        <div class="text-sm text-slate-400 font-body">
          Transforme Madeira em Arte
        </div>
        <div class="text-sm text-slate-500 font-body mt-2">
          © {{ year }} Madeirart Academy. Todos os direitos reservados.
        </div>
      </div>

      <!-- Links -->
      <div class="flex flex-wrap gap-6 md:justify-end">
        <a
          v-for="link in links"
          :key="link.label"
          :href="link.href"
          class="text-slate-500 font-body text-sm opacity-80 hover:opacity-100 hover:text-primary transition-colors"
        >
          {{ link.label }}
        </a>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const year = new Date().getFullYear()

const links = [
  { label: 'Política de Privacidade', href: '#' },
  { label: 'Termos de Uso', href: '#' },
  { label: 'Contato', href: '#' },
  { label: 'Suporte', href: '#' },
]
</script>
