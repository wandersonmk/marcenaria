<template>
  <section
    id="curso"
    class="relative px-6 py-12 md:py-24 max-w-7xl mx-auto overflow-hidden"
  >
    <!-- Brilho decorativo de fundo -->
    <div
      class="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary-fixed-dim/10 rounded-full blur-[100px] -z-10 pointer-events-none"
    ></div>

    <div class="flex flex-col items-center text-center space-y-12">

      <!-- Vídeo YouTube -->
      <div
        class="w-full max-w-5xl aspect-video bg-surface-container-low rounded-xl border border-outline-variant/20 shadow-[0px_24px_48px_rgba(228,225,233,0.06)] overflow-hidden"
      >
        <iframe
          src="https://www.youtube.com/embed/XKEgjp1Go1c?si=YLcnWbH2lvXCZbdn"
          title="Madeirart Academy – Apresentação do Curso"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
          class="w-full h-full"
        ></iframe>
      </div>

      <!-- Conteúdo textual -->
      <div class="max-w-3xl space-y-6 z-10">
        <span
          class="text-secondary-fixed text-sm font-bold uppercase tracking-widest bg-secondary-fixed/10 px-4 py-1.5 rounded-full inline-block"
        >
          Método Completo de Marcenaria
        </span>

        <h1
          class="text-3xl sm:text-4xl md:text-6xl font-headline font-extrabold tracking-tight leading-tight"
        >
          Crie Móveis que Duram
          <span
            class="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-container"
          >
            Gerações
          </span>
        </h1>

        <p
          class="text-lg md:text-xl text-slate-300 font-body leading-relaxed max-w-2xl mx-auto"
        >
          Do zero ao profissional. Aprenda a construir móveis planejados, restaurar
          peças únicas e transformar sua paixão pela madeira em uma renda real e
          sustentável.
        </p>

        <!-- Botões CTA -->
        <div
          class="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6"
        >
          <a
            href="https://pay.kiwify.com.br/NNvkPcf"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-shine w-full sm:w-auto bg-gradient-to-r from-primary to-primary-container text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full font-headline font-bold text-sm sm:text-base md:text-lg shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] animate-glow-pulse hover:shadow-[0_0_30px_rgba(255,92,0,0.6)] transition-all hover:-translate-y-1 text-center"
          >
            QUERO COMEÇAR AGORA
          </a>
          <a
            href="#como-funciona"
            class="w-full sm:w-auto px-6 py-3 sm:px-8 sm:py-4 rounded-full font-headline font-bold text-sm sm:text-base md:text-lg border border-outline-variant/20 hover:bg-surface-container-low transition-colors text-center"
          >
            Ver como Funciona
          </a>
        </div>

        <!-- Selos de confiança -->
        <div class="flex flex-wrap justify-center gap-6 pt-4 text-slate-400 text-sm font-body">
          <span class="flex items-center gap-1.5">
            <span class="material-symbols-outlined fill text-secondary-fixed text-base">verified</span>
            Certificado Profissional
          </span>
          <span class="flex items-center gap-1.5">
            <span class="material-symbols-outlined fill text-secondary-fixed text-base">all_inclusive</span>
            Acesso Vitalício
          </span>
          <span class="flex items-center gap-1.5">
            <span class="material-symbols-outlined fill text-secondary-fixed text-base">groups</span>
            Comunidade Exclusiva
          </span>
        </div>
      </div>

    </div>
  </section>
</template>
