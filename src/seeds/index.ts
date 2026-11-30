import logger from "@/config/logger";
import { clearDatabase } from "./sections/clear";
import type { SeedContext } from "./sections/types";
import { seedAdmin } from "./sections/admin";

const seed = async () => {
  try {
    logger.info("🌱 Starting database seeding...");

    const ctx: SeedContext = {
      userMap: new Map(),
    };

    await clearDatabase();

    await seedAdmin(ctx);

    logger.info("✨ Database seeding completed successfully! ✨");
    return {
      success: true,
      message: "Database successfully cleared and seeded with the initial admin account.",
    };
  } catch (error: any) {
    logger.error("❌ Seeding failed with error: %s", error.message || error);
    if (error.detail) logger.error("🔍 Postgres Detail: %s", error.detail);
    if (error.hint) logger.error("🔍 Postgres Hint: %s", error.hint);
    const cause = error.cause;
    if (cause) {
      logger.error("🔍 Cause Message: %s", cause.message);
      if (cause.detail) logger.error("🔍 Cause Detail: %s", cause.detail);
      if (cause.hint) logger.error("🔍 Cause Hint: %s", cause.hint);
    }
    throw error;
  }
};

// If run directly from command line (Bun or tsx/node)
if (typeof require !== "undefined" && require.main === module) {
  seed()
    .then(() => {
      logger.info("Seeding script terminated successfully");
      process.exit(0);
    })
    .catch((err) => {
      logger.error("CLI Seeding failed: %s", err);
      process.exit(1);
    });
} else if (
  typeof (globalThis as any).Bun !== "undefined" &&
  (import.meta as any).main
) {
  seed()
    .then(() => {
      logger.info("Seeding script terminated successfully");
      process.exit(0);
    })
    .catch((err) => {
      logger.error("CLI Seeding failed: %s", err);
      process.exit(1);
    });
}

export default seed;