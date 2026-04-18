<template>
  <section id="preco" class="py-24 px-6 relative overflow-hidden">
    <!-- Gradiente de fundo -->
    <div
      class="absolute inset-0 bg-gradient-to-b from-black/40 to-black/60 -z-20"
    ></div>
    <div
      class="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 rounded-[100%] blur-[120px] -z-10"
    ></div>

    <div
      class="max-w-4xl mx-auto text-center bg-surface-container-high/40 backdrop-blur-lg border border-outline-variant/20 p-6 sm:p-10 md:p-16 rounded-3xl"
    >
      <span
        class="text-secondary-fixed text-sm font-bold uppercase tracking-widest bg-secondary-fixed/10 px-4 py-1.5 rounded-full inline-block mb-8"
      >
        Oferta por Tempo Limitado
      </span>

      <h2 class="text-2xl sm:text-3xl md:text-5xl font-headline font-bold mb-4 sm:mb-6">
        Transforme sua Paixão pela
        <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-container">
          Madeira
        </span>
        em Profissão
      </h2>

      <p class="text-slate-400 font-body text-sm sm:text-lg mb-6 sm:mb-10 max-w-2xl mx-auto">
        Junte-se a mais de 2.000 alunos que já construíram móveis incríveis e
        transformaram a marcenaria em fonte de renda com o método Madeirart.
      </p>

      <!-- Preço -->
      <div class="mb-10">
        <p class="text-slate-500 font-body text-sm mb-1">de <s>R$ 997</s> por apenas</p>
        <p class="text-4xl sm:text-5xl font-headline font-extrabold text-white">
          R$ 497
          <span class="text-xl text-slate-400 font-normal">/único</span>
        </p>
      </div>

      <!-- Botão CTA principal -->
      <a
        href="https://pay.kiwify.com.br/NNvkPcf"
        target="_blank"
        rel="noopener noreferrer"
        class="btn-shine w-full sm:w-auto bg-gradient-to-r from-primary to-primary-container text-on-primary-container px-6 py-3 sm:px-10 sm:py-4 rounded-full font-headline font-bold text-base sm:text-lg shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] animate-glow-pulse hover:shadow-[0_0_40px_rgba(255,92,0,0.5)] transition-all hover:-translate-y-1 block mx-auto text-center"
      >
        QUERO COMEÇAR AGORA
      </a>

      <p class="text-slate-500 font-body text-sm mt-5 flex items-center justify-center gap-2">
        <span class="material-symbols-outlined fill text-secondary-fixed text-base">lock</span>
        Pagamento 100% seguro · Garantia de 7 dias
      </p>
    </div>
  </section>
</template>
