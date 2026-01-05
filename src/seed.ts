import sequelize from "./config/database";
import User from "./models/User";
import { UserRole, UserStatus } from "./types";

async function seed() {
  try {
    console.log("Начало создания seed данных...");

    // Синхронизация с force: true (очистит таблицы)
    await sequelize.sync({ force: true });
    console.log("Таблицы созданы/очищены");

    // Создаем админа
    const admin = await User.create({
      fullName: "Администратор Системы",
      birthDate: new Date("1990-01-01"),
      email: "admin@example.com",
      password: "admin123",
      role: UserRole.ADMIN,
      status: UserStatus.ACTIVE,
    });
    console.log("Администратор создан:", admin.email);

    // Создаем обычного пользователя
    const user = await User.create({
      fullName: "Иван Иванов",
      birthDate: new Date("1995-05-15"),
      email: "user@example.com",
      password: "user123",
      role: UserRole.USER,
      status: UserStatus.ACTIVE,
    });
    console.log("Пользователь создан:", user.email);

    // Проверяем созданных пользователей
    const users = await User.findAll({
      attributes: ["id", "fullName", "email", "role", "status"],
    });

    console.log("\n📊 Создано пользователей:", users.length);
    console.log("📋 Список пользователей:");
    users.forEach((u) => {
      console.log(`  - ${u.fullName} (${u.email}) - ${u.role} - ${u.status}`);
    });

    console.log("\n✅ Seed данные созданы успешно!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Ошибка при создании seed данных:", error);
    process.exit(1);
  }
}

// Запускаем seed
if (require.main === module) {
  seed();
}
