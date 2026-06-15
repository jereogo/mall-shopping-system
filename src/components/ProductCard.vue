<template>
  <div
    class="bg-white rounded-lg shadow-md hover:shadow-xl transition cursor-pointer overflow-hidden"
    @click="handleClick"
  >
    <!-- 商品图片 -->
    <div class="relative w-full h-48 bg-gray-200 overflow-hidden group">
      <img
        :src="product.image"
        :alt="product.name"
        class="w-full h-full object-cover group-hover:scale-110 transition duration-300"
      />
      <!-- 优惠标签 -->
      <div v-if="product.originalPrice" class="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded text-sm font-bold">
        -{{ Math.round((1 - product.price / product.originalPrice) * 100) }}%
      </div>
    </div>

    <!-- 商品信息 -->
    <div class="p-4">
      <!-- 商品名称 -->
      <h3 class="text-sm font-semibold text-gray-800 line-clamp-2 mb-2 h-10">
        {{ product.name }}
      </h3>

      <!-- 商品评分和销量 -->
      <div class="flex items-center justify-between text-xs text-gray-500 mb-2">
        <span v-if="product.rating" class="flex items-center">
          ⭐ {{ product.rating }}
        </span>
        <span v-if="product.sales">销量: {{ product.sales }}</span>
      </div>

      <!-- 价格 -->
      <div class="flex items-center justify-between mb-4">
        <div>
          <span class="text-lg font-bold text-red-500">¥{{ product.price }}</span>
          <span v-if="product.originalPrice" class="text-sm text-gray-400 line-through ml-2">
            ¥{{ product.originalPrice }}
          </span>
        </div>
      </div>

      <!-- 按钮 -->
      <div class="flex gap-2">
        <button
          @click.stop="handleAddToCart"
          class="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded font-semibold transition"
        >
          加入购物车
        </button>
        <button
          @click.stop="handleClick"
          class="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded font-semibold transition"
        >
          详情
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cartStore'
import type { Product } from '@/types'

const props = defineProps<{
  product: Product
}>()

const router = useRouter()
const cartStore = useCartStore()

const handleClick = () => {
  router.push({ name: 'ProductDetail', params: { id: props.product.id } })
}

const handleAddToCart = () => {
  cartStore.addItem(props.product, 1)
  alert('已添加到购物车！')
}
</script>

<style scoped>
</style>
