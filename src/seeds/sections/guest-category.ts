import db from "@/config/db/index";
import logger from "@/config/logger";
import { guestCategoryschema } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedGuestCategories(ctx: SeedContext): Promise<void> {
    const weddingEventId = ctx.weddingEventId!;
    const corpEventId = ctx.corpEventId!;
    const anniversaryEventId = ctx.anniversaryEventId!;
    const engagementEventId = ctx.engagementEventId!;
    const babyShowerEventId = ctx.babyShowerEventId!;
    const charityGalaEventId = ctx.charityGalaEventId!;
    const farewellEventId = ctx.farewellEventId!;
    const newYearEventId = ctx.newYearEventId!;
    // 12. Seed Guest Categories
    logger.info("📋 Seeding guest categories...");
    await db.insert(guestCategoryschema).values([
      { category_title: "VIP", eventId: weddingEventId, priority: 1 },
      { category_title: "Bride Family", eventId: weddingEventId, priority: 2 },
      { category_title: "Friends", eventId: weddingEventId, priority: 3 },
      { category_title: "Keynote Speakers", eventId: corpEventId, priority: 1 },
      { category_title: "General Attendees", eventId: corpEventId, priority: 2 },
      { category_title: "Close Family", eventId: anniversaryEventId, priority: 1 },
      { category_title: "Bride Side", eventId: engagementEventId, priority: 1 },
      { category_title: "Groom Side", eventId: engagementEventId, priority: 2 },
      { category_title: "Mutual Friends", eventId: engagementEventId, priority: 3 },
      { category_title: "Mom's Circle", eventId: babyShowerEventId, priority: 1 },
      { category_title: "Office Friends", eventId: babyShowerEventId, priority: 2 },
      { category_title: "Donors & Sponsors", eventId: charityGalaEventId, priority: 1 },
      { category_title: "VIP Guests", eventId: charityGalaEventId, priority: 2 },
      { category_title: "Colleagues", eventId: farewellEventId, priority: 1 },
      { category_title: "Close Friends", eventId: farewellEventId, priority: 2 },
      { category_title: "VIP Reserved", eventId: newYearEventId, priority: 1 },
      { category_title: "General Entry", eventId: newYearEventId, priority: 2 },
    ]);
    logger.info("✅ Guest categories seeded successfully");

}
