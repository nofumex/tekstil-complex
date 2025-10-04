'use client';

import React, { useState } from 'react';
import { 
  TrendingUp, 
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  Calendar,
  Download,
  Filter,
  BarChart3,
  PieChart,
  Activity,
  Eye,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatPrice, formatDate } from '@/lib/utils';

export default function AdminAnalyticsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('30');
  const [selectedMetric, setSelectedMetric] = useState('revenue');

  // Mock data - в реальном приложении будет загружаться из API
  const analytics = {
    overview: {
      totalRevenue: 1248650,
      totalOrders: 156,
      totalCustomers: 89,
      averageOrderValue: 8005,
      revenueChange: 12.5,
      ordersChange: -2.3,
      customersChange: 8.1,
      aovChange: 5.2,
    },
    revenue: {
      current: 1248650,
      previous: 1109800,
      change: 12.5,
      daily: [
        { date: '2024-11-25', value: 45000 },
        { date: '2024-11-26', value: 52000 },
        { date: '2024-11-27', value: 38000 },
        { date: '2024-11-28', value: 61000 },
        { date: '2024-11-29', value: 55000 },
        { date: '2024-11-30', value: 48000 },
        { date: '2024-12-01', value: 67000 },
      ]
    },
    topProducts: [
      { name: 'Комплект "Классик" 1.5-спальный', sales: 45, revenue: 112500, growth: 15.2 },
      { name: 'Подушка ортопедическая "Комфорт"', sales: 38, revenue: 45600, growth: 8.7 },
      { name: 'Одеяло пуховое "Зимнее"', sales: 23, revenue: 126500, growth: -3.1 },
      { name: 'Комплект "Люкс" 2-спальный', sales: 19, revenue: 85500, growth: 22.4 },
      { name: 'Наматрасник водонепроницаемый', sales: 16, revenue: 27200, growth: 12.8 },
    ],
    topCategories: [
      { name: 'Постельное белье', revenue: 450000, percentage: 36.1, orders: 78 },
      { name: 'Одеяла', revenue: 320000, percentage: 25.6, orders: 45 },
      { name: 'Подушки', revenue: 280000, percentage: 22.4, orders: 67 },
      { name: 'Аксессуары', revenue: 198650, percentage: 15.9, orders: 34 },
    ],
    customerSegments: [
      { segment: 'VIP (50k+)', count: 12, revenue: 600000, percentage: 48.1 },
      { segment: 'Gold (20k-50k)', count: 25, revenue: 350000, percentage: 28.0 },
      { segment: 'Silver (10k-20k)', count: 35, revenue: 200000, percentage: 16.0 },
      { segment: 'Regular (<10k)', count: 17, revenue: 98650, percentage: 7.9 },
    ],
    ordersByStatus: [
      { status: 'NEW', count: 23, percentage: 14.7 },
      { status: 'PROCESSING', count: 45, percentage: 28.8 },
      { status: 'SHIPPED', count: 67, percentage: 42.9 },
      { status: 'DELIVERED', count: 18, percentage: 11.5 },
      { status: 'CANCELLED', count: 3, percentage: 1.9 },
    ],
    monthlyTrends: [
      { month: 'Янв', revenue: 98000, orders: 45, customers: 23 },
      { month: 'Фев', revenue: 112000, orders: 52, customers: 28 },
      { month: 'Мар', revenue: 125000, orders: 58, customers: 31 },
      { month: 'Апр', revenue: 118000, orders: 55, customers: 29 },
      { month: 'Май', revenue: 135000, orders: 62, customers: 35 },
      { month: 'Июн', revenue: 142000, orders: 68, customers: 38 },
      { month: 'Июл', revenue: 138000, orders: 65, customers: 36 },
      { month: 'Авг', revenue: 145000, orders: 71, customers: 42 },
      { month: 'Сен', revenue: 152000, orders: 74, customers: 45 },
      { month: 'Окт', revenue: 168000, orders: 82, customers: 48 },
      { month: 'Ноя', revenue: 175000, orders: 89, customers: 52 },
      { month: 'Дек', revenue: 189000, orders: 95, customers: 58 },
    ]
  };

  const getStatusColor = (status: string) => {
    const colors = {
      NEW: 'bg-blue-100 text-blue-800',
      PROCESSING: 'bg-yellow-100 text-yellow-800',
      SHIPPED: 'bg-purple-100 text-purple-800',
      DELIVERED: 'bg-green-100 text-green-800',
      CANCELLED: 'bg-red-100 text-red-800',
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getStatusText = (status: string) => {
    const texts = {
      NEW: 'Новые',
      PROCESSING: 'В обработке',
      SHIPPED: 'Отгружены',
      DELIVERED: 'Доставлены',
      CANCELLED: 'Отменены',
    };
    return texts[status as keyof typeof texts] || status;
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Аналитика</h1>
          <p className="text-gray-600">Обзор показателей и трендов</p>
        </div>
        <div className="flex items-center space-x-3">
          <select 
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="rounded-md border-gray-300 text-sm focus:border-primary-500 focus:ring-primary-500"
          >
            <option value="7">Последние 7 дней</option>
            <option value="30">Последние 30 дней</option>
            <option value="90">Последние 90 дней</option>
            <option value="365">Последний год</option>
          </select>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Экспорт
          </Button>
        </div>
      </div>

      {/* Key metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Выручка</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatPrice(analytics.overview.totalRevenue)}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            {analytics.overview.revenueChange > 0 ? (
              <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
            ) : (
              <ArrowDownRight className="h-4 w-4 text-red-500 mr-1" />
            )}
            <span className={`text-sm font-medium ${analytics.overview.revenueChange > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {Math.abs(analytics.overview.revenueChange)}%
            </span>
            <span className="text-sm text-gray-500 ml-2">с прошлого периода</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Заказы</p>
              <p className="text-2xl font-bold text-gray-900">{analytics.overview.totalOrders}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <ShoppingCart className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            {analytics.overview.ordersChange > 0 ? (
              <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
            ) : (
              <ArrowDownRight className="h-4 w-4 text-red-500 mr-1" />
            )}
            <span className={`text-sm font-medium ${analytics.overview.ordersChange > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {Math.abs(analytics.overview.ordersChange)}%
            </span>
            <span className="text-sm text-gray-500 ml-2">с прошлого периода</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Клиенты</p>
              <p className="text-2xl font-bold text-gray-900">{analytics.overview.totalCustomers}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            {analytics.overview.customersChange > 0 ? (
              <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
            ) : (
              <ArrowDownRight className="h-4 w-4 text-red-500 mr-1" />
            )}
            <span className={`text-sm font-medium ${analytics.overview.customersChange > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {Math.abs(analytics.overview.customersChange)}%
            </span>
            <span className="text-sm text-gray-500 ml-2">с прошлого периода</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Средний чек</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatPrice(analytics.overview.averageOrderValue)}
              </p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Package className="h-6 w-6 text-orange-600" />
            </div>
          </div>
          <div className="mt-4 flex items-center">
            {analytics.overview.aovChange > 0 ? (
              <ArrowUpRight className="h-4 w-4 text-green-500 mr-1" />
            ) : (
              <ArrowDownRight className="h-4 w-4 text-red-500 mr-1" />
            )}
            <span className={`text-sm font-medium ${analytics.overview.aovChange > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {Math.abs(analytics.overview.aovChange)}%
            </span>
            <span className="text-sm text-gray-500 ml-2">с прошлого периода</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue chart */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Выручка по дням</h2>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <BarChart3 className="h-4 w-4 mr-2" />
                График
              </Button>
            </div>
          </div>
          <div className="space-y-4">
            {analytics.revenue.daily.map((day, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-primary-600 rounded-full"></div>
                  <span className="text-sm text-gray-600">{formatDate(new Date(day.date))}</span>
                </div>
                <span className="text-sm font-medium text-gray-900">{formatPrice(day.value)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top products */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Топ товары</h2>
            <Button variant="outline" size="sm">
              <Eye className="h-4 w-4 mr-2" />
              Все товары
            </Button>
          </div>
          <div className="space-y-4">
            {analytics.topProducts.map((product, index) => (
              <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div className="flex-1">
                  <p className="font-medium text-gray-900 line-clamp-1">{product.name}</p>
                  <p className="text-sm text-gray-600">{product.sales} продаж</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{formatPrice(product.revenue)}</p>
                  <div className="flex items-center">
                    {product.growth > 0 ? (
                      <TrendingUp className="h-3 w-3 text-green-500 mr-1" />
                    ) : (
                      <TrendingDown className="h-3 w-3 text-red-500 mr-1" />
                    )}
                    <span className={`text-xs ${product.growth > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {Math.abs(product.growth)}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Categories */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">По категориям</h2>
            <Button variant="outline" size="sm">
              <PieChart className="h-4 w-4 mr-2" />
              Диаграмма
            </Button>
          </div>
          <div className="space-y-4">
            {analytics.topCategories.map((category, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-900">{category.name}</span>
                  <span className="text-sm text-gray-600">{category.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-primary-600 h-2 rounded-full" 
                    style={{ width: `${category.percentage}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>{formatPrice(category.revenue)}</span>
                  <span>{category.orders} заказов</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Customer segments */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Сегменты клиентов</h2>
            <Button variant="outline" size="sm">
              <Users className="h-4 w-4 mr-2" />
              Детали
            </Button>
          </div>
          <div className="space-y-4">
            {analytics.customerSegments.map((segment, index) => (
              <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{segment.segment}</p>
                  <p className="text-sm text-gray-600">{segment.count} клиентов</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">{formatPrice(segment.revenue)}</p>
                  <p className="text-xs text-gray-500">{segment.percentage}% от общей выручки</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Orders by status */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Заказы по статусам</h2>
          <Button variant="outline" size="sm">
            <Activity className="h-4 w-4 mr-2" />
            Детали
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {analytics.ordersByStatus.map((status, index) => (
            <div key={index} className="text-center p-4 border border-gray-200 rounded-lg">
              <div className="w-16 h-16 mx-auto mb-3 bg-gray-100 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-gray-600">{status.count}</span>
              </div>
              <p className="text-sm font-medium text-gray-900">{getStatusText(status.status)}</p>
              <p className="text-xs text-gray-500">{status.percentage}%</p>
            </div>
          ))}
        </div>
      </div>

      {/* Monthly trends */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-gray-900">Месячные тренды</h2>
          <div className="flex items-center space-x-2">
            <select className="rounded-md border-gray-300 text-sm focus:border-primary-500 focus:ring-primary-500">
              <option value="revenue">Выручка</option>
              <option value="orders">Заказы</option>
              <option value="customers">Клиенты</option>
            </select>
            <Button variant="outline" size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              Год
            </Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-500">Месяц</th>
                <th className="text-right py-3 px-4 font-medium text-gray-500">Выручка</th>
                <th className="text-right py-3 px-4 font-medium text-gray-500">Заказы</th>
                <th className="text-right py-3 px-4 font-medium text-gray-500">Клиенты</th>
              </tr>
            </thead>
            <tbody>
              {analytics.monthlyTrends.map((month, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="py-3 px-4 font-medium text-gray-900">{month.month}</td>
                  <td className="py-3 px-4 text-right text-gray-900">{formatPrice(month.revenue)}</td>
                  <td className="py-3 px-4 text-right text-gray-900">{month.orders}</td>
                  <td className="py-3 px-4 text-right text-gray-900">{month.customers}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

