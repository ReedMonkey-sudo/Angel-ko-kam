import db from "@/config/db/index";
import logger from "@/config/logger";
import { category } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedCategories(ctx: SeedContext): Promise<void> {
    // 5. Seed Category
    logger.info("📂 Seeding hierarchical categories...");
    const categoriesData = [
      { title: "Wedding", parentId: null, question: [{ question: "What is your guest count?" }], infos: {} },
      { title: "Corporate Event", parentId: null, question: [{ question: "What is the corporate domain?" }], infos: {} },
      { title: "Social Gathering", parentId: null, question: [{ question: "Is it a public gathering?" }], infos: {} },
      { title: "Religious Ceremony", parentId: null, question: [{ question: "What religion/tradition?" }], infos: {} },
    ];
    const insertedCats = await db.insert(category).values(categoriesData).returning({ id: category.id, title: category.title });
    const weddingCatId = insertedCats[0]!.id;
    const corpCatId = insertedCats[1]!.id;
    const socialCatId = insertedCats[2]!.id;
    const religiousCatId = insertedCats[3]!.id;

    // Add child categories
    await db.insert(category).values([
      { title: "Reception", parentId: weddingCatId, question: [], infos: {} },
      { title: "Engagement", parentId: weddingCatId, question: [], infos: {} },
      { title: "Seminar", parentId: corpCatId, question: [], infos: {} },
      { title: "Conference", parentId: corpCatId, question: [], infos: {} },
      { title: "Product Launch", parentId: corpCatId, question: [], infos: {} },
      { title: "Birthday Party", parentId: socialCatId, question: [], infos: {} },
      { title: "Anniversary", parentId: socialCatId, question: [], infos: {} },
      { title: "Baby Shower", parentId: socialCatId, question: [], infos: {} },
      { title: "Farewell", parentId: socialCatId, question: [], infos: {} },
      { title: "New Year Party", parentId: socialCatId, question: [], infos: {} },
      { title: "Puja", parentId: religiousCatId, question: [], infos: {} },
      { title: "Bratabandha", parentId: religiousCatId, question: [], infos: {} },
    ]);
    logger.info("✅ Hierarchical categories seeded successfully");

}
