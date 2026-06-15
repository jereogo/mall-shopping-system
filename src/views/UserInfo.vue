<template>
  <div class="min-h-[calc(100vh-200px)] bg-gray-50 py-8">
    <div class="container-main">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- 用户菜单 -->
        <div class="md:col-span-1">
          <div class="bg-white rounded-lg shadow-lg p-6 sticky top-20">
            <h3 class="font-bold text-gray-800 mb-4 text-lg">👤 我的账户</h3>
            <nav class="space-y-2">
              <button
                v-for="item in menuItems"
                :key="item.key"
                @click="activeTab = item.key"
                :class="[
                  'w-full text-left px-4 py-2 rounded transition',
                  activeTab === item.key
                    ? 'bg-red-500 text-white font-semibold'
                    : 'text-gray-700 hover:bg-gray-100'
                ]"
              >
                {{ item.icon }} {{ item.label }}
              </button>
            </nav>
          </div>
        </div>

        <!-- 内容区域 -->
        <div class="md:col-span-2">
          <!-- 基本信息 -->
          <div v-if="activeTab === 'info'" class="bg-white rounded-lg shadow-lg p-8">
            <h2 class="text-2xl font-bold text-gray-800 mb-8">基本信息</h2>
            
            <form @submit.prevent="handleSaveInfo" class="space-y-6">
              <!-- 用户名 -->
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">用户名</label>
                <input
                  v-model="editUser.username"
                  type="text"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500"
                />
              </div>

              <!-- 邮箱 -->
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">邮箱</label>
                <input
                  v-model="editUser.email"
                  type="email"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500"
                />
              </div>

              <!-- 电话 -->
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">电话</label>
                <input
                  v-model="editUser.phone"
                  type="tel"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500"
                />
              </div>

              <!-- 地址 -->
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">收货地址</label>
                <textarea
                  v-model="editUser.address"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-red-500 h-24 resize-none"
                />
              </div>

              <!-- 保存按钮 -->
              <div class="flex gap-4">
                <button
                  type="submit"
                  class="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-8 rounded-lg transition"
                >
                  💾 保存信息
                </button>
                <button
                  type="button"
                  @click="resetForm"
                  class="bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-8 rounded-lg transition"
                >
                  ↺ 取消
                </button>
              </div>
            </form>
          </div>

          <!-- 订单历史 -->
          <div v-if="activeTab === 'orders'" class="bg-white rounded-lg shadow-lg p-8">
            <h2 class="text-2xl font-bold text-gray-800 mb-8">订单历史</h2>
            
            <div class="space-y-4">
              <div v-if="orders.length > 0">
                <div v-for="order in orders" :key="order.id" class="border-l-4 border-red-500 pl-4 py-4 bg-gray-50 p-4 rounded">
                  <div class="flex justify-between items-start mb-2">
                    <div>
                      <p class="font-semibold text-gray-800">订单号: {{ order.id }}</p>
                      <p class="text-sm text-gray-500">{{ new Date(order.createdAt).toLocaleString('zh-CN') }}</p>
                    </div>
                    <span
                      :class="[
                        'px-3 py-1 rounded text-sm font-semibold',
                        order.status === 'completed'
                          ? 'bg-green-100 text-green-700'
                          : order.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-700'
                          : 'bg-red-100 text-red-700'
                      ]"
                    >
                      {{ order.status === 'completed' ? '已完成' : order.status === 'pending' ? '待发货' : '已取消' }}
                    </span>
                  </div>
                  <p class="text-lg font-bold text-red-500">合计: ¥{{ order.totalAmount.toFixed(2) }}</p>
                  <p class="text-sm text-gray-600 mt-2">{{ order.items.length }} 件商品</p>
                </div>
              </div>
              <div v-else class="text-center py-8 text-gray-500">
                <p>暂无订单历史</p>
              </div>
            </div>
          </div>

          <!-- 地址管理 -->
          <div v-if="activeTab === 'address'" class="bg-white rounded-lg shadow-lg p-8">
            <h2 class="text-2xl font-bold text-gray-800 mb-8">地址管理</h2>
            
            <div class="space-y-4">
              <div class="border-l-4 border-red-500 p-4 bg-gray-50 rounded">
                <div class="flex justify-between items-start mb-2">
                  <div>
                    <p class="font-semibold text-gray-800">默认地址</p>
                    <p class="text-gray-600 mt-2">{{ authStore.user?.address }}</p>
                  </div>
                  <button class="text-red-500 hover:text-red-700 text-sm font-semibold">
                    编辑
                  </button>
                </div>
              </div>
              
              <button class="w-full mt-6 border-2 border-dashed border-gray-300 rounded-lg py-8 text-gray-500 hover:text-red-500 hover:border-red-500 transition">
                + 添加新地址
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useAuthStore } from '@/stores/authStore'

const authStore = useAuthStore()

const activeTab = ref('info')
const menuItems = [
  { key: 'info', label: '基本信息', icon: '👤' },
  { key: 'orders', label: '订单历史', icon: '📦' },
  { key: 'address', label: '地址管理', icon: '📍' }
]

const editUser = reactive({
  username: authStore.user?.username || '',
  email: authStore.user?.email || '',
  phone: authStore.user?.phone || '',
  address: authStore.user?.address || ''
})

const orders = [
  {
    id: 'ORD-2024-001',
    items: [
      { name: '高级无线耳机', price: 599, quantity: 1 }
    ],
    totalAmount: 599 + 10,
    status: 'completed' as const,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'ORD-2024-002',
    items: [
      { name: '智能手表', price: 799, quantity: 1 }
    ],
    totalAmount: 799 + 10,
    status: 'pending' as const,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  }
]

const handleSaveInfo = () => {
  if (authStore.user) {
    authStore.updateUser(editUser)
    alert('信息已保存！')
  }
}

const resetForm = () => {
  if (authStore.user) {
    editUser.username = authStore.user.username
    editUser.email = authStore.user.email
    editUser.phone = authStore.user.phone
    editUser.address = authStore.user.address
  }
}
</script>

<style scoped>
</style>
