import db from "@/config/db/index";
import logger from "@/config/logger";
import { vendor_venue_schema } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedVendorVenues(ctx: SeedContext): Promise<void> {
    const grandPalaceBizId = ctx.businessMap.get("Grand Palace Venues")!;
    const himalayanResortBizId = ctx.businessMap.get("Himalayan Luxury Resort & Garden")!;
    const lakesideBanquetBizId = ctx.businessMap.get("Pokhara Lakeside Banquet")!;
    // 7. Seed Venue details (3 venues)
    logger.info("🏨 Seeding business venue specs...");
    const venueSpecs = await db.insert(vendor_venue_schema).values([
      {
        businessId: grandPalaceBizId,
        venueName: "Grand Ballroom",
        venueType: "Ballroom & Lawn",
        capacity: 600,
        areaSqft: "12000",
        minBookingHours: 4,
        maxBookingHours: 24,
        hasCatering: true,
        hasAvEquipment: true,
        isOutDoor: true,
        pricePerhour: 150,
        parking: "100 cars",
        roomsAvailable: 5,
        valetAvailable: true,
        alcoholAllowed: true,
        soundLimitDb: 90,
      },
      {
        businessId: himalayanResortBizId,
        venueName: "Mountain View Pavilion",
        venueType: "Resort Lawn & Garden",
        capacity: 1000,
        areaSqft: "25000",
        minBookingHours: 6,
        maxBookingHours: 48,
        hasCatering: true,
        hasAvEquipment: true,
        isOutDoor: true,
        pricePerhour: 250,
        parking: "250 cars",
        roomsAvailable: 20,
        valetAvailable: true,
        alcoholAllowed: true,
        soundLimitDb: 85,
      },
      {
        businessId: lakesideBanquetBizId,
        venueName: "Lakeside Grand Hall",
        venueType: "Banquet Hall & Open Terrace",
        capacity: 400,
        areaSqft: "10000",
        minBookingHours: 4,
        maxBookingHours: 24,
        hasCatering: true,
        hasAvEquipment: true,
        isOutDoor: true,
        pricePerhour: 180,
        parking: "80 cars",
        roomsAvailable: 12,
        valetAvailable: true,
        alcoholAllowed: true,
        soundLimitDb: 95,
      }
    ]).returning({ id: vendor_venue_schema.id });
    const grandBallroomVenueId = venueSpecs[0]!.id;
    const resortVenueId = venueSpecs[1]!.id;
    const lakesideVenueId = venueSpecs[2]!.id;

    ctx.grandBallroomVenueId = grandBallroomVenueId;
    ctx.resortVenueId = resortVenueId;
    ctx.lakesideVenueId = lakesideVenueId;
    logger.info(`✅ Venue details added (Grand Ballroom: ${grandBallroomVenueId}, Resort: ${resortVenueId}, Lakeside: ${lakesideVenueId})`);

}
