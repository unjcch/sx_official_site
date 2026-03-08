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

      <!-- 宿舍卡片 + 照片一体化布局 -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div v-for="(item, index) in dormItems" :key="index" class="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
          <!-- 宿舍照片 -->
          <div class="w-full aspect-[4/3] bg-gray-200">
            <img
              :src="item.image"
              :alt="item.title"
              class="w-full h-full object-cover"
              loading="lazy"
            >
          </div>
          <!-- 卡片内容 -->
          <div class="p-6">
            <h2 class="text-xl font-semibold mb-2">{{ item.title }}</h2>
            <p class="text-gray-600">
              {{ item.text }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DormPage',
  data() {
    return {
      pageData: {
        title: '',
        intro: '',
        badge: '',
        cards: [],
        images: []
      },
      dormItems: []
    }
  },
  async mounted() {
    const { fetchData } = useApi()
    this.pageData = await fetchData('/api/dorm')
    // 组合卡片和照片数据
    this.dormItems = this.pageData.cards
  }
}
</script>
