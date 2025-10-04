'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Edit, 
  Mail,
  Phone,
  MapPin,
  Calendar,
  ShoppingCart,
  DollarSign,
  UserPlus,
  UserMinus,
  MoreHorizontal,
  Star,
  AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Modal } from '@/components/ui/modal';
import { useToast } from '@/components/ui/toast';
import { formatPrice, formatDate } from '@/lib/utils';

export default function AdminCustomersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomers, setSelectedCustomers] = useState<string[]>([]);
  const [customerModalOpen, setCustomerModalOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null);
  const [statusFilter, setStatusFilter] = useState('');
  const { success, error } = useToast();

  // Mock data - в реальном приложении будет загружаться из API
  const customers = [
    {
      id: '1',
      firstName: 'Иван',
      lastName: 'Петров',
      email: 'ivan.petrov@email.com',
      phone: '+7 (999) 123-45-67',
      status: 'ACTIVE',
      registrationDate: new Date('2024-01-15'),
      lastOrderDate: new Date('2024-12-01'),
      totalOrders: 5,
      totalSpent: 24500,
      averageOrderValue: 4900,
      address: {
        city: 'Москва',
        street: 'ул. Тверская, д. 1',
        apartment: 'кв. 10'
      },
      preferences: {
        newsletter: true,
        sms: false,
        categories: ['Постельное белье', 'Подушки']
      },
      notes: 'VIP клиент, предпочитает премиум товары'
    },
    {
      id: '2',
      firstName: 'Мария',
      lastName: 'Сидорова',
      email: 'maria.sidorova@email.com',
      phone: '+7 (999) 234-56-78',
      status: 'ACTIVE',
      registrationDate: new Date('2024-02-20'),
      lastOrderDate: new Date('2024-11-28'),
      totalOrders: 3,
      totalSpent: 16500,
      averageOrderValue: 5500,
      address: {
        city: 'Санкт-Петербург',
        street: 'Невский проспект, д. 28',
        apartment: 'кв. 5'
      },
      preferences: {
        newsletter: true,
        sms: true,
        categories: ['Одеяла', 'Подушки']
      },
      notes: ''
    },
    {
      id: '3',
      firstName: 'Алексей',
      lastName: 'Кузнецов',
      email: 'alexey.kuznetsov@email.com',
      phone: '+7 (999) 345-67-89',
      status: 'ACTIVE',
      registrationDate: new Date('2024-03-10'),
      lastOrderDate: new Date('2024-11-25'),
      totalOrders: 8,
      totalSpent: 45600,
      averageOrderValue: 5700,
      address: {
        city: 'Казань',
        street: 'ул. Баумана, д. 15',
        apartment: 'кв. 3'
      },
      preferences: {
        newsletter: false,
        sms: true,
        categories: ['Постельное белье', 'Одеяла', 'Подушки']
      },
      notes: 'Часто заказывает комплекты для всей семьи'
    },
    {
      id: '4',
      firstName: 'Елена',
      lastName: 'Волкова',
      email: 'elena.volkova@email.com',
      phone: '+7 (999) 456-78-90',
      status: 'INACTIVE',
      registrationDate: new Date('2024-01-05'),
      lastOrderDate: new Date('2024-08-15'),
      totalOrders: 2,
      totalSpent: 2400,
      averageOrderValue: 1200,
      address: {
        city: 'Екатеринбург',
        street: 'ул. Ленина, д. 42',
        apartment: 'кв. 7'
      },
      preferences: {
        newsletter: false,
        sms: false,
        categories: ['Подушки']
      },
      notes: 'Неактивный клиент, последний заказ давно'
    },
    {
      id: '5',
      firstName: 'Дмитрий',
      lastName: 'Соколов',
      email: 'dmitry.sokolov@email.com',
      phone: '+7 (999) 567-89-01',
      status: 'BLOCKED',
      registrationDate: new Date('2024-04-12'),
      lastOrderDate: new Date('2024-10-20'),
      totalOrders: 1,
      totalSpent: 5000,
      averageOrderValue: 5000,
      address: {
        city: 'Новосибирск',
        street: 'ул. Красный проспект, д. 25',
        apartment: 'кв. 12'
      },
      preferences: {
        newsletter: false,
        sms: false,
        categories: []
      },
      notes: 'Заблокирован за нарушение правил'
    }
  ];

  const handleSelectCustomer = (customerId: string) => {
    setSelectedCustomers(prev => 
      prev.includes(customerId) 
        ? prev.filter(id => id !== customerId)
        : [...prev, customerId]
    );
  };

  const handleSelectAll = () => {
    if (selectedCustomers.length === customers.length) {
      setSelectedCustomers([]);
    } else {
      setSelectedCustomers(customers.map(c => c.id));
    }
  };

  const handleViewCustomer = (customer: any) => {
    setSelectedCustomer(customer);
    setCustomerModalOpen(true);
  };

  const handleStatusChange = async (customerId: string, newStatus: string) => {
    try {
      // API call to update customer status
      success('Статус обновлён', `Клиент переведён в статус "${getStatusText(newStatus)}"`);
    } catch (err) {
      error('Ошибка', 'Не удалось обновить статус клиента');
    }
  };

  const getStatusColor = (status: string) => {
    const colors = {
      ACTIVE: 'bg-green-100 text-green-800',
      INACTIVE: 'bg-yellow-100 text-yellow-800',
      BLOCKED: 'bg-red-100 text-red-800',
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getStatusText = (status: string) => {
    const texts = {
      ACTIVE: 'Активный',
      INACTIVE: 'Неактивный',
      BLOCKED: 'Заблокирован',
    };
    return texts[status as keyof typeof texts] || status;
  };

  const getCustomerLevel = (totalSpent: number) => {
    if (totalSpent >= 50000) return { level: 'VIP', color: 'text-purple-600', icon: Star };
    if (totalSpent >= 20000) return { level: 'Gold', color: 'text-yellow-600', icon: Star };
    if (totalSpent >= 10000) return { level: 'Silver', color: 'text-gray-600', icon: Star };
    return { level: 'Regular', color: 'text-gray-500', icon: null };
  };

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        customer.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        customer.phone.includes(searchQuery);
    const matchesStatus = !statusFilter || customer.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Управление клиентами</h1>
          <p className="text-gray-600">Всего клиентов: {customers.length}</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Экспорт
          </Button>
          <Button variant="outline">
            <UserPlus className="h-4 w-4 mr-2" />
            Добавить клиента
          </Button>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Всего клиентов</p>
              <p className="text-2xl font-bold text-gray-900">{customers.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <ShoppingCart className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Активные</p>
              <p className="text-2xl font-bold text-green-600">
                {customers.filter(c => c.status === 'ACTIVE').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <UserPlus className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">VIP клиенты</p>
              <p className="text-2xl font-bold text-purple-600">
                {customers.filter(c => c.totalSpent >= 50000).length}
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Star className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Средний чек</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatPrice(customers.reduce((sum, c) => sum + c.averageOrderValue, 0) / customers.length)}
              </p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <DollarSign className="h-6 w-6 text-orange-600" />
            </div>
          </div>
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
                placeholder="Поиск по имени, email, телефону..."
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
              <option value="ACTIVE">Активные</option>
              <option value="INACTIVE">Неактивные</option>
              <option value="BLOCKED">Заблокированные</option>
            </select>
            
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Фильтры
            </Button>
          </div>
        </div>
      </div>

      {/* Bulk actions */}
      {selectedCustomers.length > 0 && (
        <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <p className="text-primary-700">
              Выбрано клиентов: {selectedCustomers.length}
            </p>
            <div className="flex items-center space-x-2">
              <Button size="sm" onClick={() => handleStatusChange('', 'ACTIVE')}>
                Активировать
              </Button>
              <Button size="sm" variant="outline" onClick={() => handleStatusChange('', 'INACTIVE')}>
                Деактивировать
              </Button>
              <Button size="sm" variant="outline">
                Отправить email
              </Button>
              <Button size="sm" variant="outline">
                Экспорт
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Customers table */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left">
                  <input
                    type="checkbox"
                    checked={selectedCustomers.length === customers.length}
                    onChange={handleSelectAll}
                    className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Клиент
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Контакты
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Статус
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Заказы
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Потрачено
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Регистрация
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Действия
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCustomers.map((customer) => {
                const level = getCustomerLevel(customer.totalSpent);
                const LevelIcon = level.icon;
                
                return (
                  <tr key={customer.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={selectedCustomers.includes(customer.id)}
                        onChange={() => handleSelectCustomer(customer.id)}
                        className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center mr-3">
                          <span className="text-sm font-medium text-gray-700">
                            {customer.firstName.charAt(0)}{customer.lastName.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <p className="text-sm font-medium text-gray-900">
                              {customer.firstName} {customer.lastName}
                            </p>
                            {LevelIcon && (
                              <LevelIcon className={`h-4 w-4 ${level.color}`} />
                            )}
                          </div>
                          <p className="text-xs text-gray-500">{level.level}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        <div className="flex items-center space-x-1 mb-1">
                          <Mail className="h-3 w-3 text-gray-400" />
                          <p className="text-gray-900">{customer.email}</p>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Phone className="h-3 w-3 text-gray-400" />
                          <p className="text-gray-900">{customer.phone}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(customer.status)}`}>
                        {getStatusText(customer.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        <p className="font-medium text-gray-900">{customer.totalOrders}</p>
                        <p className="text-xs text-gray-500">
                          Последний: {formatDate(customer.lastOrderDate)}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm">
                        <p className="font-medium text-gray-900">{formatPrice(customer.totalSpent)}</p>
                        <p className="text-xs text-gray-500">
                          Средний чек: {formatPrice(customer.averageOrderValue)}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {formatDate(customer.registrationDate)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => handleViewCustomer(customer)}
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
              Показано <span className="font-medium">1</span> по <span className="font-medium">{filteredCustomers.length}</span> из{' '}
              <span className="font-medium">{customers.length}</span> результатов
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

      {/* Customer details modal */}
      <Modal
        isOpen={customerModalOpen}
        onClose={() => setCustomerModalOpen(false)}
        title={`${selectedCustomer?.firstName} ${selectedCustomer?.lastName}`}
        size="lg"
      >
        {selectedCustomer && (
          <div className="space-y-6">
            {/* Customer info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Основная информация</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Имя:</span>
                    <span className="font-medium">{selectedCustomer.firstName} {selectedCustomer.lastName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Email:</span>
                    <span className="font-medium">{selectedCustomer.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Телефон:</span>
                    <span className="font-medium">{selectedCustomer.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Статус:</span>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedCustomer.status)}`}>
                      {getStatusText(selectedCustomer.status)}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Статистика</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Всего заказов:</span>
                    <span className="font-medium">{selectedCustomer.totalOrders}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Потрачено:</span>
                    <span className="font-medium">{formatPrice(selectedCustomer.totalSpent)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Средний чек:</span>
                    <span className="font-medium">{formatPrice(selectedCustomer.averageOrderValue)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Регистрация:</span>
                    <span className="font-medium">{formatDate(selectedCustomer.registrationDate)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Address */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Адрес</h3>
              <div className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
                <div>
                  <p className="font-medium">{selectedCustomer.address.city}</p>
                  <p className="text-gray-600">{selectedCustomer.address.street}</p>
                  <p className="text-gray-600">{selectedCustomer.address.apartment}</p>
                </div>
              </div>
            </div>

            {/* Preferences */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Предпочтения</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Уведомления:</p>
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <input 
                        type="checkbox" 
                        checked={selectedCustomer.preferences.newsletter}
                        disabled
                        className="rounded border-gray-300"
                      />
                      <span className="text-sm text-gray-600">Email рассылка</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input 
                        type="checkbox" 
                        checked={selectedCustomer.preferences.sms}
                        disabled
                        className="rounded border-gray-300"
                      />
                      <span className="text-sm text-gray-600">SMS уведомления</span>
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">Любимые категории:</p>
                  <div className="flex flex-wrap gap-1">
                    {selectedCustomer.preferences.categories.map((category: string, index: number) => (
                      <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {category}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Notes */}
            {selectedCustomer.notes && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Примечания</h3>
                <p className="text-gray-600 bg-gray-50 p-3 rounded-lg">{selectedCustomer.notes}</p>
              </div>
            )}

            {/* Actions */}
            <div className="flex space-x-4 pt-4 border-t border-gray-200">
              <Button 
                onClick={() => handleStatusChange(selectedCustomer.id, 'ACTIVE')}
                disabled={selectedCustomer.status === 'ACTIVE'}
              >
                Активировать
              </Button>
              <Button 
                variant="outline"
                onClick={() => handleStatusChange(selectedCustomer.id, 'INACTIVE')}
                disabled={selectedCustomer.status === 'INACTIVE'}
              >
                Деактивировать
              </Button>
              <Button 
                variant="outline"
                onClick={() => handleStatusChange(selectedCustomer.id, 'BLOCKED')}
                disabled={selectedCustomer.status === 'BLOCKED'}
              >
                Заблокировать
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

