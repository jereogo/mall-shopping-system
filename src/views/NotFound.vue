<template>
  <div class="min-h-[calc(100vh-200px)] flex items-center justify-center bg-gray-50">
    <div class="text-center">
      <div class="text-6xl mb-4">🚫</div>
      <h1 class="text-4xl font-bold text-gray-800 mb-4">404</h1>
      <p class="text-xl text-gray-600 mb-8">页面不存在</p>
      <RouterLink
        to="/"
        class="inline-block bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-8 rounded-lg transition"
      >
        返回首页
      </RouterLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<style scoped>
</style>
