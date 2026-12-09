import express, { type Express, type Request, type Response, type NextFunction } from "express";
import { randomUUID } from "node:crypto";
import logger from "./logger";
import corsOptions from "./cors";
import helmetOptions from "./helmet";
import swaggerUi from "swagger-ui-express";
import openApiSpec from "./swagger";

const server: Express = express();
server.use((_: Request, res: Response, next: NextFunction) => {
  const requestId = randomUUID();
  res.locals.requestId = requestId;
  res.setHeader("X-Request-Id", requestId);
  next();
});
server.use(helmetOptions);
server.use(express.json({ limit: "10mb" }));
server.use(express.urlencoded({ limit: "10mb", extended: true }));
server.use(corsOptions);
server.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openApiSpec));
server.get("/api-docs.json", (_: Request, res: Response) => {
  res.json(openApiSpec);
});

// Request logging middleware
server.use((req: Request, res: Response, next: NextFunction) => {
  logger.debug({
    requestId: res.locals.requestId,
    method: req.method,
    path: req.path,
  }, "Incoming request");
  next();
});

// Root health check endpoint
server.get("/", (_: Request, res: Response) => {
  res.send("server is running");
});

export default server;
