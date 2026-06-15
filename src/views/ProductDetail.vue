<template>
  <div class="min-h-[calc(100vh-200px)] bg-gray-50 py-8">
    <div class="container-main">
      <div v-if="product" class="bg-white rounded-lg shadow-lg overflow-hidden">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
          <!-- 图片展示 -->
          <div>
            <!-- 主图 -->
            <div class="bg-gray-200 rounded-lg overflow-hidden mb-4">
              <img
                :src="currentImage"
                :alt="product.name"
                class="w-full h-96 object-cover"
              />
            </div>
            
            <!-- 缩略图 -->
            <div v-if="product.images" class="flex gap-2">
              <button
                v-for="(image, index) in product.images"
                :key="index"
                @click="currentImage = image"
                :class="['w-20 h-20 rounded-lg overflow-hidden border-2 transition',
                  currentImage === image ? 'border-red-500' : 'border-gray-300'
                ]"
              >
                <img :src="image" class="w-full h-full object-cover" />
              </button>
            </div>
          </div>

          <!-- 商品信息 -->
          <div>
            <!-- 分类 -->
            <div class="text-gray-500 text-sm mb-2">{{ product.category }}</div>
            
            <!-- 名称 -->
            <h1 class="text-3xl font-bold text-gray-800 mb-4">{{ product.name }}</h1>
            
            <!-- 评分和销量 -->
            <div class="flex items-center gap-6 mb-6 pb-6 border-b">
              <div v-if="product.rating" class="flex items-center">
                <span class="text-2xl">⭐</span>
                <span class="ml-2 text-gray-700">{{ product.rating }} 分</span>
              </div>
              <div v-if="product.sales" class="text-gray-700">
                销量: {{ product.sales }}
              </div>
            </div>
            
            <!-- 价格 -->
            <div class="mb-6">
              <div class="flex items-center gap-4">
                <span class="text-4xl font-bold text-red-500">¥{{ product.price }}</span>
                <span v-if="product.originalPrice" class="text-2xl text-gray-400 line-through">
                  ¥{{ product.originalPrice }}
                </span>
              </div>
              <p v-if="product.originalPrice" class="text-green-600 font-semibold mt-2">
                节省: ¥{{ (product.originalPrice - product.price).toFixed(2) }}
              </p>
            </div>
            
            <!-- 库存 -->
            <div class="mb-6 pb-6 border-b">
              <p class="text-gray-700">
                库存:
                <span :class="product.stock > 0 ? 'text-green-600' : 'text-red-600'" class="font-bold">
                  {{ product.stock > 0 ? `${product.stock} 件` : '缺货' }}
                </span>
              </p>
            </div>
            
            <!-- 描述 -->
            <div class="mb-8">
              <h3 class="font-bold text-gray-800 mb-2">商品描述</h3>
              <p class="text-gray-600 leading-relaxed">{{ product.description }}</p>
            </div>
            
            <!-- 数量选择 -->
            <div class="mb-8">
              <label class="block text-gray-700 font-semibold mb-3">购买数量</label>
              <div class="flex items-center gap-2">
                <button
                  @click="quantity = Math.max(1, quantity - 1)"
                  class="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded transition"
                >
                  −
                </button>
                <input
                  v-model.number="quantity"
                  type="number"
                  min="1"
                  :max="product.stock"
                  class="w-16 text-center border border-gray-300 rounded py-2 focus:outline-none focus:border-red-500"
                />
                <button
                  @click="quantity = Math.min(product.stock, quantity + 1)"
                  class="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded transition"
                >
                  +
                </button>
              </div>
            </div>
            
            <!-- 加入购物车按钮 -->
            <div class="flex gap-4">
              <button
                @click="handleAddToCart"
                :disabled="product.stock === 0"
                class="flex-1 bg-red-500 hover:bg-red-600 disabled:bg-gray-400 text-white font-bold py-3 rounded-lg transition text-lg"
              >
                🛒 加入购物车
              </button>
              <button
                @click="handleBuyNow"
                :disabled="product.stock === 0"
                class="flex-1 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 text-white font-bold py-3 rounded-lg transition text-lg"
              >
                💳 立即购买
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <div v-else class="text-center py-12">
        <p class="text-gray-500 text-xl">商品不存在</p>
        <RouterLink to="/" class="text-red-500 hover:text-red-600 font-semibold mt-4 inline-block">
          返回首页
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { useProductStore } from '@/stores/productStore'
import { useCartStore } from '@/stores/cartStore'

const route = useRoute()
const router = useRouter()
const productStore = useProductStore()
const cartStore = useCartStore()

const quantity = ref(1)
const currentImage = ref('')

const product = computed(() => {
  const id = parseInt(route.params.id as string)
  return productStore.getProductById(id)
})

const handleAddToCart = () => {
  if (product.value) {
    cartStore.addItem(product.value, quantity.value)
    alert(`已添加 ${quantity.value} 件到购物车！`)
  }
}

const handleBuyNow = () => {
  handleAddToCart()
  router.push({ name: 'Cart' })
}

onMounted(() => {
  if (product.value) {
    currentImage.value = product.value.image
  }
})
</script>

<style scoped>
</style>
