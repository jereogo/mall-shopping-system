<template>
  <div class="min-h-[calc(100vh-200px)] flex items-center justify-center bg-gray-100">
    <div class="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
      <h1 class="text-2xl font-bold text-center text-gray-800 mb-8">��建账户</h1>

      <form @submit.prevent="handleRegister" class="space-y-4">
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

        <!-- 邮箱 -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-2">邮箱</label>
          <input
            v-model="form.email"
            type="email"
            placeholder="请输入邮箱"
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

        <!-- 确认密码 -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-2">确认密码</label>
          <input
            v-model="form.confirmPassword"
            type="password"
            placeholder="请确认密码"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500"
            required
          />
        </div>

        <!-- 错误信息 -->
        <div v-if="error" class="p-3 bg-red-100 text-red-700 rounded-lg text-sm">
          {{ error }}
        </div>

        <!-- 注册按钮 -->
        <button
          type="submit"
          :disabled="loading"
          class="w-full bg-red-500 hover:bg-red-600 disabled:bg-gray-400 text-white font-bold py-2 rounded-lg transition"
        >
          {{ loading ? '注册中...' : '注册' }}
        </button>
      </form>

      <!-- 登录链接 -->
      <div class="mt-6 text-center">
        <p class="text-gray-600">
          已有账户？
          <RouterLink to="/login" class="text-red-500 hover:text-red-600 font-semibold">
            立即登录
          </RouterLink>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

const router = useRouter()
const authStore = useAuthStore()

const form = ref({
  username: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const error = ref('')
const loading = ref(false)

const handleRegister = async () => {
  try {
    error.value = ''
    
    if (!form.value.username || !form.value.email || !form.value.password) {
      error.value = '请填写所有字段'
      return
    }
    
    if (form.value.password !== form.value.confirmPassword) {
      error.value = '两次密码不一致'
      return
    }
    
    if (form.value.password.length < 6) {
      error.value = '密码至少6个字符'
      return
    }
    
    loading.value = true
    
    await new Promise(resolve => setTimeout(resolve, 500))
    
    authStore.register(
      form.value.username,
      form.value.password,
      form.value.email
    )
    
    router.push({ name: 'Home' })
  } catch (err: any) {
    error.value = err.message || '注册失败'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
</style>
