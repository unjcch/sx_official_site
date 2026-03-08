<template>
  <div class="py-12 md:py-16 bg-gray-50">
    <div class="container mx-auto px-4">
      <div class="max-w-4xl mx-auto mb-10 text-center">
        <h1 class="text-3xl md:text-4xl font-bold mb-3">{{ pageData.title }}</h1>
        <p class="text-gray-600">
          {{ pageData.intro }}
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <!-- 联系方式 -->
        <section class="bg-white rounded-xl p-6 md:p-8 shadow-md">
          <h2 class="text-xl font-semibold mb-4">{{ pageData.contactTitle }}</h2>
          <div class="space-y-4">
            <div class="flex items-start gap-3">
              <div class="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <p class="text-sm text-gray-500">地址</p>
                <p class="text-gray-800">{{ pageData.address }}</p>
              </div>
            </div>

            <div class="flex items-start gap-3">
              <div class="flex-shrink-0 w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <p class="text-sm text-gray-500">电话</p>
                <p class="text-gray-800">{{ pageData.phone }}</p>
              </div>
            </div>

            <div class="flex items-start gap-3">
              <div class="flex-shrink-0 w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <svg class="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p class="text-sm text-gray-500">邮箱</p>
                <p class="text-gray-800">{{ pageData.email }}</p>
              </div>
            </div>
          </div>

          <div class="mt-6 pt-4 border-t border-gray-100">
            <p class="text-xs text-gray-400 flex items-center gap-2">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {{ pageData.contactNote }}
            </p>
          </div>
        </section>

        <!-- 在线留言表单 -->
        <section class="bg-white rounded-xl p-6 md:p-8 shadow-md">
          <h2 class="text-xl font-semibold mb-4">{{ pageData.formTitle }}</h2>
          <p class="text-gray-600 mb-6 text-sm">
            {{ pageData.formIntro }}
          </p>

          <!-- 提交成功提示 -->
          <div v-if="submitSuccess" class="text-center py-8">
            <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 class="text-lg font-semibold text-gray-800 mb-2">提交成功</h3>
            <p class="text-gray-600 text-sm mb-4">感谢您的留言，我们会尽快与您联系</p>
            <button
              @click="resetForm"
              class="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              继续留言
            </button>
          </div>

          <!-- 表单 -->
          <form v-else @submit.prevent="submitForm" class="space-y-4">
            <!-- 姓名 -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                姓名 <span class="text-red-500">*</span>
              </label>
              <input
                v-model="form.name"
                type="text"
                :class="[
                  'w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition',
                  errors.name ? 'border-red-500 bg-red-50' : 'border-gray-300'
                ]"
                placeholder="请输入您的姓名"
              />
              <p v-if="errors.name" class="mt-1 text-xs text-red-500">{{ errors.name }}</p>
            </div>

            <!-- 联系方式 -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  电话 <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="form.phone"
                  type="tel"
                  :class="[
                    'w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition',
                    errors.phone ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  ]"
                  placeholder="请输入电话号码"
                />
                <p v-if="errors.phone" class="mt-1 text-xs text-red-500">{{ errors.phone }}</p>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  邮箱
                </label>
                <input
                  v-model="form.email"
                  type="email"
                  :class="[
                    'w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition',
                    errors.email ? 'border-red-500 bg-red-50' : 'border-gray-300'
                  ]"
                  placeholder="请输入邮箱地址"
                />
                <p v-if="errors.email" class="mt-1 text-xs text-red-500">{{ errors.email }}</p>
              </div>
            </div>

            <!-- 留言内容 -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                留言内容 <span class="text-red-500">*</span>
              </label>
              <textarea
                v-model="form.message"
                rows="4"
                :class="[
                  'w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition resize-none',
                  errors.message ? 'border-red-500 bg-red-50' : 'border-gray-300'
                ]"
                placeholder="请详细描述您的需求..."
              ></textarea>
              <div class="flex justify-between mt-1">
                <p v-if="errors.message" class="text-xs text-red-500">{{ errors.message }}</p>
                <p class="text-xs text-gray-400 ml-auto">{{ form.message.length }}/500</p>
              </div>
            </div>

            <!-- 提交按钮 -->
            <button
              type="submit"
              :disabled="submitting"
              class="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <svg v-if="submitting" class="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {{ submitting ? '提交中...' : '提交留言' }}
            </button>

            <!-- 提示 -->
            <div class="space-y-1 text-xs text-gray-400 pt-2">
              <p class="flex items-center gap-1">
                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {{ pageData.formTip1 }}
              </p>
              <p class="flex items-center gap-1">
                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {{ pageData.formTip2 }}
              </p>
            </div>
          </form>
        </section>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ContactPage',
  data() {
    return {
      pageData: {
        title: '',
        intro: '',
        contactTitle: '',
        address: '',
        phone: '',
        email: '',
        contactNote: '',
        formTitle: '',
        formIntro: '',
        formTip1: '',
        formTip2: ''
      },
      form: {
        name: '',
        phone: '',
        email: '',
        message: ''
      },
      errors: {},
      submitting: false,
      submitSuccess: false
    }
  },
  async mounted() {
    const { fetchData } = useApi()
    this.pageData = await fetchData('/api/contact')
  },
  methods: {
    validateForm() {
      this.errors = {}
      let isValid = true

      // 姓名验证
      if (!this.form.name.trim()) {
        this.errors.name = '请输入您的姓名'
        isValid = false
      } else if (this.form.name.trim().length < 2) {
        this.errors.name = '姓名至少2个字符'
        isValid = false
      }

      // 电话验证
      if (!this.form.phone.trim()) {
        this.errors.phone = '请输入电话号码'
        isValid = false
      } else if (!/^[\d\s\-+()]{7,20}$/.test(this.form.phone)) {
        this.errors.phone = '请输入有效的电话号码'
        isValid = false
      }

      // 邮箱验证（可选）
      if (this.form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.form.email)) {
        this.errors.email = '请输入有效的邮箱地址'
        isValid = false
      }

      // 留言内容验证
      if (!this.form.message.trim()) {
        this.errors.message = '请输入留言内容'
        isValid = false
      } else if (this.form.message.trim().length < 10) {
        this.errors.message = '留言内容至少10个字符'
        isValid = false
      } else if (this.form.message.length > 500) {
        this.errors.message = '留言内容不能超过500个字符'
        isValid = false
      }

      return isValid
    },
    async submitForm() {
      if (!this.validateForm()) return

      this.submitting = true

      // 模拟提交延迟
      await new Promise(resolve => setTimeout(resolve, 1500))

      // 模拟提交成功
      this.submitting = false
      this.submitSuccess = true

      // 可以在这里调用实际的 API 提交数据
      console.log('表单提交数据:', { ...this.form })
    },
    resetForm() {
      this.form = {
        name: '',
        phone: '',
        email: '',
        message: ''
      }
      this.errors = {}
      this.submitSuccess = false
    }
  }
}
</script>
