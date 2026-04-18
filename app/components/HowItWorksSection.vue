<template>
  <section id="como-funciona" class="px-6 py-24 relative">
    <div class="max-w-5xl mx-auto">

      <!-- Título -->
      <div class="text-center mb-16">
        <span
          class="text-secondary-fixed text-sm font-bold uppercase tracking-widest bg-secondary-fixed/10 px-4 py-1.5 rounded-full inline-block mb-4"
        >
          Passo a Passo
        </span>
        <h2 class="text-3xl md:text-5xl font-headline font-bold tracking-tight">
          Como funciona o curso?
        </h2>
      </div>

      <!-- Linha vertical conectora (desktop) -->
      <div class="relative">
        <div class="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/40 via-secondary-fixed/30 to-transparent" />

        <div class="space-y-12">
          <div
            v-for="(step, index) in steps"
            :key="step.title"
            class="flex flex-col md:flex-row items-center gap-6 md:gap-10"
            :class="index % 2 === 1 ? 'md:flex-row-reverse' : ''"
          >
            <!-- Card -->
            <div class="flex-1 bg-surface-container-high/60 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-outline-variant/20 hover:border-primary/30 transition-colors group">
              <div class="flex items-center gap-4 mb-4">
                <div
                  class="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  :class="step.iconBg"
                >
                  <span class="material-symbols-outlined fill text-xl" :class="step.iconColor">
                    {{ step.icon }}
                  </span>
                </div>
                <h3 class="text-lg sm:text-xl font-headline font-bold">{{ step.title }}</h3>
              </div>
              <p class="text-slate-400 font-body text-sm sm:text-base leading-relaxed">
                {{ step.description }}
              </p>
            </div>

            <!-- Número central -->
            <div class="flex-shrink-0 w-12 h-12 rounded-full border-2 border-primary/40 bg-surface-container-low flex items-center justify-center z-10">
              <span class="text-primary font-headline font-bold text-lg">{{ index + 1 }}</span>
            </div>

            <!-- Espaço espelho (desktop) -->
            <div class="flex-1 hidden md:block" />
          </div>
        </div>
      </div>

      <!-- CTA -->
      <div class="text-center mt-16">
        <a
          href="https://pay.kiwify.com.br/NNvkPcf"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-shine inline-block bg-gradient-to-r from-primary to-primary-container text-on-primary-container px-8 py-3 sm:px-10 sm:py-4 rounded-full font-headline font-bold text-sm sm:text-base animate-glow-pulse hover:shadow-[0_0_30px_rgba(255,92,0,0.5)] transition-all hover:-translate-y-1"
        >
          QUERO COMEÇAR AGORA
        </a>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
const steps = [
  {
    icon: 'app_registration',
    iconBg: 'bg-primary/15',
    iconColor: 'text-primary',
    title: 'Faça sua inscrição',
    description:
      'Clique em "Quero Começar Agora", escolha a forma de pagamento e conclua sua compra com segurança pela Kiwify. Em minutos você recebe o acesso no seu e-mail.',
  },
  {
    icon: 'play_lesson',
    iconBg: 'bg-secondary-fixed/15',
    iconColor: 'text-secondary-fixed',
    title: 'Acesse a plataforma',
    description:
      'Faça login na área de membros e encontre todos os módulos organizados do básico ao avançado. Assista onde quiser: celular, tablet ou computador.',
  },
  {
    icon: 'construction',
    iconBg: 'bg-primary/15',
    iconColor: 'text-primary',
    title: 'Aprenda na prática',
    description:
      'Cada módulo termina com um projeto real que você executa com as próprias mãos. Desde ferramentas básicas até técnicas de encaixe e acabamento profissional.',
  },
  {
    icon: 'groups',
    iconBg: 'bg-secondary-fixed/15',
    iconColor: 'text-secondary-fixed',
    title: 'Conte com a comunidade',
    description:
      'Você não estuda sozinho. Tire dúvidas com tutores, compartilhe seus projetos e evolua junto com outros marceneiros na nossa comunidade exclusiva.',
  },
  {
    icon: 'workspace_premium',
    iconBg: 'bg-primary/15',
    iconColor: 'text-primary',
    title: 'Receba seu certificado',
    description:
      'Ao concluir todos os módulos, você recebe o Certificado Profissional Madeirart Academy — reconhecido e ideal para apresentar a clientes e empregadores.',
  },
]
</script>
