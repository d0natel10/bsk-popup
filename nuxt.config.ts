// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },

  app: {
    head: {
      title: "БСК - Новости",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "description", content: "News application" },
      ],
    },
  },

  css: [
    "@/assets/styles/global.scss",
  ],

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
            @use "@/assets/styles/base/variables" as *;
            @use "@/assets/styles/base/mixins" as *;
          `,
        },
      },
    },
  },
})