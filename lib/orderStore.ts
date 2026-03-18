import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Order, CartItem, Address } from '@/types';

interface OrderState {
  orders: Order[];
  addOrder: (order: Omit<Order, 'id' | 'createdAt'>) => Order;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  cancelOrder: (orderId: string) => void;
  getOrderById: (orderId: string) => Order | undefined;
  getOrdersByStatus: (status: Order['status'] | 'all') => Order[];
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: [
        {
          id: 'ORD001',
          status: 'delivered',
          items: [
            {
              product: {
                id: '1',
                name: 'iPhone 15 Pro Max',
                description: 'A17 Pro 芯片，钛金属设计',
                price: 9999,
                image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?w=500',
                images: ['https://images.unsplash.com/photo-1696446701796-da61225697cc?w=500'],
                category: 'phone',
                tags: ['新品'],
                rating: 4.9,
                sales: 10000,
                stock: 500,
                specifications: { '存储': '256GB', '颜色': '钛金属' },
              },
              quantity: 1,
              selected: true,
            },
          ],
          totalAmount: 9999,
          createdAt: '2024-03-15T10:30:00Z',
          address: {
            id: '1',
            name: '张三',
            phone: '138****8888',
            province: '北京市',
            city: '北京市',
            district: '朝阳区',
            detail: '建国路88号SOHO现代城A座1201',
            isDefault: true,
          },
          paymentMethod: 'alipay',
        },
        {
          id: 'ORD002',
          status: 'shipped',
          items: [
            {
              product: {
                id: '3',
                name: 'AirPods Pro 2',
                description: '主动降噪，通透模式',
                price: 1899,
                image: 'https://images.unsplash.com/photo-1603351154351-5cfb3d04ef30?w=500',
                images: ['https://images.unsplash.com/photo-1603351154351-5cfb3d04ef30?w=500'],
                category: 'audio',
                tags: ['热销'],
                rating: 4.7,
                sales: 20000,
                stock: 1000,
                specifications: { '续航': '6小时', '降噪': '主动降噪' },
              },
              quantity: 1,
              selected: true,
            },
          ],
          totalAmount: 1899,
          createdAt: '2024-03-14T14:20:00Z',
          address: {
            id: '1',
            name: '张三',
            phone: '138****8888',
            province: '北京市',
            city: '北京市',
            district: '朝阳区',
            detail: '建国路88号SOHO现代城A座1201',
            isDefault: true,
          },
          paymentMethod: 'wechat',
        },
        {
          id: 'ORD003',
          status: 'pending',
          items: [
            {
              product: {
                id: '13',
                name: 'Sony WH-1000XM5',
                description: '行业领先的降噪耳机',
                price: 2499,
                image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500',
                images: ['https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500'],
                category: 'audio',
                tags: ['特惠'],
                rating: 4.6,
                sales: 8000,
                stock: 400,
                specifications: { '续航': '30小时', '重量': '250g' },
              },
              quantity: 1,
              selected: true,
            },
          ],
          totalAmount: 2499,
          createdAt: '2024-03-13T09:15:00Z',
          address: {
            id: '1',
            name: '张三',
            phone: '138****8888',
            province: '北京市',
            city: '北京市',
            district: '朝阳区',
            detail: '建国路88号SOHO现代城A座1201',
            isDefault: true,
          },
          paymentMethod: 'alipay',
        },
      ],

      addOrder: (orderData) => {
        const newOrder: Order = {
          ...orderData,
          id: `ORD${Date.now().toString().slice(-6)}`,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          orders: [newOrder, ...state.orders],
        }));
        return newOrder;
      },

      updateOrderStatus: (orderId, status) => {
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === orderId ? { ...order, status } : order
          ),
        }));
      },

      cancelOrder: (orderId) => {
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === orderId ? { ...order, status: 'cancelled' } : order
          ),
        }));
      },

      getOrderById: (orderId) => {
        return get().orders.find((order) => order.id === orderId);
      },

      getOrdersByStatus: (status) => {
        if (status === 'all') return get().orders;
        return get().orders.filter((order) => order.status === status);
      },
    }),
    {
      name: 'order-storage',
    }
  )
);
