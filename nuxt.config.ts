// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: { class: 'dark', lang: 'pt-BR' },
      meta: [{ name: 'description', content: 'Madeirart Academy – Aprenda Marcenaria do Zero ao Profissional' }],
      script: [
        {
          innerHTML: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','4324006534504222');fbq('track','PageView');`,
        },
      ],
      noscript: [
        {
          innerHTML: `<img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=4324006534504222&ev=PageView&noscript=1" />`,
        },
      ],
    },
  },  tailwindcss: {
    config: {
      darkMode: 'class',
      theme: {
        extend: {
          colors: {
            'tertiary-fixed': '#e2e2e2',
            'inverse-primary': '#a73a00',
            primary: '#ffb59a',
            'surface-container-low': '#1b1b20',
            'error-container': '#93000a',
            'on-secondary-fixed-variant': '#00522c',
            'on-surface': '#e4e1e9',
            'surface-container-high': '#2a292f',
            error: '#ffb4ab',
            'inverse-surface': '#e4e1e9',
            'on-tertiary-container': '#2a2c2c',
            'surface-bright': '#39383e',
            secondary: '#f5fff3',
            'secondary-container': '#27ff97',
            'on-background': '#e4e1e9',
            'on-primary-fixed-variant': '#802a00',
            'on-surface-variant': '#e4beb1',
            'secondary-fixed': '#5bffa1',
            'on-tertiary-fixed-variant': '#454747',
            'on-error': '#690005',
            'inverse-on-surface': '#303036',
            'surface-tint': '#ffb59a',
            'on-secondary': '#00391d',
            background: '#131318',
            'primary-container': '#ff5c00',
            'tertiary-container': '#929393',
            'on-primary-fixed': '#370e00',
            'outline-variant': '#5b4137',
            'on-tertiary-fixed': '#1a1c1c',
            outline: '#ab897d',
            'surface-container-lowest': '#0e0e13',
            'secondary-fixed-dim': '#00e383',
            surface: '#131318',
            'surface-container': '#1f1f25',
            'surface-dim': '#131318',
            'surface-container-highest': '#35343a',
            'primary-fixed-dim': '#ffb59a',
            'tertiary-fixed-dim': '#c6c6c7',
            'on-secondary-container': '#00723f',
            'on-primary-container': '#521800',
            'on-tertiary': '#2f3131',
            'primary-fixed': '#ffdbce',
            'on-secondary-fixed': '#00210e',
            'surface-variant': '#35343a',
            'on-primary': '#5a1b00',
            tertiary: '#c6c6c7',
            'on-error-container': '#ffdad6',
          },
          borderRadius: {
            DEFAULT: '0.25rem',
            lg: '0.5rem',
            xl: '0.75rem',
            full: '9999px',
          },
          fontFamily: {
            headline: ['"Plus Jakarta Sans"', 'sans-serif'],
            body: ['Inter', 'sans-serif'],
            label: ['Inter', 'sans-serif'],
          },
          keyframes: {
            glowPulse: {
              '0%, 100%': { boxShadow: '0 0 20px rgba(255,92,0,0.3)' },
              '50%': { boxShadow: '0 0 50px rgba(255,92,0,0.7), 0 0 80px rgba(255,181,154,0.25)' },
            },
          },
          animation: {
            'glow-pulse': 'glowPulse 2.5s ease-in-out infinite',
          },
        },
      },
    },
  },})