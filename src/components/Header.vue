<template>
  <header class="bg-white shadow-md sticky top-0 z-50">
    <div class="container-main">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <RouterLink to="/" class="flex items-center text-2xl font-bold text-red-500">
          🛍️ Mall
        </RouterLink>

        <!-- 搜索栏 -->
        <div class="flex-1 max-w-md mx-8">
          <div class="relative">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="搜索商品..."
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500"
              @keyup.enter="handleSearch"
            />
            <button
              @click="handleSearch"
              class="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500"
            >
              🔍
            </button>
          </div>
        </div>

        <!-- 导航菜单 -->
        <nav class="flex items-center space-x-6">
          <!-- 购物车 -->
          <RouterLink
            to="/cart"
            class="relative text-gray-700 hover:text-red-500 transition font-semibold"
          >
            🛒 购物车
            <span
              v-if="cartStore.totalCount > 0"
              class="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center"
            >
              {{ cartStore.totalCount }}
            </span>
          </RouterLink>

          <!-- 用户菜单 -->
          <div class="relative group">
            <button class="text-gray-700 hover:text-red-500 transition font-semibold flex items-center space-x-1">
              👤
              <span>{{ authStore.isLoggedIn ? authStore.user?.username : '登录' }}</span>
            </button>
            <div class="absolute right-0 top-full hidden group-hover:block bg-white shadow-lg rounded-lg mt-1 py-2 min-w-40">
              <template v-if="authStore.isLoggedIn">
                <RouterLink
                  to="/user"
                  class="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-red-500"
                >
                  👤 我的信息
                </RouterLink>
                <button
                  @click="handleLogout"
                  class="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-red-500"
                >
                  🚪 登出
                </button>
              </template>
              <template v-else>
                <RouterLink
                  to="/login"
                  class="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-red-500"
                >
                  登录
                </RouterLink>
                <RouterLink
                  to="/register"
                  class="block px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-red-500"
                >
                  注册
                </RouterLink>
              </template>
            </div>
          </div>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'
import { useCartStore } from '@/stores/cartStore'

const router = useRouter()
const authStore = useAuthStore()
const cartStore = useCartStore()

const searchQuery = ref('')

const handleSearch = () => {
  if (searchQuery.value.trim()) {
    router.push({ name: 'Home', query: { search: searchQuery.value } })
    searchQuery.value = ''
  }
}

const handleLogout = () => {
  authStore.logout()
  router.push({ name: 'Home' })
}
</script>

<style scoped>
</style>
