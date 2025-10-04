'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Edit, 
  MoreHorizontal,
  Calendar,
  MapPin,
  Package,
  Truck,
  CheckCircle,
  Clock,
  AlertCircle,
  XCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Modal } from '@/components/ui/modal';
import { useToast } from '@/components/ui/toast';
import { formatPrice, formatDate } from '@/lib/utils';

export default function AdminOrdersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [statusFilter, setStatusFilter] = useState('');
  const { success, error } = useToast();

  // Mock data - в реальном приложении будет загружаться из API
  const orders = [
    {
      id: '1',
      orderNumber: 'TK-123456-ABC',
      customer: {
        name: 'Иван Петров',
        email: 'ivan.petrov@email.com',
        phone: '+7 (999) 123-45-67'
      },
      items: [
        { name: 'Комплект "Классик" 1.5-спальный', quantity: 1, price: 2500 },
        { name: 'Подушка ортопедическая', quantity: 2, price: 1200 }
      ],
      total: 4900,
      status: 'NEW',
      paymentStatus: 'PENDING',
      shippingAddress: {
        city: 'Москва',
        street: 'ул. Тверская, д. 1',
        apartment: 'кв. 10'
      },
      createdAt: new Date(),
      updatedAt: new Date(),
      notes: 'Клиент просил доставить до 18:00'
    },
    {
      id: '2',
      orderNumber: 'TK-123455-DEF',
      customer: {
        name: 'Мария Сидорова',
        email: 'maria.sidorova@email.com',
        phone: '+7 (999) 234-56-78'
      },
      items: [
        { name: 'Одеяло пуховое "Зимнее"', quantity: 1, price: 5500 }
      ],
      total: 5500,
      status: 'PROCESSING',
      paymentStatus: 'PAID',
      shippingAddress: {
        city: 'Санкт-Петербург',
        street: 'Невский проспект, д. 28',
        apartment: 'кв. 5'
      },
      createdAt: new Date(Date.now() - 3600000),
      updatedAt: new Date(Date.now() - 1800000),
      notes: ''
    },
    {
      id: '3',
      orderNumber: 'TK-123454-GHI',
      customer: {
        name: 'Алексей Кузнецов',
        email: 'alexey.kuznetsov@email.com',
        phone: '+7 (999) 345-67-89'
      },
      items: [
        { name: 'Комплект "Люкс" 2-спальный', quantity: 1, price: 4500 },
        { name: 'Наматрасник водонепроницаемый', quantity: 1, price: 1700 }
      ],
      total: 6200,
      status: 'SHIPPED',
      paymentStatus: 'PAID',
      shippingAddress: {
        city: 'Казань',
        street: 'ул. Баумана, д. 15',
        apartment: 'кв. 3'
      },
      createdAt: new Date(Date.now() - 7200000),
      updatedAt: new Date(Date.now() - 3600000),
      notes: 'Доставка курьером'
    },
    {
      id: '4',
      orderNumber: 'TK-123453-JKL',
      customer: {
        name: 'Елена Волкова',
        email: 'elena.volkova@email.com',
        phone: '+7 (999) 456-78-90'
      },
      items: [
        { name: 'Подушка ортопедическая "Комфорт"', quantity: 1, price: 1200 }
      ],
      total: 1200,
      status: 'DELIVERED',
      paymentStatus: 'PAID',
      shippingAddress: {
        city: 'Екатеринбург',
        street: 'ул. Ленина, д. 42',
        apartment: 'кв. 7'
      },
      createdAt: new Date(Date.now() - 86400000),
      updatedAt: new Date(Date.now() - 43200000),
      notes: ''
    },
    {
      id: '5',
      orderNumber: 'TK-123452-MNO',
      customer: {
        name: 'Дмитрий Соколов',
        email: 'dmitry.sokolov@email.com',
        phone: '+7 (999) 567-89-01'
      },
      items: [
        { name: 'Комплект "Классик" 1.5-спальный', quantity: 2, price: 2500 }
      ],
      total: 5000,
      status: 'CANCELLED',
      paymentStatus: 'REFUNDED',
      shippingAddress: {
        city: 'Новосибирск',
        street: 'ул. Красный проспект, д. 25',
        apartment: 'кв. 12'
      },
      createdAt: new Date(Date.now() - 172800000),
      updatedAt: new Date(Date.now() - 129600000),
      notes: 'Отмена по инициативе клиента'
    }
  ];

  const handleSelectOrder = (orderId: string) => {
    setSelectedOrders(prev => 
      prev.includes(orderId) 
        ? prev.filter(id => id !== orderId)
        : [...prev, orderId]
    );
  };

  const handleSelectAll = () => {
    if (selectedOrders.length === orders.length) {
      setSelectedOrders([]);
    } else {
      setSelectedOrders(orders.map(o => o.id));
    }
  };

  const handleViewOrder = (order: any) => {
    setSelectedOrder(order);
    setOrderModalOpen(true);
  };

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    try {
      // API call to update order status
      success('Статус обновлён', `Заказ переведён в статус "${getStatusText(newStatus)}"`);
    } catch (err) {
      error('Ошибка', 'Не удалось обновить статус заказа');
    }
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
      NEW: 'Новый',
      PROCESSING: 'В обработке',
      SHIPPED: 'Отгружен',
      DELIVERED: 'Доставлен',
      CANCELLED: 'Отменён',
    };
    return texts[status as keyof typeof texts] || status;
  };

  const getStatusIcon = (status: string) => {
    const icons = {
      NEW: Clock,
      PROCESSING: Package,
      SHIPPED: Truck,
      DELIVERED: CheckCircle,
      CANCELLED: XCircle,
    };
    return icons[status as keyof typeof icons] || AlertCircle;
  };

  const getPaymentStatusColor = (status: string) => {
    const colors = {
      PENDING: 'bg-yellow-100 text-yellow-800',
      PAID: 'bg-green-100 text-green-800',
      FAILED: 'bg-red-100 text-red-800',
      REFUNDED: 'bg-gray-100 text-gray-800',
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getPaymentStatusText = (status: string) => {
    const texts = {
      PENDING: 'Ожидает оплаты',
      PAID: 'Оплачен',
      FAILED: 'Ошибка оплаты',
      REFUNDED: 'Возврат',
    };
    return texts[status as keyof typeof texts] || status;
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        order.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        order.customer.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = !statusFilter || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Управление заказами</h1>
          <p className="text-gray-600">Всего заказов: {orders.length}</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Экспорт
          </Button>
          <Button variant="outline">
            <Calendar className="h-4 w-4 mr-2" />
            Календарь
          </Button>
        </div>
      </div>

      {/* Filters and search */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Поиск по номеру заказа, клиенту, email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-md border-gray-300 text-sm focus:border-primary-500 focus:ring-primary-500"
            >
              <option value="">Все статусы</option>
              <option value="NEW">Новые</option>
              <option value="PROCESSING">В обработке</option>
              <option value="SHIPPED">Отгружены</option>
              <option value="DELIVERED">Доставлены</option>
              <option value="CANCELLED">Отменены</option>
            </select>
            
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Фильтры
            </Button>
          </div>
        </div>
      </div>

      {/* Bulk actions */}
      {selectedOrders.length > 0 && (
        <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <p className="text-primary-700">
              Выбрано заказов: {selectedOrders.length}
            </p>
            <div className="flex items-center space-x-2">
              <Button size="sm" onClick={() => handleStatusChange('', 'PROCESSING')}>
                В обработку
              </Button>
              <Button size="sm" variant="outline" onClick={() => handleStatusChange('', 'SHIPPED')}>
                Отгрузить
              </Button>
              <Button size="sm" variant="outline">
                Экспорт
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Orders table */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedOrders.length === orders.length}
                    onChange={handleSelectAll}
                    className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Заказ
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Клиент
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Товары
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Сумма
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Статус
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Оплата
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Дата
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Действия
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredOrders.map((order) => {
                const StatusIcon = getStatusIcon(order.status);
                
                return (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={selectedOrders.includes(order.id)}
                        onChange={() => handleSelectOrder(order.id)}
                        className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          #{order.orderNumber}
                        </p>
                        <p className="text-xs text-gray-500">
                          {formatDate(order.createdAt)}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {order.customer.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {order.customer.email}
                        </p>
                        <p className="text-xs text-gray-500">
                          {order.customer.phone}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        <p className="text-gray-900">
                          {order.items.length} товар{order.items.length > 1 ? 'ов' : ''}
                        </p>
                        <p className="text-xs text-gray-500">
                          {order.items[0]?.name}
                          {order.items.length > 1 && ` и еще ${order.items.length - 1}`}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium text-gray-900">
                        {formatPrice(order.total)}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <StatusIcon className="h-4 w-4 mr-2 text-gray-400" />
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                          {getStatusText(order.status)}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPaymentStatusColor(order.paymentStatus)}`}>
                        {getPaymentStatusText(order.paymentStatus)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {formatDate(order.createdAt)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => handleViewOrder(order)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="bg-white px-6 py-3 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-700">
              Показано <span className="font-medium">1</span> по <span className="font-medium">{filteredOrders.length}</span> из{' '}
              <span className="font-medium">{orders.length}</span> результатов
            </p>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" disabled>
                Предыдущая
              </Button>
              <Button variant="outline" size="sm" className="bg-primary-600 text-white">
                1
              </Button>
              <Button variant="outline" size="sm">
                Следующая
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Order details modal */}
      <Modal
        isOpen={orderModalOpen}
        onClose={() => setOrderModalOpen(false)}
        title={`Заказ #${selectedOrder?.orderNumber}`}
        size="lg"
      >
        {selectedOrder && (
          <div className="space-y-6">
            {/* Order info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Информация о заказе</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Номер заказа:</span>
                    <span className="font-medium">#{selectedOrder.orderNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Дата создания:</span>
                    <span className="font-medium">{formatDate(selectedOrder.createdAt)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Статус:</span>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedOrder.status)}`}>
                      {getStatusText(selectedOrder.status)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Оплата:</span>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPaymentStatusColor(selectedOrder.paymentStatus)}`}>
                      {getPaymentStatusText(selectedOrder.paymentStatus)}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Клиент</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Имя:</span>
                    <span className="font-medium">{selectedOrder.customer.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Email:</span>
                    <span className="font-medium">{selectedOrder.customer.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Телефон:</span>
                    <span className="font-medium">{selectedOrder.customer.phone}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Shipping address */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Адрес доставки</h3>
              <div className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="font-medium">{selectedOrder.shippingAddress.city}</p>
                  <p className="text-gray-600">{selectedOrder.shippingAddress.street}</p>
                  <p className="text-gray-600">{selectedOrder.shippingAddress.apartment}</p>
                </div>
              </div>
            </div>

            {/* Order items */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Товары в заказе</h3>
              <div className="space-y-3">
                {selectedOrder.items.map((item: any, index: number) => (
                  <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{item.name}</p>
                      <p className="text-sm text-gray-600">Количество: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-gray-900">{formatPrice(item.price)}</p>
                      <p className="text-sm text-gray-600">за шт.</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-gray-900">Итого:</span>
                  <span className="text-lg font-bold text-gray-900">{formatPrice(selectedOrder.total)}</span>
                </div>
              </div>
            </div>

            {/* Notes */}
            {selectedOrder.notes && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Примечания</h3>
                <p className="text-gray-600 bg-gray-50 p-3 rounded-lg">{selectedOrder.notes}</p>
              </div>
            )}

            {/* Actions */}
            <div className="flex space-x-4 pt-4 border-t border-gray-200">
              <Button 
                onClick={() => handleStatusChange(selectedOrder.id, 'PROCESSING')}
                disabled={selectedOrder.status === 'PROCESSING'}
              >
                В обработку
              </Button>
              <Button 
                variant="outline"
                onClick={() => handleStatusChange(selectedOrder.id, 'SHIPPED')}
                disabled={selectedOrder.status === 'SHIPPED' || selectedOrder.status === 'DELIVERED'}
              >
                Отгрузить
              </Button>
              <Button 
                variant="outline"
                onClick={() => handleStatusChange(selectedOrder.id, 'DELIVERED')}
                disabled={selectedOrder.status === 'DELIVERED'}
              >
                Доставлен
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

