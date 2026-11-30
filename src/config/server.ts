import express, { type Express, type Request, type Response, type NextFunction } from "express";
import logger from "./logger";
import corsOptions from "./cors";
import helmetOptions from "./helmet";
import swaggerUi from "swagger-ui-express";
import openApiSpec from "./swagger";

const server: Express = express();
server.use(helmetOptions);
server.use(express.json({ limit: "100mb" }));
server.use(express.urlencoded({ limit: "100mb", extended: true }));
server.use(corsOptions);
server.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openApiSpec));
server.get("/api-docs.json", (_: Request, res: Response) => {
  res.json(openApiSpec);
});

// Request logging middleware
server.use((req: Request, _: Response, next: NextFunction) => {
  logger.debug(`Incoming request: ${req.method} ${req.path}`);
  next();
});

// Root health check endpoint
server.get("/", (_: Request, res: Response) => {
  res.send("server is running");
});

export default server;
