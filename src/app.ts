import "dotenv/config";
import "reflect-metadata";
import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import helmet from "helmet";
import sequelize from "./config/database";
import authRoutes from "./routes/auth.routes";
import userRoutes from "./routes/user.routes";

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Роуты
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

// Проверка здоровья
app.get("/health", (req: Request, res: Response) => {
  res.json({
    status: "OK",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
  });
});

// Обработка 404
app.use((req: Request, res: Response) => {
  res.status(404).json({ message: "Маршрут не найден" });
});

// Обработка ошибок
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error("Ошибка сервера:", err);
  res.status(500).json({
    message: "Внутренняя ошибка сервера",
    ...(process.env.NODE_ENV === "development" && {
      error: err.message,
      stack: err.stack,
    }),
  });
});

// Инициализация базы данных и запуск сервера
async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("База данных подключена успешно");

    // Синхронизация моделей с БД
    await sequelize.sync({
      force: process.env.NODE_ENV === "development | false",
    });
    console.log("Модели синхронизированы с базой данных");

    app.listen(PORT, () => {
      console.log(`🚀 Сервер запущен на порту ${PORT}`);
      console.log(`📝 Документация API:`);
      console.log(`   POST   http://localhost:${PORT}/api/auth/register`);
      console.log(`   POST   http://localhost:${PORT}/api/auth/login`);
      console.log(`   GET    http://localhost:${PORT}/api/users/:id`);
      console.log(`   GET    http://localhost:${PORT}/api/users (admin only)`);
      console.log(`   PATCH  http://localhost:${PORT}/api/users/:id/status`);
    });
  } catch (error) {
    console.error("Ошибка при запуске сервера:", error);
    process.exit(1);
  }
}

startServer();

export default app;
