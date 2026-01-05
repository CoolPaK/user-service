export enum UserRole {
  ADMIN = "admin",
  USER = "user",
}

export enum UserStatus {
  ACTIVE = "active",
  BLOCKED = "blocked",
}

export interface IUser {
  id: number;
  fullName: string;
  birthDate: Date;
  email: string;
  password: string;
  role: UserRole;
  status: UserStatus;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ILoginRequest {
  email: string;
  password: string;
}

export interface IRegisterRequest {
  fullName: string;
  birthDate: string;
  email: string;
  password: string;
}

export interface IAuthPayload {
  userId: number;
  email: string;
  role: UserRole;
}

export interface DecodedToken extends IAuthPayload {
  iat: number;
  exp: number;
}
