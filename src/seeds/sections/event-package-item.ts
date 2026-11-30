import db from "@/config/db/index";
import logger from "@/config/logger";
import { eventPackageItem } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedEventPackageItems(ctx: SeedContext): Promise<void> {
    const weddingVenueEvPackageId = ctx.weddingVenueEvPackageId!;
    const weddingDecorEvPackageId = ctx.weddingDecorEvPackageId!;
    const weddingDjEvPackageId = ctx.weddingDjEvPackageId!;
    const weddingMakeupEvPackageId = ctx.weddingMakeupEvPackageId!;
    const engVenueEvPackageId = ctx.engVenueEvPackageId!;
    const galaAvEvPackageId = ctx.galaAvEvPackageId!;
    // 28. Seed Event Package Items
    logger.info("📦 Seeding event package items...");
    await db.insert(eventPackageItem).values([
      // Wedding Venue Items
      { eventPackageId: weddingVenueEvPackageId, title: "12 hours Hall Rental", quantity: "1", rate: "8000.00", amount: "8000.00", negotiatedAmount: "7600.00", remark: "Discounted" },
      { eventPackageId: weddingVenueEvPackageId, title: "Basic Stage Light & AV", quantity: "1", rate: "4000.00", amount: "4000.00", negotiatedAmount: "3800.00", remark: "Discounted" },
      // Wedding Decor Items
      { eventPackageId: weddingDecorEvPackageId, title: "Floral Stage Setup (Roses & Orchids)", quantity: "1", rate: "4500.00", amount: "4500.00", negotiatedAmount: "4350.00", remark: "Fresh flower imports" },
      { eventPackageId: weddingDecorEvPackageId, title: "Guest Table Centerpieces", quantity: "15", rate: "100.00", amount: "1500.00", negotiatedAmount: "1450.00", remark: "Floral globes" },
      // Wedding DJ Items
      { eventPackageId: weddingDjEvPackageId, title: "DJ Console & Sound System", quantity: "1", rate: "1500.00", amount: "1500.00", negotiatedAmount: "1400.00", remark: "Extra hour added" },
      { eventPackageId: weddingDjEvPackageId, title: "Live Acoustic Band (2 hours)", quantity: "1", rate: "2000.00", amount: "2000.00", negotiatedAmount: "1800.00", remark: "3-piece band" },
      // Wedding Makeup Items
      { eventPackageId: weddingMakeupEvPackageId, title: "Bridal HD Makeup Session", quantity: "1", rate: "500.00", amount: "500.00", negotiatedAmount: "450.00", remark: "Includes hairstyling" },
      { eventPackageId: weddingMakeupEvPackageId, title: "Touch-up Kit & Trial Session", quantity: "1", rate: "300.00", amount: "300.00", negotiatedAmount: "300.00", remark: "Pre-wedding trial" },
      // Engagement Venue Items
      { eventPackageId: engVenueEvPackageId, title: "Hall Rental (8 hours)", quantity: "1", rate: "8000.00", amount: "8000.00", negotiatedAmount: "7500.00", remark: "Lakeside view hall" },
      { eventPackageId: engVenueEvPackageId, title: "Stage & Mandap Setup", quantity: "1", rate: "3000.00", amount: "3000.00", negotiatedAmount: "3000.00", remark: "Floral mandap included" },
      { eventPackageId: engVenueEvPackageId, title: "Welcome Drinks Station", quantity: "1", rate: "3000.00", amount: "3000.00", negotiatedAmount: "3000.00", remark: "Cocktails & mocktails" },
      // Gala AV Items
      { eventPackageId: galaAvEvPackageId, title: "LED Wall 16x9 ft", quantity: "1", rate: "3000.00", amount: "3000.00", negotiatedAmount: "2800.00", remark: "Full HD display" },
      { eventPackageId: galaAvEvPackageId, title: "Concert Sound System", quantity: "1", rate: "2500.00", amount: "2500.00", negotiatedAmount: "2200.00", remark: "Line array speakers" },
      { eventPackageId: galaAvEvPackageId, title: "Stage Intelligent Lighting", quantity: "1", rate: "1500.00", amount: "1500.00", negotiatedAmount: "1500.00", remark: "Moving heads + wash" },
    ]);
    logger.info("✅ Event package items added successfully");

}
