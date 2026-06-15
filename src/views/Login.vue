<template>
  <div class="min-h-[calc(100vh-200px)] flex items-center justify-center bg-gray-100">
    <div class="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
      <h1 class="text-2xl font-bold text-center text-gray-800 mb-8">登录账户</h1>

      <form @submit.prevent="handleLogin" class="space-y-4">
        <!-- 用户名 -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-2">用户名</label>
          <input
            v-model="form.username"
            type="text"
            placeholder="请输入用户名"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500"
            required
          />
        </div>

        <!-- 密码 -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-2">密码</label>
          <input
            v-model="form.password"
            type="password"
            placeholder="请输入密码"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500"
            required
          />
        </div>

        <!-- 错误信息 -->
        <div v-if="error" class="p-3 bg-red-100 text-red-700 rounded-lg text-sm">
          {{ error }}
        </div>

        <!-- 登录按钮 -->
        <button
          type="submit"
          :disabled="loading"
          class="w-full bg-red-500 hover:bg-red-600 disabled:bg-gray-400 text-white font-bold py-2 rounded-lg transition"
        >
          {{ loading ? '登录中...' : '登录' }}
        </button>
      </form>

      <!-- 注册链接 -->
      <div class="mt-6 text-center">
        <p class="text-gray-600">
          没有账户？
          <RouterLink to="/register" class="text-red-500 hover:text-red-600 font-semibold">
            立即注册
          </RouterLink>
        </p>
      </div>

      <!-- 演示账户 -->
      <div class="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <p class="text-sm text-blue-700 font-semibold mb-2">演示账户：</p>
        <p class="text-xs text-blue-600">用户名: demo | 密码: 123456</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, useRoute, RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const form = ref({
  username: 'demo',
  password: '123456'
})

const error = ref('')
const loading = ref(false)

const handleLogin = async () => {
  try {
    error.value = ''
    loading.value = true
    
    await new Promise(resolve => setTimeout(resolve, 500))
    
    authStore.login(form.value.username, form.value.password)
    
    const redirect = route.query.redirect as string
    router.push(redirect || { name: 'Home' })
  } catch (err: any) {
    error.value = err.message || '登录失败'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
</style>
