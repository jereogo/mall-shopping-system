<template>
  <div>
    <!-- 广告轮播 -->
    <section class="bg-white mb-8 mt-4">
      <div class="container-main">
        <div class="h-64 bg-gradient-to-r from-red-500 to-orange-400 rounded-lg overflow-hidden flex items-center justify-center text-white text-3xl font-bold">
          🎉 欢迎来到 Mall 购物系统
          <span class="ml-4 text-xl">| 享受购物的快乐</span>
        </div>
      </div>
    </section>

    <!-- 分类导航 -->
    <section class="bg-white mb-8">
      <div class="container-main py-4">
        <div class="flex overflow-x-auto space-x-4 pb-2">
          <button
            @click="selectedCategory = null"
            :class="['px-6 py-2 rounded-full whitespace-nowrap font-semibold transition',
              selectedCategory === null
                ? 'bg-red-500 text-white'
                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
            ]"
          >
            🏪 全部商品
          </button>
          <button
            v-for="category in productStore.categories"
            :key="category"
            @click="selectedCategory = category"
            :class="['px-6 py-2 rounded-full whitespace-nowrap font-semibold transition',
              selectedCategory === category
                ? 'bg-red-500 text-white'
                : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
            ]"
          >
            {{ category }}
          </button>
        </div>
      </div>
    </section>

    <!-- 商品列表 -->
    <section class="mb-12">
      <div class="container-main">
        <h2 class="text-2xl font-bold text-gray-800 mb-6">{{ selectedCategory || '热销商品' }}</h2>
        
        <div v-if="displayedProducts.length > 0" class="product-grid">
          <ProductCard
            v-for="product in displayedProducts"
            :key="product.id"
            :product="product"
          />
        </div>
        
        <div v-else class="text-center py-12 text-gray-500">
          <p class="text-xl">暂无商品</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useProductStore } from '@/stores/productStore'
import ProductCard from '@/components/ProductCard.vue'

const route = useRoute()
const productStore = useProductStore()
const selectedCategory = ref<string | null>(null)

const displayedProducts = computed(() => {
  const search = route.query.search as string
  
  if (search) {
    return productStore.searchProducts(search)
  }
  
  if (selectedCategory.value) {
    return productStore.getProductsByCategory(selectedCategory.value)
  }
  
  return productStore.products
})

onMounted(() => {
  if (route.query.search) {
    selectedCategory.value = null
  }
})
</script>

<style scoped>
</style>
