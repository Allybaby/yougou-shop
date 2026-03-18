'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useParams } from 'next/navigation';
import { Star, ShoppingCart, Heart, Share2, Truck, Shield, RefreshCw, ChevronRight, Minus, Plus } from 'lucide-react';
import { mockProducts } from '@/data/mock';
import { useCartStore } from '@/lib/store';

export default function ProductDetailPage() {
  const params = useParams();
  const productId = params.id as string;
  const product = mockProducts.find((p) => p.id === productId);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const addItem = useCartStore((state) => state.addItem);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">商品不存在</h1>
          <Link href="/products" className="text-orange-600 hover:underline">返回商品列表</Link>
        </div>
      </div>
    );
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-orange-600">首页</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/products" className="hover:text-orange-600">商品</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900">{product.name}</span>
        </nav>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 p-8">
            {/* Images */}
            <div>
              <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden mb-4">
                <img src={product.images[selectedImage]} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex gap-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImage === idx ? 'border-orange-600' : 'border-transparent'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Info */}
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <p className="text-gray-500 mb-4">{product.description}</p>

              {/* Rating */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-bold text-lg">{product.rating}</span>
                </div>
                <span className="text-gray-400">|</span>
                <span className="text-gray-500">{product.sales}人付款</span>
              </div>

              {/* Price */}
              <div className="bg-orange-50 rounded-xl p-6 mb-6">
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-bold text-red-600">¥{product.price}</span>
                  {product.originalPrice && (
                    <>
                      <span className="text-lg text-gray-400 line-through">¥{product.originalPrice}</span>
                      <span className="px-2 py-1 bg-red-500 text-white text-sm rounded">省{discount}%</span>
                    </>
                  )}
                </div>
              </div>

              {/* Specs */}
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-3">商品规格</h3>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div key={key} className="flex gap-2 text-sm">
                      <span className="text-gray-500">{key}:</span>
                      <span className="text-gray-900">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-gray-700">数量</span>
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 hover:bg-gray-100"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-2 min-w-[3rem] text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 hover:bg-gray-100"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <span className="text-gray-500">库存 {product.stock} 件</span>
              </div>

              {/* Actions */}
              <div className="flex gap-4 mb-8">
                <button
                  onClick={() => addItem(product, quantity)}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-orange-100 text-orange-600 rounded-full font-semibold hover:bg-orange-200 transition-colors"
                >
                  <ShoppingCart className="w-5 h-5" />
                  加入购物车
                </button>
                <button className="flex-1 px-6 py-3 bg-orange-600 text-white rounded-full font-semibold hover:bg-orange-700 transition-colors">
                  立即购买
                </button>
              </div>

              {/* Services */}
              <div className="flex items-center gap-6 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <Truck className="w-4 h-4" />
                  <span>极速发货</span>
                </div>
                <div className="flex items-center gap-1">
                  <Shield className="w-4 h-4" />
                  <span>正品保障</span>
                </div>
                <div className="flex items-center gap-1">
                  <RefreshCw className="w-4 h-4" />
                  <span>7天退换</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
