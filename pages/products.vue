<template>
  <div class="py-16 bg-gray-50">
    <div class="container mx-auto px-4">
      <div class="text-center mb-12">
        <h1 class="text-4xl font-bold mb-4">{{ pageData.title }}</h1>
        <p class="text-gray-600 max-w-2xl mx-auto">
          {{ pageData.intro }}
        </p>
      </div>

      <!-- 产品分类筛选 -->
      <div class="flex flex-wrap justify-center gap-2 mb-12 px-2">
        <button
          v-for="category in pageData.categories"
          :key="category.id"
          @click="filterProducts(category.id)"
          :class="[
            'px-4 py-2 rounded-full text-sm font-medium  transition whitespace-nowrap',
            activeCategory === category.id
              ? 'bg-orange-500 text-white shadow-md'
              : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
          ]"
        >
          {{ category.name }}
        </button>
      </div>

      <!-- 产品列表 -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div
          v-for="product in filteredProducts"
          :key="product.id"
          class="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition"
        >
          <div class="h-56 bg-gray-200 flex items-center justify-center text-gray-500 text-sm">
            产品图片占位
          </div>
          <div class="p-6">
            <h2 class="text-xl font-semibold mb-2">{{ product.name }}</h2>
            <p class="text-gray-600 text-sm mb-3">{{ product.desc }}</p>
            <p class="text-gray-500 text-xs">适用行业：{{ product.industry }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProductsPage',
  data() {
    return {
      activeCategory: 'all',
      pageData: {
        title: '',
        intro: '',
        categories: [],
        products: []
      }
    }
  },
  computed: {
    filteredProducts() {
      if (this.activeCategory === 'all') return this.pageData.products
      return this.pageData.products.filter(p => p.category === this.activeCategory)
    }
  },
  async mounted() {
    const { fetchData } = useApi()
    this.pageData = await fetchData('/api/products')
  },
  methods: {
    filterProducts(categoryId) {
      this.activeCategory = categoryId
    }
  }
}
</script>
