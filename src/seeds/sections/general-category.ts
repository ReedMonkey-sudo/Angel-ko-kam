import db from "@/config/db/index";
import logger from "@/config/logger";
import { generalCategory } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedGeneralCategories(ctx: SeedContext): Promise<void> {
    // 4. Seed General Categories
    logger.info("🏷️ Seeding general categories...");
    const generalCategoriesData = [
      { name: "Venue", type: "budget" },
      { name: "Transportation", type: "budget" },
      { name: "Floral", type: "budget" },
      { name: "Catering", type: "budget" },
      { name: "Photography", type: "budget" },
      { name: "Music", type: "budget" },
      { name: "Decoration", type: "budget" },
      { name: "Lighting", type: "budget" },
      { name: "Entertainment", type: "budget" },
      { name: "Miscellaneous", type: "budget" },
      { name: "Package", type: "budget" },
      { name: "Gift", type: "budget" },
      { name: "Wedding", type: "Event" },
      { name: "Engagement", type: "Event" },
      { name: "Reception", type: "Event" },
      { name: "Nikkah", type: "Event" },
      { name: "Cooperate Event", type: "Event" },
    ];
    const insertedGenCats = await db.insert(generalCategory).values(generalCategoriesData).returning({ id: generalCategory.id, name: generalCategory.name });
    logger.info(`✅ Seeded ${insertedGenCats.length} general categories`);

}
