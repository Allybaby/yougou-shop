'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Trash2, Minus, Plus, ChevronRight, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/lib/store';

export default function CartPage() {
  const {
    items,
    removeItem,
    updateQuantity,
    toggleSelect,
    selectAll,
    getSelectedItems,
    getSelectedCount,
    getSelectedPrice,
  } = useCartStore();

  const selectedItems = getSelectedItems();
  const selectedCount = getSelectedCount();
  const selectedPrice = getSelectedPrice();
  const allSelected = items.length > 0 && items.every((item) => item.selected);

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-12 h-12 text-gray-400" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">购物车是空的</h1>
          <p className="text-gray-500 mb-8">快去挑选心仪的商品吧</p>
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
        <h1 className="text-2xl font-bold text-gray-900 mb-6">购物车 ({items.length})</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {/* Select All */}
            <div className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-4">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={(e) => selectAll(e.target.checked)}
                className="w-5 h-5 text-orange-600 rounded focus:ring-orange-500"
              />
              <span className="font-medium">全选</span>
            </div>

            {/* Items */}
            {items.map((item) => (
              <div key={item.product.id} className="bg-white rounded-xl shadow-sm p-4 flex gap-4">
                <input
                  type="checkbox"
                  checked={item.selected}
                  onChange={() => toggleSelect(item.product.id)}
                  className="w-5 h-5 text-orange-600 rounded focus:ring-orange-500 mt-8"
                />
                <Link href={`/products/${item.product.id}`} className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                  <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                </Link>
                <div className="flex-1 min-w-0">
                  <Link href={`/products/${item.product.id}`} className="font-medium text-gray-900 line-clamp-2 hover:text-orange-600">
                    {item.product.name}
                  </Link>
                  <p className="text-sm text-gray-500 mt-1">{item.product.description.slice(0, 50)}...</p>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-lg font-bold text-red-600">¥{item.product.price}</span>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center border border-gray-300 rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                          className="px-3 py-1 hover:bg-gray-100"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-3 py-1 min-w-[2.5rem] text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                          className="px-3 py-1 hover:bg-gray-100"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.product.id)}
                        className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
              <h2 className="text-lg font-bold text-gray-900 mb-4">订单摘要</h2>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>商品总数</span>
                  <span>{selectedCount} 件</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>商品总额</span>
                  <span>¥{selectedPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>运费</span>
                  <span className="text-green-600">免运费</span>
                </div>
              </div>
              <div className="border-t border-gray-200 pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-gray-900">合计</span>
                  <span className="text-2xl font-bold text-red-600">¥{selectedPrice.toFixed(2)}</span>
                </div>
              </div>
              <Link
                href="/checkout"
                className={`block w-full py-3 text-center rounded-full font-semibold transition-colors ${
                  selectedCount === 0
                    ? 'bg-gray-300 cursor-not-allowed'
                    : 'bg-orange-600 text-white hover:bg-orange-700'
                }`}
                onClick={(e) => selectedCount === 0 && e.preventDefault()}
              >
                结算 ({selectedCount})
              </Link>
              <Link href="/products" className="block text-center mt-4 text-orange-600 hover:underline">
                继续购物
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
