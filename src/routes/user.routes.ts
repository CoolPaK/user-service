import { Router } from "express";
import { UserController } from "../controllers/user.controller";
import {
  authenticateToken,
  authorizeRoles,
} from "../middleware/auth.middleware";
import { validateParams } from "../middleware/validation.middleware";
import { userIdSchema } from "../utils/validationSchemas";
import { UserRole } from "../types";

const router = Router();
const userController = new UserController();

// Все роуты требуют аутентификации
router.use(authenticateToken);

// Получение списка пользователей - только для админа
router.get("/", authorizeRoles(UserRole.ADMIN), userController.getAllUsers);

// Получение пользователя по ID
router.get("/:id", validateParams(userIdSchema), userController.getUserById);

// Блокировка/разблокировка пользователя
router.patch(
  "/:id/status",
  validateParams(userIdSchema),
  userController.updateUserStatus
);

export default router;
