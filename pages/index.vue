<template>
  <div>
    <!-- 首屏大图 -->
    <section class="relative h-screen flex items-center justify-center bg-gradient-to-r from-blue-900 to-indigo-800 text-white">
      <div class="absolute inset-0 bg-black opacity-40"></div>
      <div class="relative z-10 text-center px-4 max-w-4xl">
        <h1 class="text-4xl md:text-6xl font-bold mb-6">{{ $t('home.heroTitle') }}</h1>
        <p class="text-xl md:text-2xl mb-10">{{ $t('home.heroSubtitle') }}</p>
        <div class="flex flex-col sm:flex-row justify-center gap-4">
          <NuxtLink to="/products" class="bg-secondary hover:bg-orange-500 text-white font-bold py-3 px-8 rounded-full transition duration-300 text-center">
            {{ $t('home.heroCtaProducts') }}
          </NuxtLink>
          <NuxtLink to="/contact" class="bg-secondary hover:bg-orange-500 text-white font-bold py-3 px-8 rounded-full transition duration-300 text-center">
            {{ $t('home.heroCtaContact') }}
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- 公司优势 -->
    <section class="py-16 bg-gray-50">
      <div class="container mx-auto px-4">
        <h2 class="text-3xl font-bold text-center mb-12">{{ $t('home.advantagesTitle') }}</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition">
            <div class="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <i class="fas fa-certificate text-white text-2xl"></i>
            </div>
            <h3 class="text-xl font-bold mb-2">{{ $t('home.advantage1Title') }}</h3>
            <p class="text-gray-600">{{ $t('home.advantage1Desc') }}</p>
          </div>

          <div class="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition">
            <div class="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <i class="fas fa-users text-white text-2xl"></i>
            </div>
            <h3 class="text-xl font-bold mb-2">{{ $t('home.advantage2Title') }}</h3>
            <p class="text-gray-600">{{ $t('home.advantage2Desc') }}</p>
          </div>

          <div class="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition">
            <div class="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <i class="fas fa-truck text-white text-2xl"></i>
            </div>
            <h3 class="text-xl font-bold mb-2">{{ $t('home.advantage3Title') }}</h3>
            <p class="text-gray-600">{{ $t('home.advantage3Desc') }}</p>
          </div>

          <div class="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition">
            <div class="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <i class="fas fa-globe-asia text-white text-2xl"></i>
            </div>
            <h3 class="text-xl font-bold mb-2">{{ $t('home.advantage4Title') }}</h3>
            <p class="text-gray-600">{{ $t('home.advantage4Desc') }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 热门产品 -->
    <section class="py-16">
      <div class="container mx-auto px-4">
        <h2 class="text-3xl font-bold text-center mb-12">{{ $t('home.productsTitle') }}</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition">
            <img src="https://picsum.photos/600/400?random=1" alt="工作服系列产品展示图" class="w-full h-64 object-cover">
            <div class="p-6">
              <h3 class="text-xl font-bold mb-2">{{ $t('home.product1Title') }}</h3>
              <p class="text-gray-600 mb-4">{{ $t('home.product1Desc') }}</p>
              <NuxtLink to="/products" class="text-primary font-semibold hover:underline">{{ $t('home.heroCtaProducts') }} →</NuxtLink>
            </div>
          </div>

          <div class="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition">
            <img src="https://picsum.photos/600/400?random=2" alt="企业制服定制样品图" class="w-full h-64 object-cover">
            <div class="p-6">
              <h3 class="text-xl font-bold mb-2">{{ $t('home.product2Title') }}</h3>
              <p class="text-gray-600 mb-4">{{ $t('home.product2Desc') }}</p>
              <NuxtLink to="/products" class="text-primary font-semibold hover:underline">{{ $t('home.heroCtaProducts') }} →</NuxtLink>
            </div>
          </div>

          <div class="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition">
            <img src="https://picsum.photos/600/400?random=3" alt="出口服装成品展示" class="w-full h-64 object-cover">
            <div class="p-6">
              <h3 class="text-xl font-bold mb-2">{{ $t('home.product3Title') }}</h3>
              <p class="text-gray-600 mb-4">{{ $t('home.product3Desc') }}</p>
              <NuxtLink to="/products" class="text-primary font-semibold hover:underline">{{ $t('home.heroCtaProducts') }} →</NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 合作伙伴 -->
    <section class="py-16 bg-gray-50">
      <div class="container mx-auto px-4">
        <h2 class="text-3xl font-bold text-center mb-12">{{ $t('home.partnersTitle') }}</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center">
          <div class="flex justify-center">
            <img src="https://picsum.photos/200/100?random=1" alt="合作企业标识1" class="h-12 object-contain">
          </div>
          <div class="flex justify-center">
            <img src="https://picsum.photos/200/100?random=2" alt="合作企业标识2" class="h-12 object-contain">
          </div>
          <div class="flex justify-center">
            <img src="https://picsum.photos/200/100?random=3" alt="合作企业标识3" class="h-12 object-contain">
          </div>
          <div class="flex justify-center">
            <img src="https://picsum.photos/200/100?random=4" alt="合作企业标识4" class="h-12 object-contain">
          </div>
          <div class="flex justify-center">
            <img src="https://picsum.photos/200/100?random=5" alt="合作企业标识5" class="h-12 object-contain">
          </div>
          <div class="flex justify-center">
            <img src="https://picsum.photos/200/100?random=6" alt="合作企业标识6" class="h-12 object-contain">
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'HomePage',
  data() {
    return {
      pageData: {
        heroTitle: 'home.heroTitle',
        heroSubtitle: 'home.heroSubtitle',
        heroCtaProducts: 'home.heroCtaProducts',
        heroCtaContact: 'home.heroCtaContact',
        advantagesTitle: 'home.advantagesTitle',
        advantages: [
          { title: 'home.advantage1Title', desc: 'home.advantage1Desc', icon: 'fa-certificate' },
          { title: 'home.advantage2Title', desc: 'home.advantage2Desc', icon: 'fa-users' },
          { title: 'home.advantage3Title', desc: 'home.advantage3Desc', icon: 'fa-truck' },
          { title: 'home.advantage4Title', desc: 'home.advantage4Desc', icon: 'fa-globe-asia' }
        ],
        productsTitle: 'home.productsTitle',
        products: [
          { title: 'home.product1Title', desc: 'home.product1Desc', image: 'https://picsum.photos/600/400?random=1' },
          { title: 'home.product2Title', desc: 'home.product2Desc', image: 'https://picsum.photos/600/400?random=2' },
          { title: 'home.product3Title', desc: 'home.product3Desc', image: 'https://picsum.photos/600/400?random=3' }
        ],
        partnersTitle: 'home.partnersTitle',
        partners: [
          'https://picsum.photos/200/100?random=1',
          'https://picsum.photos/200/100?random=2',
          'https://picsum.photos/200/100?random=3',
          'https://picsum.photos/200/100?random=4',
          'https://picsum.photos/200/100?random=5',
          'https://picsum.photos/200/100?random=6'
        ]
      }
    }
  }
}
</script>
