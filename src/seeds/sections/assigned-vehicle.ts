import db from "@/config/db/index";
import logger from "@/config/logger";
import { assignedVehicle } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedAssignedVehicles(ctx: SeedContext): Promise<void> {
    const shuttleVehicleId = ctx.shuttleVehicleId!;
    const hankWeddingInvId = ctx.hankWeddingInvId!;
    const now = ctx.now!;
    const coasterVehicleId = ctx.coasterVehicleId!;
    const oliverCorpInvId = ctx.oliverCorpInvId!;
    const corporateDate = ctx.corporateDate!;
    const engagementVanId = ctx.engagementVanId!;
    const lunaEngagementInvId = ctx.lunaEngagementInvId!;
    const engagementDate = ctx.engagementDate!;
    const galaSedanId = ctx.galaSedanId!;
    const oliverGalaInvId = ctx.oliverGalaInvId!;
    const charityGalaDate = ctx.charityGalaDate!;
    const partyBusId = ctx.partyBusId!;
    const leoNewYearInvId = ctx.leoNewYearInvId!;
    const newYearDate = ctx.newYearDate!;
    // 15. Seed Assigned Vehicles
    logger.info("🚍 Assigning vehicles to invitations...");
    await db.insert(assignedVehicle).values([
      {
        vehicleId: shuttleVehicleId,
        invitationId: hankWeddingInvId,
        type: "arrival",
        fromTime: now,
        toTime: new Date(now.getTime() + 7200000),
        fromLocation: "Kathmandu Airport",
        toLocation: "Grand Ballroom Hotel",
        updatedAt: new Date(),
      },
      {
        vehicleId: coasterVehicleId,
        invitationId: oliverCorpInvId,
        type: "arrival",
        fromTime: corporateDate,
        toTime: new Date(corporateDate.getTime() + 10800000),
        fromLocation: "Kathmandu Airport",
        toLocation: "Himalayan Resort Budhanilkantha",
        updatedAt: new Date(),
      },
      {
        vehicleId: engagementVanId,
        invitationId: lunaEngagementInvId,
        type: "arrival",
        fromTime: engagementDate,
        toTime: new Date(engagementDate.getTime() + 7200000),
        fromLocation: "Pokhara Airport",
        toLocation: "Lakeside Grand Hall",
        updatedAt: new Date(),
      },
      {
        vehicleId: galaSedanId,
        invitationId: oliverGalaInvId,
        type: "arrival",
        fromTime: charityGalaDate,
        toTime: new Date(charityGalaDate.getTime() + 7200000),
        fromLocation: "Kathmandu Airport",
        toLocation: "Himalayan Resort Budhanilkantha",
        updatedAt: new Date(),
      },
      {
        vehicleId: partyBusId,
        invitationId: leoNewYearInvId,
        type: "arrival",
        fromTime: newYearDate,
        toTime: new Date(newYearDate.getTime() + 7200000),
        fromLocation: "Pokhara Bus Park",
        toLocation: "Lakeside Grand Hall",
        updatedAt: new Date(),
      },
    ]);
    logger.info("✅ Vehicle assignments completed");

}
