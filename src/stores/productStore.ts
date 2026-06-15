import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Product } from '@/types'

export const useProductStore = defineStore('product', () => {
  const products = ref<Product[]>([
    {
      id: 1,
      name: '高级无线耳机',
      price: 599,
      originalPrice: 899,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=400&fit=crop'
      ],
      description: '高品质音效，长续航，舒适佩戴',
      category: '电子产品',
      stock: 50,
      rating: 4.8,
      sales: 1250
    },
    {
      id: 2,
      name: '智能手表',
      price: 799,
      originalPrice: 1299,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=400&fit=crop'
      ],
      description: '健康监测，消息提醒，运动追踪',
      category: '电子产品',
      stock: 30,
      rating: 4.6,
      sales: 856
    },
    {
      id: 3,
      name: '4K高清摄像头',
      price: 1299,
      originalPrice: 1999,
      image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=400&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-161153273657-fb5e66d31a5e?w=400&h=400&fit=crop'
      ],
      description: '专业级4K拍摄，防抖技术',
      category: '摄影器材',
      stock: 20,
      rating: 4.9,
      sales: 632
    },
    {
      id: 4,
      name: '轻薄笔记本电脑',
      price: 4999,
      originalPrice: 6999,
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1588872657840-790ff3bde08c?w=400&h=400&fit=crop'
      ],
      description: '性能强劲，轻薄便携，长续航',
      category: '电脑',
      stock: 15,
      rating: 4.7,
      sales: 445
    },
    {
      id: 5,
      name: '机械键盘',
      price: 399,
      originalPrice: 599,
      image: 'https://images.unsplash.com/photo-1587829191301-dc798b83add3?w=400&h=400&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1587829191301-dc798b83add3?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1607992845537-e47a9f6e4b91?w=400&h=400&fit=crop'
      ],
      description: '青轴设计，RGB背光，人体工学',
      category: '配件',
      stock: 100,
      rating: 4.5,
      sales: 2103
    },
    {
      id: 6,
      name: '无线鼠标',
      price: 129,
      originalPrice: 199,
      image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop'
      ],
      description: '精准定位，长续航，多设备连接',
      category: '配件',
      stock: 200,
      rating: 4.4,
      sales: 5432
    },
    {
      id: 7,
      name: '便携式充电宝',
      price: 129,
      originalPrice: 199,
      image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1622197700838-f1be8291cc89?w=400&h=400&fit=crop'
      ],
      description: '20000mAh容量，快速充电，轻便小巧',
      category: '配件',
      stock: 150,
      rating: 4.3,
      sales: 3256
    },
    {
      id: 8,
      name: '防蓝光护目镜',
      price: 89,
      originalPrice: 149,
      image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop',
      images: [
        'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop',
        'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop'
      ],
      description: '有效护眼，舒适耐戴，时尚设计',
      category: '配件',
      stock: 300,
      rating: 4.2,
      sales: 4521
    }
  ])

  const categories = computed(() => {
    const cats = new Set(products.value.map(p => p.category))
    return Array.from(cats)
  })

  const getProductById = (id: number) => {
    return products.value.find(p => p.id === id)
  }

  const getProductsByCategory = (category: string) => {
    return products.value.filter(p => p.category === category)
  }

  const searchProducts = (query: string) => {
    const q = query.toLowerCase()
    return products.value.filter(
      p => p.name.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
    )
  }

  return {
    products,
    categories,
    getProductById,
    getProductsByCategory,
    searchProducts
  }
})
