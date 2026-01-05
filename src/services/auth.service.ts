import User from "../models/User";
import { IRegisterRequest, ILoginRequest, IAuthPayload } from "../types";
import { JwtUtils } from "../utils/jwt.utils";

export class AuthService {
  async register(userData: IRegisterRequest) {
    try {
      const existingUser = await User.findOne({
        where: { email: userData.email },
      });

      if (existingUser) {
        throw new Error("Пользователь с таким email уже существует");
      }

      const user = await User.create({
        fullName: userData.fullName,
        birthDate: new Date(userData.birthDate),
        email: userData.email,
        password: userData.password,
        role: "user",
        status: "active",
      });

      return user;
    } catch (error) {
      throw error;
    }
  }

  async login(loginData: ILoginRequest) {
    try {
      const user = await User.findOne({ where: { email: loginData.email } });

      if (!user) {
        throw new Error("Неверный email или пароль");
      }

      if (user.status !== "active") {
        throw new Error("Пользователь заблокирован");
      }

      const isValidPassword = await user.comparePassword(loginData.password);

      if (!isValidPassword) {
        throw new Error("Неверный email или пароль");
      }

      const payload: IAuthPayload = {
        userId: user.id,
        email: user.email,
        role: user.role,
      };

      const token = JwtUtils.generateToken(payload);

      return {
        user: user.toJSON(),
        token,
      };
    } catch (error) {
      throw error;
    }
  }
}
