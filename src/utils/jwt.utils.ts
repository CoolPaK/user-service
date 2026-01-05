import jwt, { SignOptions } from "jsonwebtoken";
import { IAuthPayload } from "../types";

export class JwtUtils {
  private static readonly DEFAULT_SECRET =
    "default-secret-key-change-in-production";
  private static readonly DEFAULT_EXPIRES_IN = "24h";

  static getSecret(): string {
    return process.env.JWT_SECRET || this.DEFAULT_SECRET;
  }

  static getExpiresIn(): string | number {
    return process.env.JWT_EXPIRES_IN || this.DEFAULT_EXPIRES_IN;
  }

  static generateToken(payload: IAuthPayload): string {
    const secret = this.getSecret();
    const expiresIn = this.getExpiresIn();

    const options: SignOptions = { expiresIn };
    return jwt.sign(payload, secret, options);
  }

  static verifyToken(token: string): IAuthPayload {
    const secret = this.getSecret();

    try {
      const decoded = jwt.verify(token, secret) as IAuthPayload;
      return decoded;
    } catch (error) {
      throw new Error("Неверный или просроченный токен");
    }
  }
}
