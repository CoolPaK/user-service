🚀 User Service API
Простой и эффективный сервис управления пользователями с JWT аутентификацией, построенный на Node.js с TypeScript.

📋 Оглавление
Быстрый старт
API Endpoints
Примеры использования
Структура проекта
Требования
Конфигурация
Разработка
Тестирование
FAQ
Лицензия

🚀 Быстрый старт
1. Клонирование репозитория
bash
git clone <repository-url>
cd user-service
2. Установка зависимостей
bash
npm install
3. Настройка окружения
bash
cp .env.example .env
4. Запуск в режиме разработки
bash
npm run dev
Сервер будет доступен по адресу: http://localhost:3000

📡 API Endpoints

🔐 Аутентификация
Метод	Endpoint	Описание	Требует токена
POST	/api/auth/register	Регистрация нового пользователя	❌
POST	/api/auth/login	Авторизация, получение JWT токена	❌

👤 Пользователи
Метод	Endpoint	Описание	Требует токена	Права доступа
GET	/api/users/:id	Получение пользователя по ID	✅	Свой ID или админ
GET	/api/users	Получение списка всех пользователей	✅	Только админ
PATCH	/api/users/:id/status	Изменение статуса пользователя	✅	Свой ID или админ

🩺 Проверка сервиса
Метод	Endpoint	Описание
GET	/health	Проверка работоспособности API

💻 Примеры использования
Регистрация пользователя
bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Иван Иванов",
    "birthDate": "1995-05-15",
    "email": "ivan@example.com",
    "password": "password123"
  }'
Авторизация
bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "ivan@example.com",
    "password": "password123"
  }'
Ответ содержит JWT токен для последующих запросов:

json
{
  "user": { ... },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
Получение профиля
bash
curl -X GET http://localhost:3000/api/users/1 \
  -H "Authorization: Bearer ваш_токен_здесь"
Изменение статуса
bash
curl -X PATCH http://localhost:3000/api/users/1/status \
  -H "Authorization: Bearer ваш_токен" \
  -H "Content-Type: application/json" \
  -d '{"status": "blocked"}'

📁 Структура проекта
text
src/
├── config/           # Конфигурация БД
├── controllers/      # Контроллеры запросов
├── middleware/       # Аутентификация и валидация
├── models/          # Модели данных (Sequelize)
├── routes/          # Маршруты Express
├── services/        # Бизнес-логика
├── types/           # TypeScript типы
├── utils/           # Вспомогательные функции
├── app.ts           # Точка входа
└── seed.ts          # Тестовые данные

⚙️ Требования
Node.js: 16.x или выше
npm: 8.x или выше
TypeScript: 4.x или выше
SQLite3: (автоматически устанавливается)

🔧 Конфигурация
Файл окружения (.env)
env
PORT=3000                    # Порт сервера
JWT_SECRET=your_secret_key   # Секретный ключ для JWT
JWT_EXPIRES_IN=24h          # Время жизни токена
NODE_ENV=development        # Режим работы
Модель пользователя
typescript
interface User {
  id: number;
  fullName: string;        // ФИО
  birthDate: Date;         // Дата рождения
  email: string;           // Email (уникальный)
  password: string;        // Хешированный пароль
  role: 'admin' | 'user';  // Роль
  status: 'active' | 'blocked'; // Статус
}

🛠️ Разработка
Запуск в режиме разработки
bash
npm run dev
Создание администратора
bash
npm run create-admin
# Email: admin@example.com
# Password: admin123
Сборка проекта
bash
npm run build    # Компиляция TypeScript
npm start        # Запуск скомпилированной версии

🧪 Тестирование
С Postman
Импортируйте коллекцию user-service.postman_collection.json
Создайте окружение с base_url = http://localhost:3000
Выполните запросы:
Регистрация → Авторизация → Получение профиля

С curl (тестовый скрипт)
bash
# Сделайте скрипт исполняемым
chmod +x test-api.sh

# Запустите тест
./test-api.sh

❓ FAQ

🔴 Сервер не запускается
bash
# Проверьте занят ли порт
lsof -i :3000

# Очистите кэш и переустановите зависимости
rm -rf node_modules package-lock.json
npm install

🔴 Ошибка "Токен отсутствует"
Убедитесь, что заголовок Authorization отправляется
Формат: Authorization: Bearer ваш_токен
Проверьте, что токен не истек (по умолчанию 24 часа)

🔴 Ошибка "Нет доступа"
Обычные пользователи могут получать только свои данные
Для доступа к списку всех пользователей нужна роль admin

🔴 Проблемы с базой данных
bash
# Дайте права на запись файлу БД
chmod 666 database.sqlite

🔐 Безопасность
Пароли: Хранятся в хешированном виде (bcrypt)
Аутентификация: JWT токены с временем жизни
Валидация: Все входные данные проверяются
CORS: Настроены безопасные заголовки

📊 Роли пользователей
Роль	Возможности
user	Управление своим профилем, изменение своего статуса
admin	Полный доступ: просмотр всех пользователей, управление любыми аккаунтами

📝 Скрипты package.json
json
{
  "dev": "nodemon --exec ts-node src/app.ts",    // Разработка
  "build": "tsc",                                // Сборка
  "start": "node dist/app.js",                   // Продакшн
  "seed": "ts-node src/seed.ts",                 // Тестовые данные
  "create-admin": "ts-node src/create-admin.ts"  // Создание админа
}

🌐 Деплой
Docker
bash
docker build -t user-service .
docker run -p 3000:3000 user-service
Ручной деплой
bash
# Продакшн сборка
npm run build

# Запуск
NODE_ENV=production npm start

📄 Лицензия
MIT License - смотрите файл LICENSE для деталей.