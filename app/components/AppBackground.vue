<template>
  <div class="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
    <!-- Vídeo de fundo -->
    <video
      autoplay
      muted
      loop
      playsinline
      class="absolute inset-0 w-full h-full object-cover"
    >
      <source src="/video.mp4" type="video/mp4" />
    </video>

    <!-- Overlay escuro com gradiente para preservar legibilidade do conteúdo -->
    <div class="absolute inset-0 bg-gradient-to-b from-black/75 via-black/60 to-black/80" />

    <!-- Toque de cor temática sutil por cima -->
    <div class="absolute inset-0 bg-background/30" />
  </div>
</template>
