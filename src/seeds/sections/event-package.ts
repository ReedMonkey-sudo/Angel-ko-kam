import db from "@/config/db/index";
import logger from "@/config/logger";
import { eventPackageTable } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedEventPackages(ctx: SeedContext): Promise<void> {
    const weddingVenueEvId = ctx.weddingVenueEvId!;
    const grandBallroomPackId = ctx.grandBallroomPackId!;
    const weddingDecorEvId = ctx.weddingDecorEvId!;
    const bloomsDecorPackId = ctx.bloomsDecorPackId!;
    const corpVenueEvId = ctx.corpVenueEvId!;
    const resortSeminarPackId = ctx.resortSeminarPackId!;
    const weddingDjEvId = ctx.weddingDjEvId!;
    const djPackId = ctx.djPackId!;
    const weddingMakeupEvId = ctx.weddingMakeupEvId!;
    const makeupPackId = ctx.makeupPackId!;
    const engVenueEvId = ctx.engVenueEvId!;
    const lakesideEngPackId = ctx.lakesideEngPackId!;
    const galaAvEvId = ctx.galaAvEvId!;
    const avSetupPackId = ctx.avSetupPackId!;
    // 27. Seed Event Packages
    logger.info("📦 Seeding event packages hired...");
    const evPackResult = await db.insert(eventPackageTable).values([
      // Wedding Venue Package Selection
      {
        title: "Royal Ballroom Package Selection",
        eventVendorId: weddingVenueEvId,
        importedPackageId: grandBallroomPackId,
        currency: "USD",
        totalAmount: "12000.00",
        negotiatedTotalamount: "11400.00",
        status: "approved",
        remark: "Approved by organizer Alice.",
      },
      // Wedding Decor Package Selection
      {
        title: "Luxe Flower Decor Theme Selection",
        eventVendorId: weddingDecorEvId,
        importedPackageId: bloomsDecorPackId,
        currency: "USD",
        totalAmount: "6000.00",
        negotiatedTotalamount: "5800.00",
        status: "approved",
        remark: "Aura styling matched.",
      },
      // Corporate Resort Selection
      {
        title: "Corporate Seminar Package Selection",
        eventVendorId: corpVenueEvId,
        importedPackageId: resortSeminarPackId,
        currency: "USD",
        totalAmount: "18000.00",
        negotiatedTotalamount: "18000.00",
        status: "approved",
        remark: "Standard rates applied.",
      },
      // Wedding DJ Package Selection
      {
        title: "Party Starter DJ Selection",
        eventVendorId: weddingDjEvId,
        importedPackageId: djPackId,
        currency: "USD",
        totalAmount: "3500.00",
        negotiatedTotalamount: "3200.00",
        status: "approved",
        remark: "Added extra hour for after-party.",
      },
      // Wedding Makeup Package
      {
        title: "Bridal Glam HD Makeup Selection",
        eventVendorId: weddingMakeupEvId,
        importedPackageId: makeupPackId,
        currency: "USD",
        totalAmount: "800.00",
        negotiatedTotalamount: "750.00",
        status: "approved",
        remark: "Includes trial session.",
      },
      // Engagement Venue Package
      {
        title: "Lakeside Engagement Bliss Selection",
        eventVendorId: engVenueEvId,
        importedPackageId: lakesideEngPackId,
        currency: "USD",
        totalAmount: "14000.00",
        negotiatedTotalamount: "13500.00",
        status: "approved",
        remark: "Includes mandap decoration.",
      },
      // Gala AV & Lighting Package
      {
        title: "Gala Full Concert AV Selection",
        eventVendorId: galaAvEvId,
        importedPackageId: avSetupPackId,
        currency: "USD",
        totalAmount: "7000.00",
        negotiatedTotalamount: "6500.00",
        status: "approved",
        remark: "LED wall for live auction display.",
      },
    ]).returning({ id: eventPackageTable.id });

    const weddingVenueEvPackageId = evPackResult[0]!.id;
    const weddingDecorEvPackageId = evPackResult[1]!.id;
    const weddingDjEvPackageId = evPackResult[3]!.id;
    const weddingMakeupEvPackageId = evPackResult[4]!.id;
    const engVenueEvPackageId = evPackResult[5]!.id;
    const galaAvEvPackageId = evPackResult[6]!.id;

    ctx.weddingVenueEvPackageId = weddingVenueEvPackageId;
    ctx.weddingDecorEvPackageId = weddingDecorEvPackageId;
    ctx.weddingDjEvPackageId = weddingDjEvPackageId;
    ctx.weddingMakeupEvPackageId = weddingMakeupEvPackageId;
    ctx.engVenueEvPackageId = engVenueEvPackageId;
    ctx.galaAvEvPackageId = galaAvEvPackageId;
    logger.info("✅ Event packages added");

}
