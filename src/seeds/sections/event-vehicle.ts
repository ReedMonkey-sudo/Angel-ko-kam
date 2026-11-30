import db from "@/config/db/index";
import logger from "@/config/logger";
import { vehicleSchema } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedEventVehicles(ctx: SeedContext): Promise<void> {
    const weddingEventId = ctx.weddingEventId!;
    const now = ctx.now!;
    const futureDate = ctx.futureDate!;
    const corpEventId = ctx.corpEventId!;
    const corporateDate = ctx.corporateDate!;
    const engagementEventId = ctx.engagementEventId!;
    const engagementDate = ctx.engagementDate!;
    const charityGalaEventId = ctx.charityGalaEventId!;
    const charityGalaDate = ctx.charityGalaDate!;
    const newYearEventId = ctx.newYearEventId!;
    const newYearDate = ctx.newYearDate!;
    // 11. Seed Event Vehicles
    logger.info("🚗 Seeding event vehicles...");
    const vehicleResult = await db.insert(vehicleSchema).values([
      {
        vehicleName: "Wedding Guest Shuttle",
        eventId: weddingEventId,
        wheelCount: 6,
        driverName: "Ram Bahadur",
        driverNumber: "+9779811111111",
        capacity: 25,
        availablityStartTime: now,
        availablityEndTime: futureDate,
      },
      {
        vehicleName: "Bridal VIP Car",
        eventId: weddingEventId,
        wheelCount: 4,
        driverName: "Shyam Hari",
        driverNumber: "+9779811111112",
        capacity: 4,
        availablityStartTime: now,
        availablityEndTime: futureDate,
      },
      {
        vehicleName: "Tech Summit Coaster",
        eventId: corpEventId,
        wheelCount: 6,
        driverName: "Hari Prasad",
        driverNumber: "+9779811111113",
        capacity: 30,
        availablityStartTime: corporateDate,
        availablityEndTime: new Date(corporateDate.getTime() + 86400000 * 3),
      },
      {
        vehicleName: "Engagement Family Van",
        eventId: engagementEventId,
        wheelCount: 4,
        driverName: "Kumar Sherpa",
        driverNumber: "+9779811111114",
        capacity: 12,
        availablityStartTime: engagementDate,
        availablityEndTime: new Date(engagementDate.getTime() + 86400000),
      },
      {
        vehicleName: "Charity Gala Luxury Sedan",
        eventId: charityGalaEventId,
        wheelCount: 4,
        driverName: "Bikash Thapa",
        driverNumber: "+9779811111115",
        capacity: 4,
        availablityStartTime: charityGalaDate,
        availablityEndTime: new Date(charityGalaDate.getTime() + 86400000),
      },
      {
        vehicleName: "New Year Party Bus",
        eventId: newYearEventId,
        wheelCount: 6,
        driverName: "Sanjay Rai",
        driverNumber: "+9779811111116",
        capacity: 40,
        availablityStartTime: newYearDate,
        availablityEndTime: new Date(newYearDate.getTime() + 21600000),
      },
    ]).returning({ id: vehicleSchema.id });
    const shuttleVehicleId = vehicleResult[0]!.id;
    const bridalVehicleId = vehicleResult[1]!.id;
    const coasterVehicleId = vehicleResult[2]!.id;
    const engagementVanId = vehicleResult[3]!.id;
    const galaSedanId = vehicleResult[4]!.id;
    const partyBusId = vehicleResult[5]!.id;

    ctx.shuttleVehicleId = shuttleVehicleId;
    ctx.coasterVehicleId = coasterVehicleId;
    ctx.engagementVanId = engagementVanId;
    ctx.galaSedanId = galaSedanId;
    ctx.partyBusId = partyBusId;
    logger.info("✅ Event vehicles seeded successfully");

}
