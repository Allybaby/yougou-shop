'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { ChevronLeft, Shield, Clock, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { useOrderStore } from '@/lib/orderStore';

const paymentMethods = [
  { id: 'alipay', name: '支付宝', icon: '🔵', color: 'from-blue-500 to-blue-600' },
  { id: 'wechat', name: '微信支付', icon: '🟢', color: 'from-green-500 to-green-600' },
  { id: 'card', name: '银行卡', icon: '💳', color: 'from-orange-500 to-red-600' },
];

export default function PayPage() {
  const params = useParams();
  const router = useRouter();
  const orderId = params.orderId as string;
  const { getOrderById, updateOrderStatus } = useOrderStore();
  const order = getOrderById(orderId);

  const [selectedMethod, setSelectedMethod] = useState('alipay');
  const [isPaying, setIsPaying] = useState(false);
  const [payStatus, setPayStatus] = useState<'idle' | 'processing' | 'success' | 'failed'>('idle');
  const [countdown, setCountdown] = useState(15 * 60); // 15分钟支付倒计时

  useEffect(() => {
    if (countdown > 0 && payStatus === 'idle') {
      const timer = setInterval(() => setCountdown((c) => c - 1), 1000);
      return () => clearInterval(timer);
    }
  }, [countdown, payStatus]);

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 py-20">
        <div className="max-w-md mx-auto px-4 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">订单不存在</h1>
          <Link href="/orders" className="text-orange-600 hover:underline">返回订单列表</Link>
        </div>
      </div>
    );
  }

  if (order.status !== 'pending') {
    return (
      <div className="min-h-screen bg-gray-50 py-20">
        <div className="max-w-md mx-auto px-4 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">订单已支付</h1>
          <p className="text-gray-500 mb-8">该订单已完成支付</p>
          <Link
            href={`/orders/${orderId}`}
            className="inline-flex items-center px-6 py-3 bg-orange-600 text-white rounded-full font-semibold hover:bg-orange-700 transition-colors"
          >
            查看订单
          </Link>
        </div>
      </div>
    );
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePay = async () => {
    setIsPaying(true);
    setPayStatus('processing');

    // 模拟支付过程
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // 模拟支付成功
    updateOrderStatus(orderId, 'paid');
    setPayStatus('success');

    // 3秒后跳转到订单详情
    setTimeout(() => {
      router.push(`/orders/${orderId}`);
    }, 3000);
  };

  // 支付成功页面
  if (payStatus === 'success') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full text-center">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">支付成功！</h2>
            <p className="text-gray-600 mb-6">您的订单已支付成功</p>
            <div className="bg-gray-50 rounded-xl p-4 mb-6">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-500">订单号</span>
                <span className="font-medium">{order.id}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">支付金额</span>
                <span className="font-bold text-red-600">¥{order.totalAmount.toLocaleString()}</span>
              </div>
            </div>
            <p className="text-sm text-gray-400">正在跳转到订单详情...</p>
          </div>
        </div>
      </div>
    );
  }

  const selectedMethodInfo = paymentMethods.find((m) => m.id === selectedMethod);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href={`/orders/${orderId}`} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <ChevronLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">订单支付</h1>
        </div>

        {/* Countdown */}
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-orange-600" />
            <span className="text-orange-800 font-medium">支付剩余时间</span>
          </div>
          <span className="text-2xl font-bold text-orange-600 font-mono">
            {formatTime(countdown)}
          </span>
        </div>

        {/* Order Info */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">订单信息</h2>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">订单号</span>
              <span className="font-medium">{order.id}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">收货人</span>
              <span>{order.address.name}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">商品数量</span>
              <span>{order.items.reduce((sum, item) => sum + item.quantity, 0)} 件</span>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-4 mt-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">应付金额</span>
              <span className="text-3xl font-bold text-red-600">¥{order.totalAmount.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">选择支付方式</h2>
          <div className="space-y-3">
            {paymentMethods.map((method) => (
              <button
                key={method.id}
                onClick={() => setSelectedMethod(method.id)}
                className={`w-full p-4 rounded-xl border-2 flex items-center gap-4 transition-colors ${
                  selectedMethod === method.id
                    ? 'border-orange-600 bg-orange-50'
                    : 'border-gray-200 hover:border-orange-300'
                }`}
              >
                <span className="text-3xl">{method.icon}</span>
                <div className="flex-1 text-left">
                  <span className="font-medium text-gray-900">{method.name}</span>
                  {method.id === 'alipay' && (
                    <span className="ml-2 px-2 py-0.5 bg-blue-100 text-blue-600 text-xs rounded">推荐</span>
                  )}
                </div>
                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    selectedMethod === method.id
                      ? 'border-orange-600 bg-orange-600'
                      : 'border-gray-300'
                  }`}
                >
                  {selectedMethod === method.id && (
                    <div className="w-3 h-3 bg-white rounded-full" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Security Notice */}
        <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mb-6">
          <Shield className="w-4 h-4" />
          <span>支付安全由中国人民保险承保</span>
        </div>

        {/* Pay Button */}
        <button
          onClick={handlePay}
          disabled={isPaying || countdown === 0}
          className={`w-full py-4 rounded-full font-bold text-lg transition-colors flex items-center justify-center gap-2 ${
            selectedMethodInfo
              ? `bg-gradient-to-r ${selectedMethodInfo.color} text-white hover:opacity-90`
              : 'bg-gray-300 text-gray-500'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {isPaying ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              支付处理中...
            </>
          ) : countdown === 0 ? (
            <>
              <XCircle className="w-5 h-5" />
              订单已过期
            </>
          ) : (
            <>
              确认支付 ¥{order.totalAmount.toLocaleString()}
            </>
          )}
        </button>

        <p className="text-center text-sm text-gray-400 mt-4">
          点击支付即表示您同意{' '}
          <Link href="#" className="text-orange-600 hover:underline">
            支付协议
          </Link>
        </p>
      </div>
    </div>
  );
}