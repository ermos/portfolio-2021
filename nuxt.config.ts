export default defineNuxtConfig({
  compatibilityDate: '2025-07-01',
  telemetry: false,
  // Component styles rely on the load order of the global stylesheet.
  css: ['~/assets/css/main.css'],
  modules: ['@nuxt/eslint'],
  app: {
    head: {
      title: 'Kilian SMITI - Full-stack Developer',
      htmlAttrs: { lang: 'en' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Full-stack Developer living in France, working with Vue.js, Golang, PHP and more !',
        },
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@200&family=Open+Sans:wght@800&display=swap',
        },
      ],
    },
  },
})
