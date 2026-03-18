// 商品类型
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: string;
  tags: string[];
  rating: number;
  sales: number;
  stock: number;
  specifications: Record<string, string>;
}

// 购物车商品类型
export interface CartItem {
  product: Product;
  quantity: number;
  selected: boolean;
}

// 订单类型
export interface Order {
  id: string;
  items: CartItem[];
  totalAmount: number;
  status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
  address: Address;
  paymentMethod: string;
}

// 地址类型
export interface Address {
  id: string;
  name: string;
  phone: string;
  province: string;
  city: string;
  district: string;
  detail: string;
  isDefault: boolean;
}

// 用户类型
export interface User {
  id: string;
  name: string;
  avatar: string;
  phone: string;
  email: string;
}

// 分类类型
export interface Category {
  id: string;
  name: string;
  icon: string;
  children?: Category[];
}
