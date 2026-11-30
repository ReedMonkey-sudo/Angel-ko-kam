import db from "@/config/db/index";
import logger from "@/config/logger";
import { vendorPackage } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedVendorPackages(ctx: SeedContext): Promise<void> {
    const grandPalaceBizId = ctx.businessMap.get("Grand Palace Venues")!;
    const himalayanResortBizId = ctx.businessMap.get("Himalayan Luxury Resort & Garden")!;
    const gourmetCateringBizId = ctx.businessMap.get("Gourmet Catering & Menus")!;
    const creativeBloomsBizId = ctx.businessMap.get("Creative Blooms & Decor")!;
    const lakesideBanquetBizId = ctx.businessMap.get("Pokhara Lakeside Banquet")!;
    const beatsRhythmsBizId = ctx.businessMap.get("Beats & Rhythms Entertainment")!;
    const radiantGlamourBizId = ctx.businessMap.get("Radiant Glamour Studio")!;
    const luminaAvBizId = ctx.businessMap.get("Lumina AV Solutions")!;
    const aliceEliteBizId = ctx.businessMap.get("Alice Elite Events & Management");
    // 24. Seed Vendor Packages (8 packages)
    logger.info("📦 Seeding vendor packages...");
    const packageResult = await db.insert(vendorPackage).values([
      { vendorId: grandPalaceBizId, title: "Royal Ballroom Package", totalAmount: "12000.00", currency: "NPR" },
      { vendorId: himalayanResortBizId, title: "Weekend Seminar Special", totalAmount: "18000.00", currency: "INR" },
      { vendorId: gourmetCateringBizId, title: "Grand Gold Dinner Buffet", totalAmount: "4500.00", currency: "USD" },
      { vendorId: creativeBloomsBizId, title: "Luxe Rose & Orchid Decor Theme", totalAmount: "6000.00", currency: "GBP" },
      { vendorId: lakesideBanquetBizId, title: "Lakeside Engagement Bliss Package", totalAmount: "14000.00", currency: "EUR" },
      { vendorId: beatsRhythmsBizId, title: "Party Starter DJ + Live Band", totalAmount: "3500.00", currency: "EUR" },
      { vendorId: radiantGlamourBizId, title: "Bridal Glam HD Makeup Package", totalAmount: "800.00", currency: "USD" },
      { vendorId: luminaAvBizId, title: "Full Concert AV & Lighting Setup", totalAmount: "7000.00", currency: "AUD" },
      ...(aliceEliteBizId ? [
        { vendorId: aliceEliteBizId, title: "Grand Wedding Planning & Styling Package", totalAmount: "5000.00", currency: "USD" },
      ] : []),
    ]).returning({ id: vendorPackage.id });

    const grandBallroomPackId = packageResult[0]!.id;
    const resortSeminarPackId = packageResult[1]!.id;
    const cateringPackId = packageResult[2]!.id;
    const bloomsDecorPackId = packageResult[3]!.id;
    const lakesideEngPackId = packageResult[4]!.id;
    const djPackId = packageResult[5]!.id;
    const makeupPackId = packageResult[6]!.id;
    const avSetupPackId = packageResult[7]!.id;

    ctx.grandBallroomPackId = grandBallroomPackId;
    ctx.resortSeminarPackId = resortSeminarPackId;
    ctx.cateringPackId = cateringPackId;
    ctx.bloomsDecorPackId = bloomsDecorPackId;
    ctx.lakesideEngPackId = lakesideEngPackId;
    ctx.djPackId = djPackId;
    ctx.makeupPackId = makeupPackId;
    ctx.avSetupPackId = avSetupPackId;
    logger.info("✅ Vendor packages added");

}
