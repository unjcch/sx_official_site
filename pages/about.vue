<template>
  <div class="py-12 md:py-16 bg-gray-50">
    <div class="container mx-auto px-4">
      <div class="max-w-4xl mx-auto">
        <h1 class="text-3xl md:text-4xl font-bold mb-6 text-center md:text-left">
          {{ pageData.title }}
        </h1>
        <p class="text-gray-600 mb-10 text-center md:text-left">
          {{ pageData.intro }}
        </p>

        <div class="space-y-8">
          <section v-for="(section, index) in pageData.sections" :key="index" class="bg-white rounded-xl shadow-md p-6 md:p-8">
            <h2 class="text-xl md:text-2xl font-semibold mb-3">{{ section.title }}</h2>
            <p class="text-gray-600 leading-relaxed">
              {{ section.text }}
            </p>
          </section>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AboutPage',
  data() {
    return {
      pageData: {
        title: '',
        intro: '',
        sections: []
      }
    }
  },
  async mounted() {
    const { fetchData } = useApi()
    this.pageData = await fetchData('/api/about')
  }
}
</script>
