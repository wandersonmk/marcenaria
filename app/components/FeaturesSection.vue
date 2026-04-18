<template>
  <section id="modulos" class="px-6 py-24 bg-black/50 backdrop-blur-sm">
    <div class="max-w-7xl mx-auto">

      <!-- Título -->
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-5xl font-headline font-bold tracking-tight mb-4">
          Tudo que você precisa em um só curso
        </h2>
        <p class="text-slate-400 font-body text-lg">
          Uma assinatura, acesso a todo o conteúdo para sempre
        </p>
      </div>

      <!-- Grade Bento -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">

        <!-- Card Grande 1: Videoaulas -->
        <div
          class="md:col-span-2 bg-surface-container-high rounded-xl p-8 border border-outline-variant/20 relative overflow-hidden group"
        >
          <div
            class="absolute top-0 right-0 w-64 h-64 bg-secondary-fixed-dim/10 rounded-full blur-[80px] -z-10 group-hover:bg-secondary-fixed-dim/20 transition-colors"
          ></div>
          <span class="material-symbols-outlined text-4xl text-secondary-fixed mb-6">ondemand_video</span>
          <h3 class="text-2xl font-headline font-bold mb-4">+80 Videoaulas em HD</h3>
          <p class="text-slate-400 font-body leading-relaxed max-w-md">
            Do uso de ferramentas básicas às técnicas avançadas de encaixe e
            acabamento. Conteúdo gravado em alta qualidade para você aprender no
            seu ritmo, onde quiser.
          </p>
        </div>

        <!-- Card Pequeno: Acesso Vitalício -->
        <div
          class="bg-surface-container-high rounded-xl p-8 border border-outline-variant/20 relative overflow-hidden group hover:border-primary/30 transition-colors"
        >
          <span class="material-symbols-outlined text-4xl text-primary mb-6">all_inclusive</span>
          <h3 class="text-xl font-headline font-bold mb-4">Acesso Vitalício</h3>
          <p class="text-slate-400 font-body text-sm leading-relaxed">
            Pague uma vez e estude para sempre. Sem mensalidade, sem renovação.
            Aulas sempre disponíveis, incluindo atualizações futuras.
          </p>
        </div>

        <!-- Card Pequeno: Projetos Reais -->
        <div
          class="bg-surface-container-high rounded-xl p-8 border border-outline-variant/20 relative overflow-hidden group hover:border-primary/30 transition-colors"
        >
          <span class="material-symbols-outlined text-4xl text-primary mb-6">handyman</span>
          <h3 class="text-xl font-headline font-bold mb-4">Projetos Práticos</h3>
          <p class="text-slate-400 font-body text-sm leading-relaxed">
            Construa móveis reais desde a primeira semana. Cada módulo termina com
            um projeto que você pode usar em casa ou vender.
          </p>
        </div>

        <!-- Card Grande 2: Comunidade com mock -->
        <div
          class="md:col-span-2 bg-surface-container-high rounded-xl p-0 border border-outline-variant/20 relative overflow-hidden flex flex-col md:flex-row"
        >
          <div class="p-8 md:w-1/2 z-10">
            <span class="material-symbols-outlined text-4xl text-secondary-fixed mb-6">groups</span>
            <h3 class="text-2xl font-headline font-bold mb-4">Comunidade &amp; Suporte</h3>
            <p class="text-slate-400 font-body leading-relaxed">
              Entre em uma comunidade ativa de marceneiros. Tire dúvidas, compartilhe
              projetos e acompanhe sua evolução módulo a módulo com tutores
              especializados.
            </p>
          </div>

          <!-- Mock de progresso dos módulos -->
          <div
            class="md:w-1/2 bg-surface-container-highest/50 p-6 flex items-center justify-center"
          >
          <!-- Lista de módulos organizada -->
          <div class="w-full space-y-2">
            <div
              v-for="item in moduleProgress"
              :key="item.label"
              class="bg-surface-container-low px-4 py-3 rounded-lg border border-outline-variant/10 flex items-center gap-3 shadow-sm"
            >
              <!-- Ícone de status -->
              <div
                class="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center"
                :class="item.dotBg"
              >
                <span class="material-symbols-outlined fill text-xs" :class="item.iconColor">
                  {{ item.icon }}
                </span>
              </div>
              <!-- Texto -->
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium truncate">{{ item.label }}</p>
                <p class="text-xs text-slate-500">{{ item.status }}</p>
              </div>
            </div>
          </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const moduleProgress = [
  {
    label: 'Módulo 1: Ferramentas Essenciais',
    status: 'Concluído',
    dotBg: 'bg-secondary-fixed/20',
    iconColor: 'text-secondary-fixed',
    icon: 'check_circle',
  },
  {
    label: 'Módulo 2: Tipos de Madeira',
    status: 'Concluído',
    dotBg: 'bg-secondary-fixed/20',
    iconColor: 'text-secondary-fixed',
    icon: 'check_circle',
  },
  {
    label: 'Módulo 3: Técnicas de Corte',
    status: 'Em andamento',
    dotBg: 'bg-primary/20',
    iconColor: 'text-primary',
    icon: 'play_circle',
  },
  {
    label: 'Módulo 4: Encaixe e Acabamento',
    status: 'Bloqueado',
    dotBg: 'bg-tertiary/20',
    iconColor: 'text-tertiary',
    icon: 'lock',
  },
]
</script>
