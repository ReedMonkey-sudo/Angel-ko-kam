import db from "@/config/db/index";
import logger from "@/config/logger";
import { expense } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedExpenses(ctx: SeedContext): Promise<void> {
    const venueWeddingBudgetCatId = ctx.venueWeddingBudgetCatId!;
    const weddingEventId = ctx.weddingEventId!;
    const grandPalaceBizId = ctx.businessMap.get("Grand Palace Venues")!;
    const caterWeddingBudgetCatId = ctx.caterWeddingBudgetCatId!;
    const weddingCateringId = ctx.weddingCateringId!;
    const gourmetCateringBizId = ctx.businessMap.get("Gourmet Catering & Menus")!;
    const decorWeddingBudgetCatId = ctx.decorWeddingBudgetCatId!;
    const creativeBloomsBizId = ctx.businessMap.get("Creative Blooms & Decor")!;
    const giftWeddingBudgetCatId = ctx.giftWeddingBudgetCatId!;
    const tvGiftId = ctx.tvGiftId!;
    const resortCorpBudgetCatId = ctx.resortCorpBudgetCatId!;
    const corpEventId = ctx.corpEventId!;
    const himalayanResortBizId = ctx.businessMap.get("Himalayan Luxury Resort & Garden")!;
    const engVenueBudgetCatId = ctx.engVenueBudgetCatId!;
    const engagementEventId = ctx.engagementEventId!;
    const lakesideBanquetBizId = ctx.businessMap.get("Pokhara Lakeside Banquet")!;
    const engRingsBudgetCatId = ctx.engRingsBudgetCatId!;
    const engCaterBudgetCatId = ctx.engCaterBudgetCatId!;
    const engagementCateringId = ctx.engagementCateringId!;
    const engPhotoBudgetCatId = ctx.engPhotoBudgetCatId!;
    const snapshotPhotoBizId = ctx.businessMap.get("Snapshot Wedding Photography")!;
    const babyVenueBudgetCatId = ctx.babyVenueBudgetCatId!;
    const babyShowerEventId = ctx.babyShowerEventId!;
    const babyShowerCateringId = ctx.babyShowerCateringId!;
    const ktmSpicesBizId = ctx.businessMap.get("Kathmandu Spices & Buffet")!;
    const babyDecorBudgetCatId = ctx.babyDecorBudgetCatId!;
    const babyGiftsBudgetCatId = ctx.babyGiftsBudgetCatId!;
    const babyBasketGiftId = ctx.babyBasketGiftId!;
    const galaVenueBudgetCatId = ctx.galaVenueBudgetCatId!;
    const charityGalaEventId = ctx.charityGalaEventId!;
    const galaEntBudgetCatId = ctx.galaEntBudgetCatId!;
    const beatsRhythmsBizId = ctx.businessMap.get("Beats & Rhythms Entertainment")!;
    const galaFbBudgetCatId = ctx.galaFbBudgetCatId!;
    const galaCateringId = ctx.galaCateringId!;
    // 22. Seed Expenses (15 expenses)
    logger.info("💵 Seeding expenses...");
    const expenseResult = await db.insert(expense).values([
      // Wedding
      {
        categoryId: venueWeddingBudgetCatId,
        subEventid: weddingEventId,
        cateringId: null,
        name: "Grand Ballroom Holding Deposit",
        businessId: grandPalaceBizId,
        giftId: null,
        allocatedAmount: "10000.00",
        nextDueDate: "2026-07-01",
        notes: "Initial advance to secure venue.",
      },
      {
        categoryId: caterWeddingBudgetCatId,
        subEventid: weddingEventId,
        cateringId: weddingCateringId,
        name: "Catering Menu Downpayment",
        businessId: gourmetCateringBizId,
        giftId: null,
        allocatedAmount: "12000.00",
        nextDueDate: "2026-07-05",
        notes: "Plate prep advance amount.",
      },
      {
        categoryId: decorWeddingBudgetCatId,
        subEventid: weddingEventId,
        cateringId: null,
        name: "Wedding Stage Decor Advance",
        businessId: creativeBloomsBizId,
        giftId: null,
        allocatedAmount: "5000.00",
        nextDueDate: "2026-07-15",
        notes: "Flower imports cost.",
      },
      {
        categoryId: giftWeddingBudgetCatId,
        subEventid: weddingEventId,
        cateringId: null,
        name: "Smart TV Purchase",
        businessId: null,
        giftId: tvGiftId,
        allocatedAmount: "500.00",
        nextDueDate: "2026-06-25",
        notes: "Bought from electronics shop.",
      },
      // Corp Event
      {
        categoryId: resortCorpBudgetCatId,
        subEventid: corpEventId,
        cateringId: null,
        name: "Himalayan Pavilion Booking Cost",
        businessId: himalayanResortBizId,
        giftId: null,
        allocatedAmount: "20000.00",
        nextDueDate: "2026-07-20",
        notes: "Complete hall hire charge.",
      },
      // Engagement
      {
        categoryId: engVenueBudgetCatId,
        subEventid: engagementEventId,
        cateringId: null,
        name: "Lakeside Hall Booking Advance",
        businessId: lakesideBanquetBizId,
        giftId: null,
        allocatedAmount: "8000.00",
        nextDueDate: "2026-07-01",
        notes: "50% venue advance.",
      },
      {
        categoryId: engRingsBudgetCatId,
        subEventid: engagementEventId,
        cateringId: null,
        name: "Engagement Rings Purchase",
        businessId: null,
        giftId: null,
        allocatedAmount: "7500.00",
        nextDueDate: "2026-06-30",
        notes: "Diamond solitaire + platinum band.",
      },
      {
        categoryId: engCaterBudgetCatId,
        subEventid: engagementEventId,
        cateringId: engagementCateringId,
        name: "Cocktail Dinner Catering Advance",
        businessId: gourmetCateringBizId,
        giftId: null,
        allocatedAmount: "5000.00",
        nextDueDate: "2026-07-05",
        notes: "Per plate advance for 100 pax.",
      },
      {
        categoryId: engPhotoBudgetCatId,
        subEventid: engagementEventId,
        cateringId: null,
        name: "Photography Package Booking",
        businessId: snapshotPhotoBizId,
        giftId: null,
        allocatedAmount: "2500.00",
        nextDueDate: "2026-07-10",
        notes: "Full day candid + traditional.",
      },
      // Baby Shower
      {
        categoryId: babyVenueBudgetCatId,
        subEventid: babyShowerEventId,
        cateringId: babyShowerCateringId,
        name: "Brunch Catering Advance",
        businessId: ktmSpicesBizId,
        giftId: null,
        allocatedAmount: "2500.00",
        nextDueDate: "2026-06-25",
        notes: "25 pax brunch setup.",
      },
      {
        categoryId: babyDecorBudgetCatId,
        subEventid: babyShowerEventId,
        cateringId: null,
        name: "Pastel Decor & Balloons",
        businessId: creativeBloomsBizId,
        giftId: null,
        allocatedAmount: "2000.00",
        nextDueDate: "2026-06-28",
        notes: "Teddy bear theme decorations.",
      },
      {
        categoryId: babyGiftsBudgetCatId,
        subEventid: babyShowerEventId,
        cateringId: null,
        name: "Return Gift Baskets",
        businessId: null,
        giftId: babyBasketGiftId,
        allocatedAmount: "1500.00",
        nextDueDate: "2026-06-22",
        notes: "15 baskets for guests.",
      },
      // Charity Gala
      {
        categoryId: galaVenueBudgetCatId,
        subEventid: charityGalaEventId,
        cateringId: null,
        name: "Resort Gala Venue Booking",
        businessId: himalayanResortBizId,
        giftId: null,
        allocatedAmount: "22000.00",
        nextDueDate: "2026-08-01",
        notes: "Full resort hire for the evening.",
      },
      {
        categoryId: galaEntBudgetCatId,
        subEventid: charityGalaEventId,
        cateringId: null,
        name: "Live Band & DJ Booking",
        businessId: beatsRhythmsBizId,
        giftId: null,
        allocatedAmount: "6000.00",
        nextDueDate: "2026-08-05",
        notes: "Jazz band + DJ Marco for after-party.",
      },
      {
        categoryId: galaFbBudgetCatId,
        subEventid: charityGalaEventId,
        cateringId: galaCateringId,
        name: "5-Course Dinner Catering",
        businessId: gourmetCateringBizId,
        giftId: null,
        allocatedAmount: "9000.00",
        nextDueDate: "2026-08-10",
        notes: "Premium gala dinner for 120 pax.",
      },
    ]).returning({ id: expense.id });

    const venueWeddingExpenseId = expenseResult[0]!.id;
    const caterWeddingExpenseId = expenseResult[1]!.id;
    const decorWeddingExpenseId = expenseResult[2]!.id;
    const resortCorpExpenseId = expenseResult[4]!.id;
    const engVenueExpenseId = expenseResult[5]!.id;
    const engRingsExpenseId = expenseResult[6]!.id;
    const engCaterExpenseId = expenseResult[7]!.id;
    const engPhotoExpenseId = expenseResult[8]!.id;
    const babyCaterExpenseId = expenseResult[9]!.id;
    const babyDecorExpenseId = expenseResult[10]!.id;
    const galaVenueExpenseId = expenseResult[12]!.id;
    const galaEntExpenseId = expenseResult[13]!.id;

    ctx.venueWeddingExpenseId = venueWeddingExpenseId;
    ctx.caterWeddingExpenseId = caterWeddingExpenseId;
    ctx.decorWeddingExpenseId = decorWeddingExpenseId;
    ctx.resortCorpExpenseId = resortCorpExpenseId;
    ctx.engVenueExpenseId = engVenueExpenseId;
    ctx.engRingsExpenseId = engRingsExpenseId;
    ctx.engCaterExpenseId = engCaterExpenseId;
    ctx.engPhotoExpenseId = engPhotoExpenseId;
    ctx.babyCaterExpenseId = babyCaterExpenseId;
    ctx.babyDecorExpenseId = babyDecorExpenseId;
    ctx.galaVenueExpenseId = galaVenueExpenseId;
    ctx.galaEntExpenseId = galaEntExpenseId;
    logger.info(`✅ Seeded ${expenseResult.length} expenses`);

}
