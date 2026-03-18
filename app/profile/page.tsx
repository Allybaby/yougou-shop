'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { User, ShoppingBag, Heart, MapPin, Settings, ChevronRight, LogOut } from 'lucide-react';
import { useUserStore } from '@/lib/store';
import { mockUser, mockAddresses } from '@/data/mock';

export default function ProfilePage() {
  const { user, isLoggedIn, login, logout, addresses, setAddresses } = useUserStore();

  useEffect(() => {
    if (!isLoggedIn) {
      login(mockUser);
      setAddresses(mockAddresses);
    }
  }, [isLoggedIn, login, setAddresses]);

  const menuItems = [
    { icon: ShoppingBag, label: '我的订单', href: '/orders', count: 3 },
    { icon: Heart, label: '我的收藏', href: '#', count: 12 },
    { icon: MapPin, label: '收货地址', href: '#', count: addresses.length },
    { icon: Settings, label: '账户设置', href: '#' },
  ];

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gray-50 py-20">
        <div className="max-w-md mx-auto px-4 text-center">
          <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <User className="w-10 h-10 text-gray-400" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">请先登录</h1>
          <p className="text-gray-500 mb-8">登录后查看您的订单和收藏</p>
          <button
            onClick={() => login(mockUser)}
            className="w-full py-3 bg-orange-600 text-white rounded-full font-semibold hover:bg-orange-700 transition-colors"
          >
            立即登录
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl p-8 text-white mb-8">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-white rounded-full overflow-hidden">
              <img src={user?.avatar} alt={user?.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">{user?.name}</h1>
              <p className="text-white/80 mt-1">{user?.phone}</p>
              <div className="flex items-center gap-4 mt-3">
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm">普通会员</span>
                <span className="text-sm text-white/80">积分: 1,280</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[
            { label: '待付款', value: 2 },
            { label: '待发货', value: 1 },
            { label: '待收货', value: 3 },
            { label: '待评价', value: 5 },
          ].map((stat) => (
            <Link key={stat.label} href="/orders" className="bg-white rounded-xl p-4 text-center hover:shadow-md transition-shadow">
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
            </Link>
          ))}
        </div>

        {/* Menu */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {menuItems.map((item, index) => (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center justify-between p-4 hover:bg-gray-50 transition-colors ${
                index !== menuItems.length - 1 ? 'border-b border-gray-100' : ''
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-orange-600" />
                </div>
                <span className="font-medium text-gray-900">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.count !== undefined && <span className="text-sm text-gray-500">{item.count}</span>}
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </Link>
          ))}
        </div>

        {/* Logout */}
        <button
          onClick={logout}
          className="w-full mt-8 py-4 bg-white rounded-xl text-red-600 font-medium hover:bg-red-50 transition-colors flex items-center justify-center gap-2"
        >
          <LogOut className="w-5 h-5" />
          退出登录
        </button>
      </div>
    </div>
  );
}
