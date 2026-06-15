import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User } from '@/types'

const STORAGE_KEY = 'mall_user'
const TOKEN_KEY = 'mall_token'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const isLoggedIn = computed(() => !!user.value)

  // 初始化 - 从 localStorage 恢复
  const initAuth = () => {
    const savedUser = localStorage.getItem(STORAGE_KEY)
    if (savedUser) {
      user.value = JSON.parse(savedUser)
    }
  }

  // 登录
  const login = (username: string, password: string) => {
    if (!username || !password) {
      throw new Error('用户名和密码不能为空')
    }

    const newUser: User = {
      id: Date.now().toString(),
      username,
      email: `${username}@example.com`,
      phone: '13800138000',
      address: '北京市朝阳区'
    }

    user.value = newUser
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser))
    localStorage.setItem(TOKEN_KEY, 'token_' + Date.now())
  }

  // 注册
  const register = (username: string, password: string, email: string) => {
    if (!username || !password || !email) {
      throw new Error('请填写所有字段')
    }

    const newUser: User = {
      id: Date.now().toString(),
      username,
      email,
      phone: '',
      address: ''
    }

    user.value = newUser
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser))
    localStorage.setItem(TOKEN_KEY, 'token_' + Date.now())
  }

  // 登出
  const logout = () => {
    user.value = null
    localStorage.removeItem(STORAGE_KEY)
    localStorage.removeItem(TOKEN_KEY)
  }

  // 更新用户信息
  const updateUser = (updates: Partial<User>) => {
    if (user.value) {
      user.value = { ...user.value, ...updates }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user.value))
    }
  }

  return {
    user,
    isLoggedIn,
    initAuth,
    login,
    register,
    logout,
    updateUser
  }
})
