import { Request, Response, NextFunction } from "express";
import { JwtUtils } from "../utils/jwt.utils";
import { IAuthPayload } from "../types";

export const authenticateToken = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    res.status(401).json({ message: "Токен отсутствует" });
    return;
  }

  try {
    const decoded = JwtUtils.verifyToken(token);
    req.user = decoded;
    next();
  } catch (error: any) {
    res.status(403).json({ message: error.message || "Неверный токен" });
  }
};

export const authorizeRoles = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ message: "Не авторизован" });
      return;
    }

    if (!roles.includes(req.user.role)) {
      res.status(403).json({ message: "Нет доступа" });
      return;
    }

    next();
  };
};
