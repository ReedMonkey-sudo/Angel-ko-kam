import { pool } from "./config/db/index";
import server from "./config/server";
import { type Request, type Response } from "express";

import env from "./config/env";
import routeInit from "./routes/index";
import logger from "./config/logger";
import errorHandler from "./middlewares/errorHandler";

const startServer = async () => {
  try {
    // Connect to database
    const client = await pool.connect();
    client.release();
    logger.info("✅ Database connected");

    // Initialize routes
    await routeInit(server);

    // 404 handler for /api routes
    server.use("/api", (req: Request, res: Response) => {
      const requestId = res.locals.requestId as string | undefined;
      logger.warn({
        requestId,
        method: req.method,
        path: req.path,
      }, "API route not found");
      res.status(404).json({
        success: false,
        error: "Not Found",
        message: `Api:${req.path} not found`,
        requestId,
      });
    });

    // 404 handler for all other routes (catch-all)
    server.use((req: Request, res: Response) => {
      const requestId = res.locals.requestId as string | undefined;
      res.status(404).json({
        success: false,
        error: "Not Found",
        message: `Route ${req.path} not found`,
        requestId,
      });
    });

    errorHandler(server);
    // Start server
    server.listen(env.PORT, () => {
      logger.info(`🚀 Server is running at port ${env.PORT}`);
    });
  } catch (err: any) {
    logger.error("❌ Server startup failed:", err);
    process.exit(1);
  }
};

startServer();
