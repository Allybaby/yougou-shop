'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Package, Truck, CheckCircle, XCircle, ChevronRight, ShoppingBag } from 'lucide-react';

const orders = [
  {
    id: 'ORD001',
    status: 'delivered',
    statusText: '已完成',
    date: '2024-03-15',
    total: 9999,
    items: [
      { id: '1', name: 'iPhone 15 Pro Max', image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?w=200', price: 9999, quantity: 1 },
    ],
  },
  {
    id: 'ORD002',
    status: 'shipped',
    statusText: '运输中',
    date: '2024-03-14',
    total: 1899,
    items: [
      { id: '3', name: 'AirPods Pro 2', image: 'https://images.unsplash.com/photo-1603351154351-5cfb3d04ef30?w=200', price: 1899, quantity: 1 },
    ],
  },
  {
    id: 'ORD003',
    status: 'pending',
    statusText: '待付款',
    date: '2024-03-13',
    total: 2499,
    items: [
      { id: '4', name: 'Sony WH-1000XM5', image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=200', price: 2499, quantity: 1 },
    ],
  },
];

const statusIcons: Record<string, typeof Package> = {
  pending: Package,
  paid: CheckCircle,
  shipped: Truck,
  delivered: CheckCircle,
  cancelled: XCircle,
};

const statusColors: Record<string, string> = {
  pending: 'text-orange-600 bg-orange-100',
  paid: 'text-blue-600 bg-blue-100',
  shipped: 'text-blue-600 bg-blue-100',
  delivered: 'text-green-600 bg-green-100',
  cancelled: 'text-gray-600 bg-gray-100',
};

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: '全部' },
    { id: 'pending', label: '待付款' },
    { id: 'shipped', label: '待收货' },
    { id: 'delivered', label: '已完成' },
  ];

  const filteredOrders = activeTab === 'all'
    ? orders
    : orders.filter((order) => order.status === activeTab || (activeTab === 'shipped' && order.status === 'shipped'));

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-12 h-12 text-gray-400" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">暂无订单</h1>
          <p className="text-gray-500 mb-8">您还没有下过订单</p>
          <Link
            href="/products"
            className="inline-flex items-center px-6 py-3 bg-orange-600 text-white rounded-full font-semibold hover:bg-orange-700 transition-colors"
          >
            去购物
            <ChevronRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">我的订单</h1>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm p-2 mb-6">
          <div className="flex">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-2 text-sm font-medium rounded-lg transition-colors ${
                  activeTab === tab.id
                    ? 'bg-orange-600 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Orders */}
        <div className="space-y-4">
          {filteredOrders.map((order) => {
            const StatusIcon = statusIcons[order.status] || Package;
            return (
              <div key={order.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
                {/* Header */}
                <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${statusColors[order.status]}`}>
                      <StatusIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-medium text-gray-900">{order.statusText}</span>
                      <span className="text-sm text-gray-400 ml-2">{order.date}</span>
                    </div>
                  </div>
                  <span className="text-sm text-gray-400">订单号: {order.id}</span>
                </div>

                {/* Items */}
                <div className="p-4">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex gap-4 py-3">
                      <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-gray-900 line-clamp-2">{item.name}</h3>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-gray-500">x{item.quantity}</span>
                          <span className="font-bold text-gray-900">¥{item.price}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="p-4 bg-gray-50 flex items-center justify-between">
                  <div className="text-sm text-gray-500">
                    共 {order.items.reduce((sum, item) => sum + item.quantity, 0)} 件商品
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-gray-500">合计:</span>
                    <span className="text-xl font-bold text-red-600">¥{order.total}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="p-4 border-t border-gray-100 flex justify-end gap-3">
                  {order.status === 'pending' && (
                    <>
                      <button className="px-4 py-2 border border-gray-300 rounded-full text-sm font-medium hover:bg-gray-50 transition-colors">
                        取消订单
                      </button>
                      <button className="px-4 py-2 bg-orange-600 text-white rounded-full text-sm font-medium hover:bg-orange-700 transition-colors">
                        立即付款
                      </button>
                    </>
                  )}
                  {order.status === 'shipped' && (
                    <button className="px-4 py-2 bg-orange-600 text-white rounded-full text-sm font-medium hover:bg-orange-700 transition-colors">
                      确认收货
                    </button>
                  )}
                  {order.status === 'delivered' && (
                    <button className="px-4 py-2 border border-gray-300 rounded-full text-sm font-medium hover:bg-gray-50 transition-colors">
                      申请售后
                    </button>
                  )}
                  <Link
                    href={`#`}
                    className="px-4 py-2 border border-gray-300 rounded-full text-sm font-medium hover:bg-gray-50 transition-colors"
                  >
                    查看详情
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
