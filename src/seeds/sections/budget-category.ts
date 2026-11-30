import db from "@/config/db/index";
import logger from "@/config/logger";
import { budgetCategory } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedBudgetCategories(ctx: SeedContext): Promise<void> {
    const weddingEventId = ctx.weddingEventId!;
    const corpEventId = ctx.corpEventId!;
    const birthdayEventId = ctx.birthdayEventId!;
    const engagementEventId = ctx.engagementEventId!;
    const babyShowerEventId = ctx.babyShowerEventId!;
    const charityGalaEventId = ctx.charityGalaEventId!;
    const farewellEventId = ctx.farewellEventId!;
    const newYearEventId = ctx.newYearEventId!;
    // 17. Seed Budget Categories
    logger.info("💰 Seeding budget categories...");
    const budgetCatResult = await db.insert(budgetCategory).values([
      // Wedding
      { name: "Venue & Hotel Rooms", eventId: weddingEventId, allocatedBudget: "20000.00" },
      { name: "Food & Catering Services", eventId: weddingEventId, allocatedBudget: "25000.00" },
      { name: "Decorations & Florist", eventId: weddingEventId, allocatedBudget: "10000.00" },
      { name: "Gifts & Souvenirs", eventId: weddingEventId, allocatedBudget: "5000.00" },
      // Corporate Summit
      { name: "Resort Venue Booking", eventId: corpEventId, allocatedBudget: "25000.00" },
      { name: "Speakers Honorarium & Travel", eventId: corpEventId, allocatedBudget: "10000.00" },
      { name: "Technical Equipment Setup", eventId: corpEventId, allocatedBudget: "5000.00" },
      // Birthday
      { name: "Lawn Hire & Food Catering", eventId: birthdayEventId, allocatedBudget: "6000.00" },
      { name: "Birthday Decor & Cake", eventId: birthdayEventId, allocatedBudget: "2000.00" },
      // Engagement
      { name: "Venue Hire & Setup", eventId: engagementEventId, allocatedBudget: "15000.00" },
      { name: "Rings & Jewelry", eventId: engagementEventId, allocatedBudget: "8000.00" },
      { name: "Catering & Bar", eventId: engagementEventId, allocatedBudget: "7000.00" },
      { name: "Photography & Video", eventId: engagementEventId, allocatedBudget: "3000.00" },
      { name: "Decor & Florals", eventId: engagementEventId, allocatedBudget: "2000.00" },
      // Baby Shower
      { name: "Venue & Brunch Setup", eventId: babyShowerEventId, allocatedBudget: "5000.00" },
      { name: "Decor & Games", eventId: babyShowerEventId, allocatedBudget: "3000.00" },
      { name: "Return Gifts", eventId: babyShowerEventId, allocatedBudget: "4000.00" },
      // Charity Gala
      { name: "Resort & Banquet Hire", eventId: charityGalaEventId, allocatedBudget: "25000.00" },
      { name: "Entertainment & Live Band", eventId: charityGalaEventId, allocatedBudget: "8000.00" },
      { name: "Auction & Printing", eventId: charityGalaEventId, allocatedBudget: "7000.00" },
      { name: "F&B for Gala Dinner", eventId: charityGalaEventId, allocatedBudget: "10000.00" },
      // Farewell
      { name: "Rooftop Venue & Snacks", eventId: farewellEventId, allocatedBudget: "6000.00" },
      { name: "Farewell Gift & Card", eventId: farewellEventId, allocatedBudget: "4000.00" },
      // New Year
      { name: "Venue & DJ Booking", eventId: newYearEventId, allocatedBudget: "25000.00" },
      { name: "Dinner & Midnight Toast", eventId: newYearEventId, allocatedBudget: "15000.00" },
      { name: "Fireworks & Light Show", eventId: newYearEventId, allocatedBudget: "10000.00" },
      { name: "Decor & Photo Booth", eventId: newYearEventId, allocatedBudget: "5000.00" },
    ]).returning({ id: budgetCategory.id });

    const venueWeddingBudgetCatId = budgetCatResult[0]!.id;
    const caterWeddingBudgetCatId = budgetCatResult[1]!.id;
    const decorWeddingBudgetCatId = budgetCatResult[2]!.id;
    const giftWeddingBudgetCatId = budgetCatResult[3]!.id;
    const resortCorpBudgetCatId = budgetCatResult[4]!.id;
    const engVenueBudgetCatId = budgetCatResult[9]!.id;
    const engRingsBudgetCatId = budgetCatResult[10]!.id;
    const engCaterBudgetCatId = budgetCatResult[11]!.id;
    const engPhotoBudgetCatId = budgetCatResult[12]!.id;
    const babyVenueBudgetCatId = budgetCatResult[14]!.id;
    const babyDecorBudgetCatId = budgetCatResult[15]!.id;
    const babyGiftsBudgetCatId = budgetCatResult[16]!.id;
    const galaVenueBudgetCatId = budgetCatResult[17]!.id;
    const galaEntBudgetCatId = budgetCatResult[18]!.id;
    const galaFbBudgetCatId = budgetCatResult[20]!.id;
    const farewellVenueBudgetCatId = budgetCatResult[21]!.id;
    const farewellGiftBudgetCatId = budgetCatResult[22]!.id;
    const nyeVenueBudgetCatId = budgetCatResult[23]!.id;
    const nyeDinnerBudgetCatId = budgetCatResult[24]!.id;
    const nyeFireworksBudgetCatId = budgetCatResult[25]!.id;

    ctx.venueWeddingBudgetCatId = venueWeddingBudgetCatId;
    ctx.caterWeddingBudgetCatId = caterWeddingBudgetCatId;
    ctx.decorWeddingBudgetCatId = decorWeddingBudgetCatId;
    ctx.giftWeddingBudgetCatId = giftWeddingBudgetCatId;
    ctx.resortCorpBudgetCatId = resortCorpBudgetCatId;
    ctx.engVenueBudgetCatId = engVenueBudgetCatId;
    ctx.engRingsBudgetCatId = engRingsBudgetCatId;
    ctx.engCaterBudgetCatId = engCaterBudgetCatId;
    ctx.engPhotoBudgetCatId = engPhotoBudgetCatId;
    ctx.babyVenueBudgetCatId = babyVenueBudgetCatId;
    ctx.babyDecorBudgetCatId = babyDecorBudgetCatId;
    ctx.babyGiftsBudgetCatId = babyGiftsBudgetCatId;
    ctx.galaVenueBudgetCatId = galaVenueBudgetCatId;
    ctx.galaEntBudgetCatId = galaEntBudgetCatId;
    ctx.galaFbBudgetCatId = galaFbBudgetCatId;
    logger.info(`✅ Seeded ${budgetCatResult.length} budget categories`);

}
