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
      </div>

      <!-- 活动卡片列表 -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="event in pageData.events"
          :key="event.id"
          class="group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
          :class="{ 'ring-4 ring-blue-500 ring-opacity-50': expandedEvent?.id === event.id }"
          @click="toggleEvent(event)"
        >
          <!-- 封面背景 -->
          <div
            class="aspect-[3/2] w-full relative max-h-64"
            :class="event.cover ? '' : 'bg-gradient-to-br from-blue-500 to-indigo-600'"
          >
            <img
              v-if="event.cover"
              :src="event.cover"
              :alt="event.name"
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div v-else class="w-full h-full flex items-center justify-center">
              <svg class="w-20 h-20 text-white opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>

            <!-- 遮罩层 -->
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

            <!-- 活动信息 -->
            <div class="absolute bottom-0 left-0 right-0 p-5 text-white">
              <h3 class="text-2xl font-bold mb-1">{{ event.name }}</h3>
              <p class="text-white/80 text-sm flex items-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {{ event.date }}
              </p>
            </div>

            <!-- 展开按钮/照片数量 -->
            <div class="absolute top-4 right-4">
              <span
                v-if="event.photos.length > 0"
                class="inline-flex items-center gap-1 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full text-white text-sm font-medium"
              >
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {{ event.photos.length }} 张
              </span>
            </div>
          </div>

          <!-- 悬停时的查看按钮 -->
          <div
            v-if="event.photos.length > 0"
            class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/30"
          >
            <span class="bg-white text-gray-800 px-6 py-3 rounded-full font-medium shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
              {{ expandedEvent?.id === event.id ? '收起详情' : '查看照片' }}
            </span>
          </div>
        </div>
      </div>

      <!-- 展开后的照片展示区域 -->
      <transition name="expand">
        <div v-if="expandedEvent" class="mt-10">
          <!-- 固定头部 -->
          <div class="sticky top-0 z-30 bg-white/95 backdrop-blur-sm shadow-md -mx-4 px-4 -mt-4 pt-4 pb-3 mb-6 flex items-center justify-between">
            <h2 class="text-xl font-bold text-gray-800">
              {{ expandedEvent.name }}
              <span class="text-base font-normal text-gray-500 ml-2">({{ expandedEvent.date }})</span>
            </h2>
            <button
              @click="expandedEvent = null"
              class="text-gray-500 hover:text-gray-700 flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg transition-colors"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
              收起
            </button>
          </div>

          <!-- 照片网格 -->
          <div v-if="expandedEvent.photos.length > 0" class="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6 space-y-6">
            <div
              v-for="(photo, index) in expandedEvent.photos"
              :key="photo.id"
              class="break-inside-avoid group"
            >
              <div
                @click="openPreview(photo, index)"
                class="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer transform transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div class="relative overflow-hidden">
                  <img
                    :src="photo.thumbnailUrl"
                    :alt="`${expandedEvent.name} - ${index + 1}`"
                    class="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                    <svg class="w-10 h-10 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 无照片提示 -->
          <div v-else class="bg-white rounded-xl p-12 shadow-md text-center">
            <svg class="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p class="text-gray-500">暂无照片</p>
          </div>
        </div>
      </transition>

      <!-- 预览模态框 -->
      <transition name="fade">
        <div
          v-if="previewVisible"
          class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 backdrop-blur-sm p-4"
          @click.self="closePreview"
        >
          <button
            @click="closePreview"
            class="absolute top-4 right-4 text-white text-2xl w-10 h-10 flex items-center justify-center rounded-full bg-red-500 hover:bg-red-600 transition-colors z-10"
          >
            ×
          </button>

          <!-- 上一张/下一张按钮 -->
          <button
            v-if="currentEvent?.photos.length > 1"
            @click="prevPhoto"
            class="absolute left-4 text-white text-2xl w-12 h-12 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors"
          >
            ‹
          </button>
          <button
            v-if="currentEvent?.photos.length > 1"
            @click="nextPhoto"
            class="absolute right-4 text-white text-2xl w-12 h-12 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors"
          >
            ›
          </button>

          <div class="relative max-h-[90vh] max-w-[90vw] flex items-center justify-center">
            <img
              :src="currentPhoto?.url"
              :alt="currentEvent?.name"
              class="max-h-[80vh] max-w-[80vw] object-contain border-4 border-white rounded-lg shadow-xl animate-zoomIn"
            />

            <div class="absolute bottom-4 left-0 right-0 text-center">
              <p class="text-white text-lg font-semibold bg-black bg-opacity-50 px-4 py-2 inline-block rounded">
                {{ currentPhotoIndex + 1 }} / {{ currentEvent?.photos.length }}
              </p>
            </div>
          </div>
        </div>
      </transition>
    </div>
  </div>
</template>

<script>
export default {
  name: 'EventsPage',
  data() {
    return {
      pageData: {
        title: '',
        intro: '',
        events: []
      },
      expandedEvent: null,
      previewVisible: false,
      currentPhoto: null,
      currentPhotoIndex: 0,
      currentEvent: null
    }
  },
  async mounted() {
    const { fetchData } = useApi()
    this.pageData = await fetchData('/api/events')
  },
  methods: {
    toggleEvent(event) {
      if (this.expandedEvent?.id === event.id) {
        this.expandedEvent = null
      } else {
        this.expandedEvent = event
      }
    },
    openPreview(photo, index) {
      this.currentPhoto = photo
      this.currentPhotoIndex = index
      this.currentEvent = this.expandedEvent
      this.previewVisible = true
    },
    closePreview() {
      this.previewVisible = false
    },
    prevPhoto() {
      const len = this.currentEvent.photos.length
      this.currentPhotoIndex = (this.currentPhotoIndex - 1 + len) % len
      this.currentPhoto = this.currentEvent.photos[this.currentPhotoIndex]
    },
    nextPhoto() {
      const len = this.currentEvent.photos.length
      this.currentPhotoIndex = (this.currentPhotoIndex + 1) % len
      this.currentPhoto = this.currentEvent.photos[this.currentPhotoIndex]
    }
  }
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
.expand-enter-active, .expand-leave-active {
  transition: all 0.4s ease;
}
.expand-enter-from, .expand-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
.animate-zoomIn {
  animation: zoomIn 0.3s ease-out forwards;
}
@keyframes zoomIn {
  from { transform: scale(0.8); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
</style>
