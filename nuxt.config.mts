import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  devtools: { enabled: true },
  app: {
    head: {
      title: '云南顺象服装有限责任公司 - 官方网站',
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/images/logo/logo1.ico' }
      ],
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            '云南顺象服装有限责任公司官方网站，展示公司介绍、节日活动、宣传片、员工风采、宿舍环境等信息。'
        }
      ]
    }
  },
  css: [],
  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/i18n'],
  i18n: {
    locales: [
      { code: 'zh', name: '中文' },
      { code: 'my', name: 'မြန်မာ' },
      { code: 'en', name: 'EN' }
    ],
    defaultLocale: 'zh',
    strategy: 'no_prefix',
    vueI18n: '~/i18n.config'
  }
})

