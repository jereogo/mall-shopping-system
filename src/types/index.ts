export interface User {
  id: string
  username: string
  email: string
  phone: string
  address: string
  avatar?: string
}

export interface Product {
  id: number
  name: string
  price: number
  originalPrice?: number
  image: string
  images?: string[]
  description: string
  category: string
  stock: number
  rating?: number
  sales?: number
}

export interface CartItem {
  id: number
  product: Product
  quantity: number
}

export interface Order {
  id: string
  userId: string
  items: CartItem[]
  totalAmount: number
  status: 'pending' | 'completed' | 'cancelled'
  createdAt: string
  updatedAt: string
}
