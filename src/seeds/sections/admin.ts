import db from "@/config/db/index";
import logger from "@/config/logger";
import { hashPassword } from "@/utils/hashPassword";
import { user } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedAdmin(_ctx: SeedContext): Promise<void> {
  logger.info("🔑 Seeding admin...");
  const hashedAdminPassword = await hashPassword("admin@123");
  const adminResult = await db
    .insert(user)
    .values({
      email: "admin@gmail.com",
      password: hashedAdminPassword,
    })
    .returning({ id: user.id });

  const adminId = adminResult[0]?.id;
  logger.info(`✅ Admin seeded (ID: ${adminId})`);
}