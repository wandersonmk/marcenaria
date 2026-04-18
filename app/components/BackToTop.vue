<template>
  <Transition name="fade-up">
    <button
      v-if="visible"
      class="fixed bottom-24 right-6 z-[60] w-12 h-12 bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:-translate-y-1"
      aria-label="Voltar ao topo"
      @click="scrollToTop"
    >
      <span class="material-symbols-outlined text-white text-2xl">arrow_upward</span>
    </button>
  </Transition>
</template>

<script setup lang="ts">
const visible = ref(false)

function onScroll() {
  visible.value = window.scrollY > 150
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => window.addEventListener('scroll', onScroll))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.fade-up-enter-active,
.fade-up-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.fade-up-enter-from,
.fade-up-leave-to {
  opacity: 0;
  transform: translateY(12px);
}
</style>
