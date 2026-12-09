import dotenv from "dotenv";
dotenv.config();

interface EnvConfig {
  APP_NAME: string;
  MODE: "development" | "production" | "test";
  PORT: number;
  DATABASE_URL: string;
  JWT_SECRET: string;
  TIMEZONE: string;
  REDIS_HOST?: string;
  REDIS_PORT?: string;
  REDIS_PASSWORD?: string;
  REDIS_USER?: string;
  REDIS_TLS?: string;
  FRONTEND_URL?: string;
  API_KEY?: string;
  OPENROUTER_API_KEY?: string;
  OPENROUTER_MODEL?: string;
  UPLOAD_DIR?: string;
}

const env: EnvConfig = {
  APP_NAME: process.env.APP_NAME || "",
  MODE: (process.env.MODE as EnvConfig["MODE"]) || "development",
  PORT: Number(process.env.PORT) || 9000,
  DATABASE_URL: process.env.DATABASE_URL || "",
  JWT_SECRET: process.env.JWT_SECRET || "",
  TIMEZONE: process.env.TIMEZONE || "Asia/Kathmandu",
  REDIS_HOST: process.env.REDIS_HOST || "127.0.0.1",
  REDIS_PORT: process.env.REDIS_PORT || "6379",
  REDIS_USER: process.env.REDIS_USER,
  REDIS_TLS: process.env.REDIS_TLS,
  FRONTEND_URL: process.env.FRONTEND_URL || "http://localhost:5173",
  REDIS_PASSWORD: process.env.REDIS_PASSWORD,
  API_KEY: process.env.API_KEY,
  OPENROUTER_API_KEY: process.env.OPENROUTER_API_KEY,
  OPENROUTER_MODEL: process.env.OPENROUTER_MODEL || "openai/gpt-4o-mini",
  UPLOAD_DIR: process.env.UPLOAD_DIR,
};

export default env;