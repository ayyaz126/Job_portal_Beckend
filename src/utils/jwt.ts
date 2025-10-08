import jwt, { Secret, SignOptions } from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();


const ACCESS_SECRET: Secret = process.env.ACCESS_TOKEN_SECRET!;
const REFRESH_SECRET: Secret = process.env.REFRESH_TOKEN_SECRET!;
const ACCESS_EXPIRES_IN = process.env.ACCESS_TOKEN_EXPIRES_IN || "15m";
const REFRESH_EXPIRES_IN = process.env.REFRESH_TOKEN_EXPIRES_IN || "7d";

export interface JWTPayload {
  id: string;
  role: string;
  email: string;
}
export const signAccessToken = (payload: JWTPayload): string => {
  const options: SignOptions = { expiresIn: ACCESS_EXPIRES_IN as any };
  return jwt.sign(payload, ACCESS_SECRET, options);
};
export const signRefreshToken = (payload: JWTPayload): string => {
  const options: SignOptions = { expiresIn: REFRESH_EXPIRES_IN  as any};
  return jwt.sign(payload, REFRESH_SECRET, options);
};
export const verifyAccessToken = (token: string): JWTPayload => {
  return jwt.verify(token, ACCESS_SECRET) as JWTPayload;
};
export const verifyRefreshToken = (token: string): JWTPayload => {
  return jwt.verify(token, REFRESH_SECRET) as JWTPayload;
};
