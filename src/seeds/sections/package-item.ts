import db from "@/config/db/index";
import logger from "@/config/logger";
import { packageItem } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedPackageItems(ctx: SeedContext): Promise<void> {
    const grandBallroomPackId = ctx.grandBallroomPackId!;
    const resortSeminarPackId = ctx.resortSeminarPackId!;
    const cateringPackId = ctx.cateringPackId!;
    const bloomsDecorPackId = ctx.bloomsDecorPackId!;
    const lakesideEngPackId = ctx.lakesideEngPackId!;
    const djPackId = ctx.djPackId!;
    const makeupPackId = ctx.makeupPackId!;
    const avSetupPackId = ctx.avSetupPackId!;
    // 25. Seed Package Items
    logger.info("📦 Seeding package items...");
    await db.insert(packageItem).values([
      // Grand Ballroom items
      { packageId: grandBallroomPackId, title: "12 hours Hall Rental", quantity: "1", rate: "8000.00", amount: "8000.00", remark: "Air-conditioned" },
      { packageId: grandBallroomPackId, title: "Basic Stage Light & AV", quantity: "1", rate: "4000.00", amount: "4000.00", remark: "High-end sound" },
      // Resort Seminar items
      { packageId: resortSeminarPackId, title: "Daily Hall Hire with Projectors", quantity: "3", rate: "4000.00", amount: "12000.00", remark: "Projector + sound" },
      { packageId: resortSeminarPackId, title: "Hi-Tea snacks buffet", quantity: "100", rate: "60.00", amount: "6000.00", remark: "Morning and evening tea" },
      // Catering items
      { packageId: cateringPackId, title: "3-Course Buffet Setup", quantity: "150", rate: "30.00", amount: "4500.00", remark: "Plate decoration included" },
      // Decor items
      { packageId: bloomsDecorPackId, title: "Floral Stage Setup (Roses & Orchids)", quantity: "1", rate: "4500.00", amount: "4500.00", remark: "Fresh flower imports" },
      { packageId: bloomsDecorPackId, title: "Guest Table Centerpieces", quantity: "15", rate: "100.00", amount: "1500.00", remark: "Floral globes" },
      // Lakeside Engagement items
      { packageId: lakesideEngPackId, title: "Hall Rental (8 hours)", quantity: "1", rate: "8000.00", amount: "8000.00", remark: "Lakeside view hall" },
      { packageId: lakesideEngPackId, title: "Stage & Mandap Setup", quantity: "1", rate: "3000.00", amount: "3000.00", remark: "Floral mandap included" },
      { packageId: lakesideEngPackId, title: "Welcome Drinks Station", quantity: "1", rate: "3000.00", amount: "3000.00", remark: "Cocktails & mocktails" },
      // DJ items
      { packageId: djPackId, title: "DJ Console & Sound System", quantity: "1", rate: "1500.00", amount: "1500.00", remark: "Professional DJ setup" },
      { packageId: djPackId, title: "Live Acoustic Band (2 hours)", quantity: "1", rate: "2000.00", amount: "2000.00", remark: "3-piece band" },
      // Makeup items
      { packageId: makeupPackId, title: "Bridal HD Makeup Session", quantity: "1", rate: "500.00", amount: "500.00", remark: "Includes hairstyling" },
      { packageId: makeupPackId, title: "Touch-up Kit & Trial Session", quantity: "1", rate: "300.00", amount: "300.00", remark: "Pre-wedding trial" },
      // AV items
      { packageId: avSetupPackId, title: "LED Wall 16x9 ft", quantity: "1", rate: "3000.00", amount: "3000.00", remark: "Full HD display" },
      { packageId: avSetupPackId, title: "Concert Sound System", quantity: "1", rate: "2500.00", amount: "2500.00", remark: "Line array speakers" },
      { packageId: avSetupPackId, title: "Stage Intelligent Lighting", quantity: "1", rate: "1500.00", amount: "1500.00", remark: "Moving heads + wash" },
    ]);
    logger.info("✅ Package items added");

}
