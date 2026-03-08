<template>
  <div class="py-12 md:py-16 bg-gray-50">
    <div class="container mx-auto px-4">
      <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
        <div>
          <h1 class="text-3xl md:text-4xl font-bold mb-3">{{ pageData.title }}</h1>
          <p class="text-gray-600 max-w-2xl">
            {{ pageData.intro }}
          </p>
        </div>
        <span class="inline-flex items-center text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
          {{ pageData.badge }}
        </span>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div v-for="(card, index) in pageData.cards" :key="index" class="bg-white rounded-xl shadow-md overflow-hidden">
          <div v-if="card.type === 'video'" class="relative w-full aspect-video bg-black overflow-hidden">
            <video
              class="absolute inset-0 w-full h-full object-cover"
              controls
              preload="metadata"
              playsinline
            >
              <source :src="card.src" type="video/mp4" />
            </video>
          </div>
          <div v-else class="relative w-full aspect-video bg-gray-200 flex items-center justify-center text-gray-500 text-sm">
            {{ card.note }}
          </div>
          <div class="p-6">
            <h2 class="text-xl font-semibold mb-2">{{ card.title }}</h2>
            <p class="text-gray-600 mb-3">
              {{ card.text }}
            </p>
            <p class="text-xs text-gray-400">{{ card.note }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'VideosPage',
  data() {
    return {
      pageData: {
        title: '',
        intro: '',
        badge: '',
        cards: []
      }
    }
  },
  async mounted() {
    const { fetchData } = useApi()
    this.pageData = await fetchData('/api/videos')
  }
}
</script>
