'use client';

import React, { useState } from 'react';
import { 
  Save,
  Upload,
  Download,
  RefreshCw,
  Trash2,
  Plus,
  Edit,
  Eye,
  EyeOff,
  Bell,
  Mail,
  Globe,
  CreditCard,
  Truck,
  Package,
  Users,
  Shield,
  Database,
  Settings as SettingsIcon
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Modal } from '@/components/ui/modal';
import { useToast } from '@/components/ui/toast';

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState('general');
  const [settings, setSettings] = useState({
    general: {
      siteName: 'Текстиль Комплекс',
      siteDescription: 'Качественное постельное белье и текстиль для дома',
      siteUrl: 'https://tekstil-complex.ru',
      adminEmail: 'admin@tekstil-complex.ru',
      timezone: 'Europe/Moscow',
      currency: 'RUB',
      language: 'ru',
    },
    appearance: {
      primaryColor: '#3B82F6',
      secondaryColor: '#64748B',
      logo: '',
      favicon: '',
      theme: 'light',
    },
    email: {
      smtpHost: 'smtp.gmail.com',
      smtpPort: 587,
      smtpUser: 'noreply@tekstil-complex.ru',
      smtpPassword: '••••••••',
      fromName: 'Текстиль Комплекс',
      fromEmail: 'noreply@tekstil-complex.ru',
    },
    notifications: {
      newOrderEmail: true,
      lowStockEmail: true,
      customerRegistrationEmail: true,
      orderStatusEmail: true,
      newsletterEnabled: true,
    },
    payment: {
      paymentMethods: ['card', 'cash', 'bank_transfer'],
      currency: 'RUB',
      taxRate: 20,
      shippingCost: 500,
      freeShippingThreshold: 5000,
    },
    shipping: {
      defaultShippingMethod: 'courier',
      shippingMethods: [
        { name: 'Курьерская доставка', cost: 500, freeThreshold: 5000 },
        { name: 'Почта России', cost: 300, freeThreshold: 3000 },
        { name: 'Самовывоз', cost: 0, freeThreshold: 0 },
      ],
      deliveryTime: '1-3 дня',
    },
    security: {
      sessionTimeout: 30,
      maxLoginAttempts: 5,
      passwordMinLength: 8,
      twoFactorEnabled: false,
      ipWhitelist: [],
    },
    backup: {
      autoBackup: true,
      backupFrequency: 'daily',
      backupRetention: 30,
      lastBackup: '2024-12-01 14:30:00',
    }
  });

  const [isSaving, setIsSaving] = useState(false);
  const [backupModalOpen, setBackupModalOpen] = useState(false);
  const { success, error } = useToast();

  const tabs = [
    { id: 'general', name: 'Общие', icon: SettingsIcon },
    { id: 'appearance', name: 'Внешний вид', icon: Globe },
    { id: 'email', name: 'Email', icon: Mail },
    { id: 'notifications', name: 'Уведомления', icon: Bell },
    { id: 'payment', name: 'Платежи', icon: CreditCard },
    { id: 'shipping', name: 'Доставка', icon: Truck },
    { id: 'security', name: 'Безопасность', icon: Shield },
    { id: 'backup', name: 'Резервные копии', icon: Database },
  ];

  const handleSave = async () => {
    setIsSaving(true);
    try {
      // API call to save settings
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
      success('Настройки сохранены', 'Все изменения успешно применены');
    } catch (err) {
      error('Ошибка', 'Не удалось сохранить настройки');
    } finally {
      setIsSaving(false);
    }
  };

  const handleBackup = async () => {
    try {
      // API call to create backup
      success('Резервная копия создана', 'Бэкап будет готов через несколько минут');
      setBackupModalOpen(false);
    } catch (err) {
      error('Ошибка', 'Не удалось создать резервную копию');
    }
  };

  const handleRestore = async () => {
    try {
      // API call to restore from backup
      success('Восстановление завершено', 'Система восстановлена из резервной копии');
    } catch (err) {
      error('Ошибка', 'Не удалось восстановить систему');
    }
  };

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Название сайта
          </label>
          <Input
            value={settings.general.siteName}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              general: { ...prev.general, siteName: e.target.value }
            }))}
            placeholder="Название сайта"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            URL сайта
          </label>
          <Input
            value={settings.general.siteUrl}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              general: { ...prev.general, siteUrl: e.target.value }
            }))}
            placeholder="https://example.com"
          />
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Описание сайта
        </label>
        <textarea
          value={settings.general.siteDescription}
          onChange={(e) => setSettings(prev => ({
            ...prev,
            general: { ...prev.general, siteDescription: e.target.value }
          }))}
          className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
          rows={3}
          placeholder="Описание сайта"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Часовой пояс
          </label>
          <select
            value={settings.general.timezone}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              general: { ...prev.general, timezone: e.target.value }
            }))}
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
          >
            <option value="Europe/Moscow">Москва (UTC+3)</option>
            <option value="Europe/Kiev">Киев (UTC+2)</option>
            <option value="Europe/Minsk">Минск (UTC+3)</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Валюта
          </label>
          <select
            value={settings.general.currency}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              general: { ...prev.general, currency: e.target.value }
            }))}
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
          >
            <option value="RUB">Рубль (₽)</option>
            <option value="USD">Доллар ($)</option>
            <option value="EUR">Евро (€)</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Язык
          </label>
          <select
            value={settings.general.language}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              general: { ...prev.general, language: e.target.value }
            }))}
            className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
          >
            <option value="ru">Русский</option>
            <option value="en">English</option>
            <option value="uk">Українська</option>
          </select>
        </div>
      </div>
    </div>
  );

  const renderAppearanceSettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Основной цвет
          </label>
          <div className="flex items-center space-x-3">
            <input
              type="color"
              value={settings.appearance.primaryColor}
              onChange={(e) => setSettings(prev => ({
                ...prev,
                appearance: { ...prev.appearance, primaryColor: e.target.value }
              }))}
              className="w-12 h-10 rounded border border-gray-300"
            />
            <Input
              value={settings.appearance.primaryColor}
              onChange={(e) => setSettings(prev => ({
                ...prev,
                appearance: { ...prev.appearance, primaryColor: e.target.value }
              }))}
              placeholder="#3B82F6"
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Дополнительный цвет
          </label>
          <div className="flex items-center space-x-3">
            <input
              type="color"
              value={settings.appearance.secondaryColor}
              onChange={(e) => setSettings(prev => ({
                ...prev,
                appearance: { ...prev.appearance, secondaryColor: e.target.value }
              }))}
              className="w-12 h-10 rounded border border-gray-300"
            />
            <Input
              value={settings.appearance.secondaryColor}
              onChange={(e) => setSettings(prev => ({
                ...prev,
                appearance: { ...prev.appearance, secondaryColor: e.target.value }
              }))}
              placeholder="#64748B"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Логотип
          </label>
          <div className="flex items-center space-x-3">
            <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center">
              <Package className="h-8 w-8 text-gray-400" />
            </div>
            <div>
              <Button variant="outline" size="sm">
                <Upload className="h-4 w-4 mr-2" />
                Загрузить
              </Button>
              <p className="text-xs text-gray-500 mt-1">PNG, JPG до 2MB</p>
            </div>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Фавикон
          </label>
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
              <Globe className="h-6 w-6 text-gray-400" />
            </div>
            <div>
              <Button variant="outline" size="sm">
                <Upload className="h-4 w-4 mr-2" />
                Загрузить
              </Button>
              <p className="text-xs text-gray-500 mt-1">ICO, PNG 32x32</p>
            </div>
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Тема
        </label>
        <div className="flex space-x-4">
          <label className="flex items-center">
            <input
              type="radio"
              value="light"
              checked={settings.appearance.theme === 'light'}
              onChange={(e) => setSettings(prev => ({
                ...prev,
                appearance: { ...prev.appearance, theme: e.target.value }
              }))}
              className="mr-2"
            />
            <span className="text-sm text-gray-700">Светлая</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              value="dark"
              checked={settings.appearance.theme === 'dark'}
              onChange={(e) => setSettings(prev => ({
                ...prev,
                appearance: { ...prev.appearance, theme: e.target.value }
              }))}
              className="mr-2"
            />
            <span className="text-sm text-gray-700">Тёмная</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              value="auto"
              checked={settings.appearance.theme === 'auto'}
              onChange={(e) => setSettings(prev => ({
                ...prev,
                appearance: { ...prev.appearance, theme: e.target.value }
              }))}
              className="mr-2"
            />
            <span className="text-sm text-gray-700">Авто</span>
          </label>
        </div>
      </div>
    </div>
  );

  const renderEmailSettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            SMTP хост
          </label>
          <Input
            value={settings.email.smtpHost}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              email: { ...prev.email, smtpHost: e.target.value }
            }))}
            placeholder="smtp.gmail.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            SMTP порт
          </label>
          <Input
            type="number"
            value={settings.email.smtpPort}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              email: { ...prev.email, smtpPort: parseInt(e.target.value) }
            }))}
            placeholder="587"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            SMTP пользователь
          </label>
          <Input
            value={settings.email.smtpUser}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              email: { ...prev.email, smtpUser: e.target.value }
            }))}
            placeholder="user@example.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            SMTP пароль
          </label>
          <div className="relative">
            <Input
              type="password"
              value={settings.email.smtpPassword}
              onChange={(e) => setSettings(prev => ({
                ...prev,
                email: { ...prev.email, smtpPassword: e.target.value }
              }))}
              placeholder="••••••••"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            От имени
          </label>
          <Input
            value={settings.email.fromName}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              email: { ...prev.email, fromName: e.target.value }
            }))}
            placeholder="Текстиль Комплекс"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            От email
          </label>
          <Input
            value={settings.email.fromEmail}
            onChange={(e) => setSettings(prev => ({
              ...prev,
              email: { ...prev.email, fromEmail: e.target.value }
            }))}
            placeholder="noreply@example.com"
          />
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center space-x-2">
          <Mail className="h-5 w-5 text-blue-600" />
          <h3 className="text-sm font-medium text-blue-900">Тест отправки</h3>
        </div>
        <p className="text-sm text-blue-700 mt-1">
          Проверьте настройки, отправив тестовое письмо
        </p>
        <Button variant="outline" size="sm" className="mt-3">
          Отправить тестовое письмо
        </Button>
      </div>
    </div>
  );

  const renderNotificationsSettings = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        {Object.entries(settings.notifications).map(([key, value]) => (
          <div key={key} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div>
              <h3 className="text-sm font-medium text-gray-900">
                {getNotificationLabel(key)}
              </h3>
              <p className="text-sm text-gray-500">
                {getNotificationDescription(key)}
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={value}
                onChange={(e) => setSettings(prev => ({
                  ...prev,
                  notifications: { ...prev.notifications, [key]: e.target.checked }
                }))}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
            </label>
          </div>
        ))}
      </div>
    </div>
  );

  const getNotificationLabel = (key: string) => {
    const labels = {
      newOrderEmail: 'Новые заказы',
      lowStockEmail: 'Низкий остаток',
      customerRegistrationEmail: 'Регистрация клиентов',
      orderStatusEmail: 'Изменение статуса заказа',
      newsletterEnabled: 'Email рассылка',
    };
    return labels[key as keyof typeof labels] || key;
  };

  const getNotificationDescription = (key: string) => {
    const descriptions = {
      newOrderEmail: 'Получать уведомления о новых заказах',
      lowStockEmail: 'Уведомления о товарах с низким остатком',
      customerRegistrationEmail: 'Уведомления о новых регистрациях',
      orderStatusEmail: 'Уведомления об изменении статуса заказов',
      newsletterEnabled: 'Разрешить отправку email рассылок',
    };
    return descriptions[key as keyof typeof descriptions] || '';
  };

  const renderBackupSettings = () => (
    <div className="space-y-6">
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Автоматические резервные копии</h3>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.backup.autoBackup}
              onChange={(e) => setSettings(prev => ({
                ...prev,
                backup: { ...prev.backup, autoBackup: e.target.checked }
              }))}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
          </label>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Частота
            </label>
            <select
              value={settings.backup.backupFrequency}
              onChange={(e) => setSettings(prev => ({
                ...prev,
                backup: { ...prev.backup, backupFrequency: e.target.value }
              }))}
              className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
            >
              <option value="daily">Ежедневно</option>
              <option value="weekly">Еженедельно</option>
              <option value="monthly">Ежемесячно</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Хранить копии (дней)
            </label>
            <Input
              type="number"
              value={settings.backup.backupRetention}
              onChange={(e) => setSettings(prev => ({
                ...prev,
                backup: { ...prev.backup, backupRetention: parseInt(e.target.value) }
              }))}
              placeholder="30"
            />
          </div>
        </div>
      </div>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Управление резервными копиями</h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Последняя резервная копия</p>
              <p className="text-sm text-gray-500">{settings.backup.lastBackup}</p>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Скачать
              </Button>
              <Button variant="outline" size="sm">
                <Trash2 className="h-4 w-4 mr-2" />
                Удалить
              </Button>
            </div>
          </div>

          <div className="flex space-x-4">
            <Button onClick={() => setBackupModalOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Создать резервную копию
            </Button>
            <Button variant="outline">
              <RefreshCw className="h-4 w-4 mr-2" />
              Восстановить
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general':
        return renderGeneralSettings();
      case 'appearance':
        return renderAppearanceSettings();
      case 'email':
        return renderEmailSettings();
      case 'notifications':
        return renderNotificationsSettings();
      case 'backup':
        return renderBackupSettings();
      default:
        return <div className="text-center text-gray-500 py-8">Настройки для этой вкладки будут добавлены позже</div>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Настройки</h1>
          <p className="text-gray-600">Управление настройками системы</p>
        </div>
        <Button onClick={handleSave} disabled={isSaving}>
          {isSaving ? (
            <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <Save className="h-4 w-4 mr-2" />
          )}
          {isSaving ? 'Сохранение...' : 'Сохранить'}
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border">
        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab content */}
        <div className="p-6">
          {renderTabContent()}
        </div>
      </div>

      {/* Backup modal */}
      <Modal
        isOpen={backupModalOpen}
        onClose={() => setBackupModalOpen(false)}
        title="Создать резервную копию"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Создать полную резервную копию базы данных и файлов системы?
          </p>
          <div className="flex space-x-4">
            <Button onClick={handleBackup} className="flex-1">
              Создать
            </Button>
            <Button
              variant="outline"
              onClick={() => setBackupModalOpen(false)}
              className="flex-1"
            >
              Отмена
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

