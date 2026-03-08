<template>
  <div class="min-h-screen bg-gray-50 p-6">
    <header class="text-center mb-8">
      <h1 class="text-3xl font-bold text-gray-800 mt-6">{{ pageData.title }}</h1>
    </header>

    <!-- 照片网格容器 -->
    <section
      :class="[
        'mx-auto max-w-6xl',
        layout === 'masonry' && 'columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6',
        layout === 'uniform' && 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6',
        layout === 'original' && 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'
      ]"
    >
      <div
        v-for="(photo, index) in photos"
        :key="index"
        :class="[
          'break-inside-avoid mb-6 group relative',
          layout === 'masonry' && 'inline-block w-full',
          layout === 'uniform' && 'aspect-[4/3]',
          layout === 'original' && `aspect-[${photo.aspectRatio}]`
        ]"
      >
        <div
          @click="openPreview(photo)"
          class="bg-white rounded-xl shadow-md overflow-hidden transform transition duration-300 hover:-translate-y-1 cursor-pointer h-full"
        >
          <div
            v-if="layout === 'uniform'"
            class="w-full h-full flex items-center justify-center overflow-hidden"
          >
            <img
              :src="photo.thumbnailUrl"
              :alt="photo.title"
              class="w-full h-full object-contain bg-gray-100 transition-opacity duration-300 group-hover:opacity-70"
            />
          </div>

          <img
            v-else
            :src="photo.thumbnailUrl"
            :alt="photo.title"
            :class="[
              'w-full h-auto block transition-opacity duration-300 group-hover:opacity-70',
              layout === 'masonry' ? 'rounded-t-xl' : 'rounded-xl'
            ]"
          />

          <div
            v-if="layout !== 'uniform'"
            class="absolute bottom-0 left-0 right-0 bg-black bg-opacity-40 text-white p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            {{ photo.title }}
          </div>

          <div
            v-if="layout === 'uniform'"
            class="p-3"
          >
            <h3 class="font-medium text-gray-800 truncate">{{ photo.title }}</h3>
            <p class="text-xs text-gray-500 mt-1">{{ photo.width }}×{{ photo.height }}</p>
          </div>
        </div>
      </div>
    </section>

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

        <div class="relative max-h-[90vh] max-w-[90vw] flex items-center justify-center">
          <img
            :src="currentPhoto.url"
            :alt="currentPhoto.title"
            class="max-h-[80vh] max-w-[80vw] object-contain border-4 border-white rounded-lg shadow-xl animate-zoomIn"
          />

          <div class="absolute bottom-4 left-0 right-0 text-center">
            <h3 class="text-white text-lg font-semibold bg-black bg-opacity-50 px-4 py-2 inline-block rounded">
              {{ currentPhoto.title }}
            </h3>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
export default {
  name: 'StaffPage',
  data() {
    return {
      layout: 'masonry',
      previewVisible: false,
      currentPhoto: {
        url: '',
        thumbnailUrl: '',
        title: '',
        width: 0,
        height: 0,
        aspectRatio: 1
      },
      photos: [],
      pageData: {
        title: '',
        photos: []
      }
    }
  },
  async mounted() {
    const { fetchData } = useApi()
    const data = await fetchData('/api/staff')
    this.pageData = data
    this.photos = data.photos
  },
  methods: {
    setLayout(newLayout) {
      this.layout = newLayout
    },
    openPreview(photo) {
      Object.assign(this.currentPhoto, photo)
      this.previewVisible = true
    },
    closePreview() {
      this.previewVisible = false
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
.animate-zoomIn {
  animation: zoomIn 0.3s ease-out forwards;
}
@keyframes zoomIn {
  from { transform: scale(0.8); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
</style>
