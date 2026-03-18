'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { ChevronLeft, Package, Truck, CheckCircle, Clock, MapPin, CreditCard, Copy } from 'lucide-react';
import { useOrderStore } from '@/lib/orderStore';

const statusSteps = [
  { status: 'pending', label: '待付款', icon: Clock },
  { status: 'paid', label: '已付款', icon: CreditCard },
  { status: 'shipped', label: '运输中', icon: Truck },
  { status: 'delivered', label: '已完成', icon: CheckCircle },
];

const statusConfig: Record<string, { color: string; bg: string; text: string }> = {
  pending: { color: 'text-orange-600', bg: 'bg-orange-100', text: '待付款' },
  paid: { color: 'text-blue-600', bg: 'bg-blue-100', text: '已付款' },
  shipped: { color: 'text-blue-600', bg: 'bg-blue-100', text: '运输中' },
  delivered: { color: 'text-green-600', bg: 'bg-green-100', text: '已完成' },
  cancelled: { color: 'text-gray-600', bg: 'bg-gray-100', text: '已取消' },
};

export default function OrderDetailPage() {
  const params = useParams();
  const orderId = params.id as string;
  const { getOrderById, updateOrderStatus, cancelOrder } = useOrderStore();
  const order = getOrderById(orderId);

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 py-20">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">订单不存在</h1>
          <Link href="/orders" className="text-orange-600 hover:underline">返回订单列表</Link>
        </div>
      </div>
    );
  }

  const statusInfo = statusConfig[order.status];
  const currentStepIndex = statusSteps.findIndex((s) => s.status === order.status);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const copyOrderId = () => {
    navigator.clipboard.writeText(order.id);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/orders" className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">订单详情</h1>
        </div>

        {/* Status Card */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 ${statusInfo.bg} rounded-full flex items-center justify-center`}>
                <Package className={`w-6 h-6 ${statusInfo.color}`} />
              </div>
              <div>
                <p className={`text-lg font-bold ${statusInfo.color}`}>{statusInfo.text}</p>
                <p className="text-sm text-gray-500">订单号: {order.id}</p>
              </div>
            </div>
            <button
              onClick={copyOrderId}
              className="p-2 text-gray-400 hover:text-gray-600"
              title="复制订单号"
            >
              <Copy className="w-5 h-5" />
            </button>
          </div>

          {/* Progress Steps */}
          {order.status !== 'cancelled' && (
            <div className="relative">
              <div className="absolute top-5 left-0 right-0 h-1 bg-gray-200">
                <div
                  className="h-full bg-orange-600 transition-all"
                  style={{ width: `${Math.max(0, (currentStepIndex / (statusSteps.length - 1)) * 100)}%` }}
                />
              </div>
              <div className="relative flex justify-between">
                {statusSteps.map((step, index) => {
                  const StepIcon = step.icon;
                  const isActive = index <= currentStepIndex;
                  const isCurrent = index === currentStepIndex;
                  return (
                    <div key={step.status} className="flex flex-col items-center">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center z-10 transition-colors ${
                          isActive ? 'bg-orange-600 text-white' : 'bg-gray-200 text-gray-400'
                        } ${isCurrent ? 'ring-4 ring-orange-100' : ''}`}
                      >
                        <StepIcon className="w-5 h-5" />
                      </div>
                      <span className={`text-sm mt-2 ${isActive ? 'text-gray-900 font-medium' : 'text-gray-400'}`}>
                        {step.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Order Items */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">商品信息</h2>
          <div className="space-y-4">
            {order.items.map((item) => (
              <div key={item.product.id} className="flex gap-4 py-4 border-b border-gray-100 last:border-0">
                <div className="w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                  <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900">{item.product.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{item.product.description.slice(0, 50)}...</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-sm text-gray-500">数量: {item.quantity}</span>
                    <span className="font-bold text-gray-900">¥{item.product.price.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-200 pt-4 mt-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">商品总额</span>
              <span className="font-bold text-gray-900">¥{order.totalAmount.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Address */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-orange-600" />
            收货信息
          </h2>
          <div className="space-y-2">
            <div className="flex items-center gap-4">
              <span className="font-medium text-gray-900">{order.address.name}</span>
              <span className="text-gray-500">{order.address.phone}</span>
            </div>
            <p className="text-gray-600">
              {order.address.province} {order.address.city} {order.address.district} {order.address.detail}
            </p>
          </div>
        </div>

        {/* Payment Info */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-orange-600" />
            支付信息
          </h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">支付方式</span>
              <span className="text-gray-900">
                {order.paymentMethod === 'alipay' && '支付宝'}
                {order.paymentMethod === 'wechat' && '微信支付'}
                {order.paymentMethod === 'card' && '银行卡'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">下单时间</span>
              <span className="text-gray-900">{formatDate(order.createdAt)}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          {order.status === 'pending' && (
            <>
              <Link
                href={`/pay/${order.id}`}
                className="flex-1 py-3 bg-orange-600 text-white rounded-full font-semibold hover:bg-orange-700 transition-colors text-center"
              >
                立即付款
              </Link>
              <button
                onClick={() => cancelOrder(order.id)}
                className="flex-1 py-3 border border-gray-300 rounded-full font-semibold hover:bg-gray-50 transition-colors"
              >
                取消订单
              </button>
            </>
          )}
          {order.status === 'shipped' && (
            <button
              onClick={() => updateOrderStatus(order.id, 'delivered')}
              className="flex-1 py-3 bg-orange-600 text-white rounded-full font-semibold hover:bg-orange-700 transition-colors"
            >
              确认收货
            </button>
          )}
          {order.status === 'delivered' && (
            <button className="flex-1 py-3 bg-orange-600 text-white rounded-full font-semibold hover:bg-orange-700 transition-colors">
              申请售后
            </button>
          )}
          <Link
            href="/orders"
            className="flex-1 py-3 text-center border border-gray-300 rounded-full font-semibold hover:bg-gray-50 transition-colors"
          >
            返回订单列表
          </Link>
        </div>
      </div>
    </div>
  );
}