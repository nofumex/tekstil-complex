# Текстиль Комплекс - Интернет-магазин

Полнофункциональный интернет-магазин для ООО «Текстиль Комплекс» — продажа постельных принадлежностей оптом и в розницу.

## 🚀 Особенности

- **Frontend**: Next.js 14 с App Router, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **База данных**: PostgreSQL с Prisma ORM
- **Аутентификация**: JWT с refresh tokens
- **Состояние**: Zustand для управления состоянием
- **UI**: Собственная библиотека компонентов
- **SEO**: Server-Side Rendering, meta теги, JSON-LD, sitemap
- **Импорт/Экспорт**: CSV для товаров
- **Админ-панель**: Полная система управления
- **Тесты**: Jest для unit-тестов, Playwright для e2e

## 📋 Требования

- Node.js 18+ 
- PostgreSQL 14+
- npm или yarn

## 🛠 Установка

### 1. Клонирование репозитория

```bash
git clone <repository-url>
cd textil-kompleks
```

### 2. Установка зависимостей

```bash
npm install
```

### 3. Настройка базы данных

Создайте базу данных PostgreSQL:

```sql
CREATE DATABASE textil_kompleks;
CREATE USER textil_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE textil_kompleks TO textil_user;
```

### 4. Настройка переменных окружения

Скопируйте файл с примером переменных:

```bash
cp env.example .env.local
```

Отредактируйте `.env.local`:

```env
# Database
DATABASE_URL="postgresql://textil_user:your_secure_password@localhost:5432/textil_kompleks"
DIRECT_URL="postgresql://textil_user:your_secure_password@localhost:5432/textil_kompleks"

# NextAuth
NEXTAUTH_SECRET="your-secret-key-min-32-chars"
NEXTAUTH_URL="http://localhost:3000"

# JWT
JWT_SECRET="your-jwt-secret-key-min-32-chars"
JWT_REFRESH_SECRET="your-jwt-refresh-secret-min-32-chars"

# Email (настройте для отправки уведомлений)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="your-email@gmail.com"
SMTP_PASSWORD="your-app-password"
FROM_EMAIL="noreply@textil-kompleks.ru"

# Uploads
UPLOAD_DIR="./public/uploads"
MAX_FILE_SIZE=5242880

# Analytics
GOOGLE_ANALYTICS_ID="G-XXXXXXXXXX"
FACEBOOK_PIXEL_ID="1234567890"

# Admin (для seed данных)
ADMIN_EMAIL="admin@textil-kompleks.ru"
ADMIN_PASSWORD="admin123"

# Site settings
SITE_URL="http://localhost:3000"
SITE_NAME="Текстиль Комплекс"
```

### 5. Миграция базы данных

```bash
# Генерация клиента Prisma
npm run db:generate

# Применение миграций
npm run db:migrate

# Наполнение тестовыми данными
npm run db:seed
```

### 6. Запуск в режиме разработки

```bash
npm run dev
```

Сайт будет доступен по адресу: http://localhost:3000

## 👥 Пользователи по умолчанию

После выполнения seed создаются следующие пользователи:

### Администратор
- **Email**: admin@textil-kompleks.ru
- **Пароль**: admin123
- **Роль**: ADMIN

### Тестовый клиент
- **Email**: customer@example.com
- **Пароль**: customer123
- **Роль**: CUSTOMER

## 📁 Структура проекта

```
textil-kompleks/
├── prisma/
│   └── schema.prisma          # Схема базы данных
├── src/
│   ├── app/                   # Next.js App Router
│   │   ├── api/              # API endpoints
│   │   ├── admin/            # Админ-панель
│   │   ├── catalog/          # Каталог товаров
│   │   └── page.tsx          # Главная страница
│   ├── components/           # React компоненты
│   │   ├── ui/              # UI компоненты
│   │   ├── layout/          # Layout компоненты
│   │   ├── forms/           # Формы
│   │   ├── product/         # Компоненты товаров
│   │   └── admin/           # Админ компоненты
│   ├── hooks/               # Custom hooks
│   ├── lib/                 # Утилиты и конфигурация
│   ├── store/               # Zustand stores
│   ├── types/               # TypeScript типы
│   └── utils/               # Вспомогательные функции
├── public/                  # Статические файлы
├── tests/                   # Тесты
└── docs/                    # Документация
```

## 🔧 Доступные команды

### Разработка
```bash
npm run dev          # Запуск в режиме разработки
npm run build        # Сборка проекта
npm run start        # Запуск продакшн версии
npm run lint         # Проверка кода
npm run type-check   # Проверка типов TypeScript
```

### База данных
```bash
npm run db:migrate   # Применение миграций
npm run db:generate  # Генерация Prisma клиента
npm run db:seed      # Наполнение тестовыми данными
npm run db:studio    # Prisma Studio (GUI для БД)
```

### Тестирование
```bash
npm run test         # Unit тесты
npm run test:watch   # Unit тесты в watch режиме
npm run test:e2e     # E2E тесты
```

## 🚀 Деплой

### Vercel (рекомендуемый)

1. Подключите репозиторий к Vercel
2. Настройте переменные окружения в панели Vercel
3. Добавьте PostgreSQL базу данных (Vercel Postgres или внешняя)
4. Деплой произойдет автоматически

```bash
# Для ручного деплоя
npm i -g vercel
vercel --prod
```

### Docker

1. Создайте `.env.production`:

```env
# Production environment variables
DATABASE_URL="postgresql://user:password@db:5432/textil_kompleks"
NEXTAUTH_URL="https://your-domain.com"
# ... остальные переменные
```

2. Запустите с Docker Compose:

```bash
docker-compose up -d
```

### Heroku

1. Создайте приложение Heroku:

```bash
heroku create textil-kompleks
```

2. Добавьте PostgreSQL:

```bash
heroku addons:create heroku-postgresql:hobby-dev
```

3. Настройте переменные окружения:

```bash
heroku config:set NEXTAUTH_SECRET="your-secret"
heroku config:set JWT_SECRET="your-jwt-secret"
# ... остальные переменные
```

4. Деплой:

```bash
git push heroku main
```

5. Выполните миграции:

```bash
heroku run npm run db:migrate
heroku run npm run db:seed
```

### VPS/Dedicated Server

1. Клонируйте репозиторий на сервер
2. Установите зависимости
3. Настройте nginx как reverse proxy
4. Используйте PM2 для управления процессом:

```bash
npm i -g pm2
pm2 start ecosystem.config.js
```

## 📊 Импорт/Экспорт товаров

### Формат CSV

Поддерживаемые колонки (обязательные отмечены *):
- `sku*` - Артикул товара
- `title*` - Название товара  
- `category*` - Категория товара
- `price*` - Цена (число)
- `stock*` - Количество на складе
- `currency` - Валюта (по умолчанию RUB)
- `old_price` - Старая цена
- `description` - Описание товара
- `material` - Материал
- `dimensions` - Размеры
- `weight` - Вес (кг)
- `tags` - Теги (через запятую)
- `images` - Изображения (URL через запятую)
- `seo_title` - SEO заголовок
- `seo_description` - SEO описание
- `slug` - URL (генерируется автоматически)
- `visibility` - Видимость (VISIBLE/HIDDEN/DRAFT)

### Использование

1. Скачайте образец CSV из админ-панели
2. Заполните данные согласно формату
3. Загрузите файл через интерфейс импорта
4. Проверьте результат и исправьте ошибки при необходимости

## 🔒 Безопасность

- JWT токены с коротким временем жизни
- Refresh tokens в HTTP-only cookies
- Защита от CSRF, XSS, SQL Injection
- Rate limiting на API
- Валидация данных с Zod
- Хэширование паролей с bcrypt

## 📈 SEO оптимизация

- Server-Side Rendering для всех страниц
- Автогенерация sitemap.xml
- Meta теги и Open Graph
- JSON-LD разметка для товаров
- ЧПУ URL для всех страниц
- Оптимизация изображений

## 🎨 Кастомизация

### Цвета и стили
Основные цвета настраиваются в `tailwind.config.js`:

```js
colors: {
  primary: {
    50: '#f0f9ff',
    500: '#0ea5e9',
    600: '#0284c7',
    // ...
  }
}
```

### Логотип и брендинг
- Замените файлы в `/public/images/`
- Обновите метаданные в `layout.tsx`
- Настройте информацию о компании в настройках

## 🐛 Решение проблем

### База данных
```bash
# Сброс базы данных
npx prisma migrate reset

# Просмотр состояния миграций
npx prisma migrate status
```

### Кэш Next.js
```bash
# Очистка кэша
rm -rf .next
npm run dev
```

### Проблемы с типами
```bash
# Перегенерация типов Prisma
npm run db:generate
```

## 📞 Поддержка

Для получения поддержки:
1. Проверьте документацию
2. Просмотрите Issues в репозитории
3. Создайте новый Issue с детальным описанием

## 📄 Лицензия

MIT License - см. файл LICENSE для деталей.

---

**ООО «Текстиль Комплекс»** - постельные принадлежности высокого качества с 2004 года.




