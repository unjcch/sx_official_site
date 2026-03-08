<template>
  <div class="py-12 md:py-16 bg-gray-50">
    <div class="container mx-auto px-4">
      <div class="max-w-3xl mx-auto">
        <h1 class="text-3xl md:text-4xl font-bold mb-4">{{ $t('adminPage.title') }}</h1>
        <p class="text-gray-600 mb-8">
          {{ $t('adminPage.intro') }}
        </p>

        <div class="rounded-xl border border-yellow-200 bg-yellow-50 px-6 py-5 text-sm text-yellow-900 shadow-sm">
          <p class="font-semibold mb-2">{{ $t('adminPage.placeholderTitle') }}</p>
          <p class="leading-relaxed">
            {{ $t('adminPage.placeholderText') }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

