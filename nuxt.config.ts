import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  css: ["~/assets/css/main.css"],
  icon: {
    mode: 'css',
    cssLayer: 'base'
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/ui', "@nuxt/icon", '@nuxtjs/supabase'],
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: 'Finance Tracker',
      meta: [
        { name: 'description', content: 'Finance Tracker made with Nuxt.js' }
      ]
    },
  },
  supabase: {
    redirect: false,
    // types: 'types/database.types.ts'
  },
  runtimeConfig: {
    public: {
      supabaseUrl: process.env.SUPABASE_URL,
      anonKey: process.env.SUPABASE_KEY
    }
  },
})