# 优购商城 - Web Agent 电商平台

## 项目概述

一个功能完整的 C 端电商平台，类似淘宝，包含商品浏览、购物车、订单管理、支付等核心功能。

## 技术栈

- **框架**: Next.js 16 + React 19
- **语言**: TypeScript
- **样式**: Tailwind CSS 4
- **状态管理**: Zustand + Persist
- **图标**: Lucide React

## 功能特性

### 用户端
- ✅ 首页轮播图、分类展示、热销商品
- ✅ 商品列表（分类筛选、价格筛选、标签筛选、搜索、排序）
- ✅ 商品详情（规格、加购、购买）
- ✅ 购物车（增删改查、全选、结算）
- ✅ 结算流程（地址选择、支付方式）
- ✅ 订单管理（状态筛选、订单详情、状态流转）
- ✅ 支付系统（模拟支付、支付倒计时）
- ✅ 用户系统（登录、注册、个人中心）

### 技术特性
- ✅ 响应式设计（桌面端 + 移动端）
- ✅ 状态持久化（购物车、用户、订单）
- ✅ SEO 优化（Sitemap、Robots、Manifest）
- ✅ 性能优化（Turbopack、代码分割）

## 页面列表

| 页面 | 路径 | 说明 |
|------|------|------|
| 首页 | `/` | 轮播图、分类、热销商品 |
| 商品列表 | `/products` | 筛选、搜索、排序 |
| 商品详情 | `/products/[id]` | 规格、加购 |
| 购物车 | `/cart` | 商品管理、结算 |
| 结算 | `/checkout` | 地址、支付选择 |
| 订单列表 | `/orders` | 状态筛选 |
| 订单详情 | `/orders/[id]` | 订单信息、状态 |
| 支付 | `/pay/[orderId]` | 支付页面 |
| 个人中心 | `/profile` | 用户信息、菜单 |
| 登录 | `/login` | 账号登录 |
| 注册 | `/register` | 新用户注册 |

## 开发环境

```bash
# 安装依赖
npm install

# 开发模式（端口 3001）
npm run dev

# 构建
npm run build

# 启动生产服务器
npm start
```

## 项目结构

```
my-app/
├── app/                    # Next.js App Router
│   ├── page.tsx           # 首页
│   ├── layout.tsx         # 根布局
│   ├── products/          # 商品相关
│   ├── cart/              # 购物车
│   ├── checkout/          # 结算
│   ├── orders/            # 订单
│   ├── pay/               # 支付
│   ├── profile/           # 个人中心
│   ├── login/             # 登录
│   ├── register/          # 注册
│   ├── manifest.ts        # PWA Manifest
│   ├── robots.ts          # Robots.txt
│   └── sitemap.ts         # Sitemap
├── components/            # 组件
│   ├── Header.tsx
│   └── Footer.tsx
├── lib/                   # 工具库
│   ├── store.ts          # 全局状态
│   └── orderStore.ts     # 订单状态
├── types/                 # 类型定义
│   └── index.ts
├── data/                  # Mock 数据
│   └── mock.ts
└── public/               # 静态资源
```

## 部署

### 方式一：Vercel（推荐）

```bash
# 安装 Vercel CLI
npm i -g vercel

# 部署
vercel
```

### 方式二：静态导出

```bash
# 修改 next.config.ts
output: 'export'
distDir: 'dist'

# 构建
npm run build

# 部署 dist 目录
```

## 演示数据

项目包含 26 个商品、8 个分类、3 个示例订单，可直接体验完整购物流程。

## 许可证

MIT
