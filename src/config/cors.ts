import cors from "cors";
import env from "./env";

const corsOptions = cors({
  origin: env.FRONTEND_URL,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization", "Api-Key"],
  credentials: true,
  exposedHeaders: ["Authorization", "Api-Key", "X-Request-Id"],
  maxAge: 86400,
});

export default corsOptions;