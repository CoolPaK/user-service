import User from "../models/User";
import { UserStatus, IAuthPayload } from "../types";

export class UserService {
  async getAllUsers() {
    return await User.findAll({
      order: [["created_at", "DESC"]],
    });
  }

  async getUserById(id: number) {
    const user = await User.findByPk(id);

    if (!user) {
      throw new Error("Пользователь не найден");
    }

    return user;
  }

  async updateUserStatus(
    id: number,
    status: UserStatus,
    currentUser: IAuthPayload
  ) {
    const user = await User.findByPk(id);

    if (!user) {
      throw new Error("Пользователь не найден");
    }

    // Проверяем права: либо админ, либо пользователь меняет сам себя
    if (currentUser.role !== "admin" && currentUser.userId !== user.id) {
      throw new Error("Нет прав для изменения статуса");
    }

    user.status = status;
    await user.save();

    return user;
  }

  async deleteUser(id: number, currentUser: IAuthPayload) {
    const user = await User.findByPk(id);

    if (!user) {
      throw new Error("Пользователь не найден");
    }

    // Только админ может удалять других пользователей
    if (currentUser.role !== "admin" && currentUser.userId !== user.id) {
      throw new Error("Нет прав для удаления");
    }

    await user.destroy();

    return { message: "Пользователь удален" };
  }
}
