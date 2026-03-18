'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, ShoppingCart } from 'lucide-react';
import { mockProducts, mockCategories } from '@/data/mock';
import { Product } from '@/types';
import { useCartStore } from '@/lib/store';

const banners = [
  { id: 1, title: '新品上市', subtitle: 'iPhone 15 Pro Max', description: '钛金属设计，A17 Pro 芯片', image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?w=1200', color: 'from-purple-600 to-blue-600' },
  { id: 2, title: '限时特惠', subtitle: 'AirPods Pro 2', description: '主动降噪，沉浸音质', image: 'https://images.unsplash.com/photo-1603351154351-5cfb3d04ef30?w=1200', color: 'from-orange-500 to-red-600' },
  { id: 3, title: '热销推荐', subtitle: 'MacBook Pro', description: 'M3 Pro 芯片，专业之选', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca4?w=1200', color: 'from-gray-700 to-gray-900' },
];

const categoryIcons: Record<string, string> = { phone: '📱', computer: '💻', tablet: '📲', audio: '🎧', clothing: '👕', home: '🏠', game: '🎮', all: '📦' };

function ProductCard({ product, onAddToCart }: { product: Product; onAddToCart: (product: Product) => void }) {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden group">
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
          {product.originalPrice && <span className="absolute top-2 left-2 px-2 py-1 bg-red-500 text-white text-xs font-bold rounded">特惠</span>}
        </div>
        <div className="p-4">
          <h3 className="font-medium text-gray-900 line-clamp-2 mb-2">{product.name}</h3>
          <div className="flex items-center gap-1 mb-2">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm text-gray-600">{product.rating}</span>
            <span className="text-sm text-gray-400">({product.sales}人付款)</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-red-600">¥{product.price}</span>
              {product.originalPrice && <span className="text-sm text-gray-400 line-through">¥{product.originalPrice}</span>}
            </div>
            <button onClick={(e) => { e.preventDefault(); onAddToCart(product); }} className="p-2 bg-orange-100 text-orange-600 rounded-full hover:bg-orange-200 transition-colors">
              <ShoppingCart className="w-4 h-4" />
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default function HomePage() {
  const [currentBanner, setCurrentBanner] = useState(0);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    const timer = setInterval(() => setCurrentBanner((prev) => (prev + 1) % banners.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative h-[400px] md:h-[500px] overflow-hidden">
        {banners.map((banner, index) => (
          <div key={banner.id} className={`absolute inset-0 transition-opacity duration-500 ${index === currentBanner ? 'opacity-100' : 'opacity-0'}`}>
            <div className={`absolute inset-0 bg-gradient-to-r ${banner.color} opacity-90`} />
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${banner.image})`, opacity: 0.3 }} />
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
              <div className="text-white max-w-xl">
                <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-sm font-medium mb-4">{banner.title}</span>
                <h1 className="text-4xl md:text-6xl font-bold mb-4">{banner.subtitle}</h1>
                <p className="text-lg md:text-xl text-white/90 mb-8">{banner.description}</p>
                <Link href="/products" className="inline-flex items-center px-6 py-3 bg-white text-gray-900 rounded-full font-semibold hover:bg-gray-100 transition-colors">立即选购 <ChevronRight className="w-5 h-5 ml-2" /></Link>
              </div>
            </div>
          </div>
        ))}
        <button onClick={() => setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length)} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors"><ChevronLeft className="w-6 h-6" /></button>
        <button onClick={() => setCurrentBanner((prev) => (prev + 1) % banners.length)} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors"><ChevronRight className="w-6 h-6" /></button>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {banners.map((_, index) => <button key={index} onClick={() => setCurrentBanner(index)} className={`w-2 h-2 rounded-full transition-all ${index === currentBanner ? 'w-8 bg-white' : 'bg-white/50'}`} />)}
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">商品分类</h2>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
            {mockCategories.map((category) => (
              <Link key={category.id} href={`/products?category=${category.id}`} className="flex flex-col items-center p-4 rounded-xl hover:bg-gray-50 transition-colors group">
                <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center text-2xl mb-3 group-hover:bg-orange-200 transition-colors">{categoryIcons[category.id] || '📦'}</div>
                <span className="text-sm font-medium text-gray-700">{category.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">热销商品</h2>
            <Link href="/products" className="text-orange-600 font-medium hover:text-orange-700 flex items-center">查看全部 <ChevronRight className="w-5 h-5" /></Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {mockProducts.map((product) => <ProductCard key={product.id} product={product} onAddToCart={addItem} />)}
          </div>
        </div>
      </section>
    </div>
  );
}
