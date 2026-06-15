import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { CartItem } from '@/types'

const STORAGE_KEY = 'mall_cart'

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])

  // 初始化 - 从 localStorage 恢复
  const initCart = () => {
    const savedCart = localStorage.getItem(STORAGE_KEY)
    if (savedCart) {
      items.value = JSON.parse(savedCart)
    }
  }

  // 保存到 localStorage
  const saveCart = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
  }

  // 添加到购物车
  const addItem = (product: any, quantity: number = 1) => {
    const existingItem = items.value.find(item => item.product.id === product.id)
    
    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      items.value.push({
        id: Date.now(),
        product,
        quantity
      })
    }
    
    saveCart()
  }

  // 删除购物车项目
  const removeItem = (id: number) => {
    items.value = items.value.filter(item => item.product.id !== id)
    saveCart()
  }

  // 更新数量
  const updateQuantity = (id: number, quantity: number) => {
    const item = items.value.find(item => item.product.id === id)
    if (item) {
      if (quantity <= 0) {
        removeItem(id)
      } else {
        item.quantity = quantity
        saveCart()
      }
    }
  }

  // 清空购物车
  const clearCart = () => {
    items.value = []
    saveCart()
  }

  // 计算商品总数
  const totalCount = computed(() => {
    return items.value.reduce((sum, item) => sum + item.quantity, 0)
  })

  // 计算小计
  const subtotal = computed(() => {
    return items.value.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  })

  // 计算运费（满100免运费）
  const shippingFee = computed(() => {
    return subtotal.value >= 100 ? 0 : 10
  })

  // 计算总价
  const total = computed(() => {
    return subtotal.value + shippingFee.value
  })

  return {
    items,
    totalCount,
    subtotal,
    shippingFee,
    total,
    initCart,
    saveCart,
    addItem,
    removeItem,
    updateQuantity,
    clearCart
  }
})
