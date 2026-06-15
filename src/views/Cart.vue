<template>
  <div class="min-h-[calc(100vh-200px)] bg-gray-50 py-8">
    <div class="container-main">
      <h1 class="text-3xl font-bold text-gray-800 mb-8">🛒 购物车</h1>

      <div v-if="cartStore.items.length > 0" class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <!-- 购物车项目 -->
        <div class="lg:col-span-2">
          <div class="bg-white rounded-lg shadow-lg overflow-hidden">
            <!-- 表头 -->
            <div class="bg-gray-100 px-6 py-4 flex items-center font-bold text-gray-700">
              <div class="flex-1">商品</div>
              <div class="w-24 text-center">单价</div>
              <div class="w-32 text-center">数量</div>
              <div class="w-24 text-right">小计</div>
              <div class="w-12 text-center">操作</div>
            </div>

            <!-- 购物车商品 -->
            <div v-for="item in cartStore.items" :key="item.product.id" class="border-b hover:bg-gray-50 transition">
              <div class="px-6 py-4 flex items-center gap-4">
                <!-- 商品信息 -->
                <div class="flex-1 flex items-center gap-4">
                  <img
                    :src="item.product.image"
                    :alt="item.product.name"
                    class="w-20 h-20 object-cover rounded"
                  />
                  <div class="flex-1">
                    <h3 class="font-semibold text-gray-800 hover:text-red-500 cursor-pointer">
                      {{ item.product.name }}
                    </h3>
                    <p class="text-sm text-gray-500">{{ item.product.category }}</p>
                  </div>
                </div>

                <!-- 单价 -->
                <div class="w-24 text-center text-gray-700 font-semibold">
                  ¥{{ item.product.price }}
                </div>

                <!-- 数量 -->
                <div class="w-32 flex items-center justify-center gap-2">
                  <button
                    @click="cartStore.updateQuantity(item.product.id, item.quantity - 1)"
                    class="bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded transition"
                  >
                    −
                  </button>
                  <input
                    :value="item.quantity"
                    @input="(e) => cartStore.updateQuantity(item.product.id, parseInt((e.target as HTMLInputElement).value))"
                    type="number"
                    min="1"
                    class="w-12 text-center border border-gray-300 rounded py-1 focus:outline-none focus:border-red-500"
                  />
                  <button
                    @click="cartStore.updateQuantity(item.product.id, item.quantity + 1)"
                    class="bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded transition"
                  >
                    +
                  </button>
                </div>

                <!-- 小计 -->
                <div class="w-24 text-right font-bold text-red-500">
                  ¥{{ (item.product.price * item.quantity).toFixed(2) }}
                </div>

                <!-- 删除按钮 -->
                <button
                  @click="cartStore.removeItem(item.product.id)"
                  class="w-12 text-center text-red-500 hover:text-red-700 font-bold transition"
                >
                  🗑️
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- 订单汇总 -->
        <div class="lg:col-span-1">
          <div class="bg-white rounded-lg shadow-lg p-6 sticky top-20">
            <h2 class="text-xl font-bold text-gray-800 mb-6">订单汇总</h2>

            <!-- 订单明细 -->
            <div class="space-y-4 mb-6 pb-6 border-b">
              <div class="flex justify-between text-gray-700">
                <span>商品小计：</span>
                <span class="font-semibold">¥{{ cartStore.subtotal.toFixed(2) }}</span>
              </div>
              <div class="flex justify-between text-gray-700">
                <span>运费：</span>
                <span class="font-semibold" :class="cartStore.shippingFee === 0 ? 'text-green-600' : ''">
                  {{ cartStore.shippingFee === 0 ? '免费' : '¥' + cartStore.shippingFee.toFixed(2) }}
                </span>
              </div>
              <div v-if="cartStore.subtotal > 0 && cartStore.subtotal < 100" class="text-xs text-orange-600 bg-orange-50 p-2 rounded">
                📦 满 ¥100 即可免运费
              </div>
            </div>

            <!-- 总价 -->
            <div class="flex justify-between items-center mb-6">
              <span class="text-lg font-bold text-gray-800">合计：</span>
              <span class="text-3xl font-bold text-red-500">¥{{ cartStore.total.toFixed(2) }}</span>
            </div>

            <!-- 结算按钮 -->
            <button
              @click="handleCheckout"
              class="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-lg transition text-lg mb-3"
            >
              💳 去结算
            </button>

            <!-- 继续购物 -->
            <RouterLink
              to="/"
              class="w-full block text-center bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 rounded-lg transition"
            >
              继续购物
            </RouterLink>

            <!-- 清空购物车 -->
            <button
              @click="handleClearCart"
              class="w-full mt-3 text-gray-500 hover:text-red-500 text-sm transition"
            >
              清空购物车
            </button>
          </div>
        </div>
      </div>

      <!-- 空购物车 -->
      <div v-else class="bg-white rounded-lg shadow-lg p-12 text-center">
        <div class="text-6xl mb-4">🛒</div>
        <p class="text-gray-500 text-xl mb-6">购物车是空的</p>
        <RouterLink
          to="/"
          class="inline-block bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-8 rounded-lg transition"
        >
          去逛逛
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useCartStore } from '@/stores/cartStore'

const cartStore = useCartStore()

const handleCheckout = () => {
  alert('感谢您的购买！订单已提交。')
  cartStore.clearCart()
}

const handleClearCart = () => {
  if (confirm('确定要清空购物车吗？')) {
    cartStore.clearCart()
  }
}
</script>

<style scoped>
</style>
