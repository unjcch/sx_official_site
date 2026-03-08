<template>
  <div class="min-h-screen flex flex-col bg-gray-50 text-gray-900">
    <header class="shadow-sm bg-white/95 border-b border-gray-200 backdrop-blur">
      <nav class="container mx-auto px-4 py-3 flex items-center justify-between gap-3">
        <!-- 左侧：LOGO / 公司名 -->
        <div class="flex items-center gap-2">
          <NuxtLink to="/" class="flex items-center gap-2">
            <img
              src="/images/logo/logo.svg"
              alt="公司 Logo"
              class="h-8 w-auto"
            >
            <div class="font-bold text-lg">
              {{ $t('site.name') }}
            </div>
          </NuxtLink>
        </div>

        <!-- 右侧：大屏导航 + 语言切换 -->
        <div class="hidden md:flex items-center gap-4 text-sm">
          <div class="flex flex-wrap gap-3">
            <NuxtLink
              to="/"
              class="px-2 py-1 rounded transition"
              :class="$route.path === '/' ? 'text-red-600 font-semibold' : 'hover:text-red-600'"
            >{{ $t('nav.home') }}</NuxtLink>
            <NuxtLink
              to="/about"
              class="px-2 py-1 rounded transition"
              :class="$route.path === '/about' ? 'text-red-600 font-semibold' : 'hover:text-red-600'"
            >{{ $t('nav.about') }}</NuxtLink>
            <NuxtLink
              to="/events"
              class="px-2 py-1 rounded transition"
              :class="$route.path === '/events' ? 'text-red-600 font-semibold' : 'hover:text-red-600'"
            >{{ $t('nav.events') }}</NuxtLink>
            <NuxtLink
              to="/videos"
              class="px-2 py-1 rounded transition"
              :class="$route.path === '/videos' ? 'text-red-600 font-semibold' : 'hover:text-red-600'"
            >{{ $t('nav.videos') }}</NuxtLink>
            <NuxtLink
              to="/staff"
              class="px-2 py-1 rounded transition"
              :class="$route.path === '/staff' ? 'text-red-600 font-semibold' : 'hover:text-red-600'"
            >{{ $t('nav.staff') }}</NuxtLink>
            <NuxtLink
              to="/dorm"
              class="px-2 py-1 rounded transition"
              :class="$route.path === '/dorm' ? 'text-red-600 font-semibold' : 'hover:text-red-600'"
            >{{ $t('nav.dorm') }}</NuxtLink>
            <NuxtLink
              to="/contact"
              class="px-2 py-1 rounded transition"
              :class="$route.path === '/contact' ? 'text-red-600 font-semibold' : 'hover:text-red-600'"
            >{{ $t('nav.contact') }}</NuxtLink>
          </div>
          <div class="flex items-center gap-1 border border-gray-200 rounded-full px-2 py-1 bg-gray-50">
            <button
              class="px-2 text-xs"
              :class="{ 'font-semibold text-green-700': $i18n.locale === 'zh' }"
              @click="$i18n.locale = 'zh'"
            >
              中文
            </button>
            <span class="text-gray-300 text-xs">|</span>
            <button
              class="px-2 text-xs"
              :class="{ 'font-semibold text-green-700': $i18n.locale === 'my' }"
              @click="$i18n.locale = 'my'"
            >
              မြန်မာ
            </button>
            <span class="text-gray-300 text-xs">|</span>
            <button
              class="px-2 text-xs"
              :class="{ 'font-semibold text-green-700': $i18n.locale === 'en' }"
              @click="$i18n.locale = 'en'"
            >
              EN
            </button>
          </div>
        </div>

        <!-- 小屏：语言切换 + 汉堡按钮 -->
        <div class="flex items-center gap-1 md:hidden">
          <div class="flex items-center gap-0 border border-gray-200 rounded-full px-1 bg-gray-50 h-8">
            <button
              class="px-1 text-[10px]"
              :class="$i18n.locale === 'zh' ? 'font-semibold text-green-700' : 'text-gray-500'"
              @click="$i18n.locale = 'zh'"
            >
              中
            </button>
            <span class="text-gray-300 text-[8px]">|</span>
            <button
              class="px-1 text-[10px]"
              :class="$i18n.locale === 'my' ? 'font-semibold text-green-700' : 'text-gray-500'"
              @click="$i18n.locale = 'my'"
            >
              မ
            </button>
            <span class="text-gray-300 text-[8px]">|</span>
            <button
              class="px-1 text-[10px]"
              :class="$i18n.locale === 'en' ? 'font-semibold text-green-700' : 'text-gray-500'"
              @click="$i18n.locale = 'en'"
            >
              E
            </button>
          </div>

          <!-- 汉堡按钮 -->
          <button
            class="p-1.5 rounded-md border border-gray-200 text-gray-700 hover:bg-gray-100 h-8 w-8 flex items-center justify-center"
            @click="isNavOpen = !isNavOpen"
          >
            <span class="sr-only">打开导航</span>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
            </svg>
          </button>
        </div>
      </nav>

      <!-- 小屏折叠菜单（类似 Bootstrap collapse） -->
      <div v-if="isNavOpen" class="md:hidden border-t border-gray-100 bg-white">
        <div class="container mx-auto px-4 py-3 flex flex-col gap-2 text-sm">
          <NuxtLink to="/" class="py-1 hover:text-green-700" @click="isNavOpen = false">
            {{ $t('nav.home') }}
          </NuxtLink>
          <NuxtLink to="/about" class="py-1 hover:text-green-700" @click="isNavOpen = false">
            {{ $t('nav.about') }}
          </NuxtLink>
          <NuxtLink to="/events" class="py-1 hover:text-green-700" @click="isNavOpen = false">
            {{ $t('nav.events') }}
          </NuxtLink>
          <NuxtLink to="/videos" class="py-1 hover:text-green-700" @click="isNavOpen = false">
            {{ $t('nav.videos') }}
          </NuxtLink>
          <NuxtLink to="/staff" class="py-1 hover:text-green-700" @click="isNavOpen = false">
            {{ $t('nav.staff') }}
          </NuxtLink>
          <NuxtLink to="/dorm" class="py-1 hover:text-green-700" @click="isNavOpen = false">
            {{ $t('nav.dorm') }}
          </NuxtLink>
          <NuxtLink to="/contact" class="py-1 hover:text-green-700" @click="isNavOpen = false">
            {{ $t('nav.contact') }}
          </NuxtLink>
          <NuxtLink
            to="/admin"
            class="py-1 text-red-600 hover:text-red-700"
            @click="isNavOpen = false"
          >
            {{ $t('nav.admin') }}
          </NuxtLink>
        </div>
      </div>
    </header>

    <main class="flex-1">
      <NuxtPage />
    </main>

    <footer class="bg-neutral-900 text-neutral-200 text-sm mt-10">
      <div class="container mx-auto px-4 py-6 flex flex-col md:flex-row justify-between gap-3 items-center">
        <div class="flex items-center gap-2">
          <img
            src="/images/logo/logo.svg"
            alt="公司 Logo"
            class="h-6 w-auto"
          >
          <span>
            © {{ new Date().getFullYear() }} {{ $t('site.name') }} {{ $t('footer.copyright') }}
          </span>
        </div>
        <div class="text-center md:text-right">
          {{ $t('footer.address') }}
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const isNavOpen = ref(false)
</script>

<style scoped>
.container {
  max-width: 1120px;
}
</style>