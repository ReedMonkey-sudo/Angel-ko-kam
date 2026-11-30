import db from "@/config/db/index";
import logger from "@/config/logger";
import { catering } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedCatering(ctx: SeedContext): Promise<void> {
    const weddingEventId = ctx.weddingEventId!;
    const now = ctx.now!;
    const futureDate = ctx.futureDate!;
    const gourmetCateringBizId = ctx.businessMap.get("Gourmet Catering & Menus")!;
    const corpEventId = ctx.corpEventId!;
    const corporateDate = ctx.corporateDate!;
    const birthdayEventId = ctx.birthdayEventId!;
    const birthdayDate = ctx.birthdayDate!;
    const ktmSpicesBizId = ctx.businessMap.get("Kathmandu Spices & Buffet")!;
    const engagementEventId = ctx.engagementEventId!;
    const engagementDate = ctx.engagementDate!;
    const babyShowerEventId = ctx.babyShowerEventId!;
    const babyShowerDate = ctx.babyShowerDate!;
    const charityGalaEventId = ctx.charityGalaEventId!;
    const charityGalaDate = ctx.charityGalaDate!;
    const newYearEventId = ctx.newYearEventId!;
    const newYearDate = ctx.newYearDate!;
    // 18. Seed Catering Bookings (7 bookings)
    logger.info("🍽️ Seeding catering bookings...");
    const cateringResult = await db.insert(catering).values([
      // Wedding
      {
        name: "Grand Wedding Buffet",
        eventId: weddingEventId,
        perPlateprice: 150,
        noOfpax: 150,
        startDateTime: now,
        endDateTime: futureDate,
        mealType: "Dinner",
        isVeg: false,
        vendorId: gourmetCateringBizId,
      },
      // Tech Summit
      {
        name: "Tech Summit Corporate Lunch",
        eventId: corpEventId,
        perPlateprice: 180,
        noOfpax: 80,
        startDateTime: corporateDate,
        endDateTime: new Date(corporateDate.getTime() + 86400000 * 3),
        mealType: "Lunch",
        isVeg: false,
        vendorId: gourmetCateringBizId,
      },
      // Birthday
      {
        name: "Intimate Birthday Nepalese Feast",
        eventId: birthdayEventId,
        perPlateprice: 100,
        noOfpax: 30,
        startDateTime: birthdayDate,
        endDateTime: new Date(birthdayDate.getTime() + 86400000),
        mealType: "Dinner",
        isVeg: true,
        vendorId: ktmSpicesBizId,
      },
      // Engagement
      {
        name: "Engagement Cocktail Dinner",
        eventId: engagementEventId,
        perPlateprice: 200,
        noOfpax: 100,
        startDateTime: engagementDate,
        endDateTime: new Date(engagementDate.getTime() + 86400000),
        mealType: "Dinner",
        isVeg: false,
        vendorId: gourmetCateringBizId,
      },
      // Baby Shower
      {
        name: "Baby Shower Brunch Spread",
        eventId: babyShowerEventId,
        perPlateprice: 80,
        noOfpax: 25,
        startDateTime: babyShowerDate,
        endDateTime: new Date(babyShowerDate.getTime() + 14400000),
        mealType: "Brunch",
        isVeg: true,
        vendorId: ktmSpicesBizId,
      },
      // Charity Gala
      {
        name: "Gala 5-Course Fundraiser Dinner",
        eventId: charityGalaEventId,
        perPlateprice: 300,
        noOfpax: 120,
        startDateTime: charityGalaDate,
        endDateTime: new Date(charityGalaDate.getTime() + 86400000),
        mealType: "Dinner",
        isVeg: false,
        vendorId: gourmetCateringBizId,
      },
      // New Year
      {
        name: "New Year Gourmet Countdown Dinner",
        eventId: newYearEventId,
        perPlateprice: 250,
        noOfpax: 200,
        startDateTime: newYearDate,
        endDateTime: new Date(newYearDate.getTime() + 21600000),
        mealType: "Dinner",
        isVeg: false,
        vendorId: gourmetCateringBizId,
      },
    ]).returning({ id: catering.id });

    const weddingCateringId = cateringResult[0]!.id;
    const corpCateringId = cateringResult[1]!.id;
    const bdayCateringId = cateringResult[2]!.id;
    const engagementCateringId = cateringResult[3]!.id;
    const babyShowerCateringId = cateringResult[4]!.id;
    const galaCateringId = cateringResult[5]!.id;
    const nyeCateringId = cateringResult[6]!.id;

    ctx.weddingCateringId = weddingCateringId;
    ctx.corpCateringId = corpCateringId;
    ctx.bdayCateringId = bdayCateringId;
    ctx.engagementCateringId = engagementCateringId;
    ctx.babyShowerCateringId = babyShowerCateringId;
    ctx.galaCateringId = galaCateringId;
    ctx.nyeCateringId = nyeCateringId;
    logger.info(`✅ Seeded ${cateringResult.length} catering bookings`);

}
