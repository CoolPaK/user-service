import Joi from "joi";
import { UserRole, UserStatus } from "../types";

export const registerSchema = Joi.object({
  fullName: Joi.string().min(2).max(100).required().messages({
    "string.empty": "ФИО обязательно",
    "string.min": "ФИО должно содержать минимум 2 символа",
  }),
  birthDate: Joi.date().iso().max("now").required().messages({
    "date.format": "Дата должна быть в формате ISO (YYYY-MM-DD)",
    "date.max": "Дата рождения не может быть в будущем",
  }),
  email: Joi.string().email().required().messages({
    "string.email": "Неверный формат email",
  }),
  password: Joi.string().min(6).required().messages({
    "string.min": "Пароль должен содержать минимум 6 символов",
  }),
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

export const updateUserSchema = Joi.object({
  fullName: Joi.string().min(2).max(100),
  birthDate: Joi.date().iso().max("now"),
  status: Joi.string().valid(...Object.values(UserStatus)),
});

export const userIdSchema = Joi.object({
  id: Joi.number().integer().positive().required(),
});
