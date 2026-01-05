import sequelize from "./config/database";
import User from "./models/User";

async function createAdmin() {
  try {
    await sequelize.authenticate();
    console.log("База данных подключена");

    // Проверяем, существует ли уже админ
    const existingAdmin = await User.findOne({
      where: { email: "admin@example.com" },
    });

    if (existingAdmin) {
      console.log("Администратор уже существует");
      process.exit(0);
    }

    // Создаем администратора
    const admin = await User.create({
      fullName: "Администратор Системы",
      birthDate: new Date("1990-01-01"),
      email: "admin@example.com",
      password: "admin123",
      role: "admin",
      status: "active",
    });

    console.log("✅ Администратор создан:");
    console.log(`   Email: ${admin.email}`);
    console.log(`   Роль: ${admin.role}`);
    console.log(`   Пароль: admin123`);

    process.exit(0);
  } catch (error) {
    console.error("❌ Ошибка:", error);
    process.exit(1);
  }
}

createAdmin();
