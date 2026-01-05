import { Request, Response } from "express";
import { UserService } from "../services/user.service";

const userService = new UserService();

export class UserController {
  async getAllUsers(req: Request, res: Response): Promise<void> {
    try {
      const users = await userService.getAllUsers();
      res.json(users);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  async getUserById(req: Request, res: Response): Promise<void> {
    try {
      const userId = parseInt(req.params.id);
      const currentUser = req.user!;

      // Проверяем права: либо админ, либо пользователь запрашивает сам себя
      if (currentUser.role !== "admin" && currentUser.userId !== userId) {
        res.status(403).json({ message: "Нет доступа" });
        return;
      }

      const user = await userService.getUserById(userId);
      res.json(user);
    } catch (error: any) {
      res.status(404).json({ message: error.message });
    }
  }

  async updateUserStatus(req: Request, res: Response): Promise<void> {
    try {
      const userId = parseInt(req.params.id);
      const { status } = req.body;
      const currentUser = req.user!;

      const user = await userService.updateUserStatus(
        userId,
        status,
        currentUser
      );
      res.json({
        message: "Статус пользователя обновлен",
        user,
      });
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  }
}
