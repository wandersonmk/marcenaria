<template>
  <a
    :href="whatsappUrl"
    target="_blank"
    rel="noopener noreferrer"
    class="fixed bottom-6 right-6 z-50 flex items-center gap-3 group"
    aria-label="Falar no WhatsApp"
  >
    <!-- Tooltip -->
    <span
      class="hidden sm:block bg-white text-gray-800 text-sm font-medium px-3 py-1.5 rounded-full shadow-lg opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300 whitespace-nowrap"
    >
      Falar no WhatsApp
    </span>

    <!-- Botão -->
    <div class="relative">
      <!-- Anel pulsante -->
      <span
        class="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-50"
      />
      <!-- Apenas a imagem, sem fundo colorido -->
      <img
        src="/whatsapp.png"
        alt="WhatsApp"
        class="relative w-16 h-16 object-contain drop-shadow-[0_4px_20px_rgba(37,211,102,0.6)] hover:scale-110 transition-transform duration-300"
      />
    </div>
  </a>
</template>

<script setup lang="ts">
const phone = '5511914600243'
const message = encodeURIComponent(
  'Estou vindo da landing page e eu gostaria de mais informações, mas eu tenho dúvida sobre o produto.'
)
const whatsappUrl = `https://wa.me/${phone}?text=${message}`
</script>
