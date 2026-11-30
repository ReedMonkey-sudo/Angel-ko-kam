import db from "@/config/db/index";
import logger from "@/config/logger";
import { room, eventRoom } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedRooms(ctx: SeedContext): Promise<void> {
    const grandBallroomVenueId = ctx.grandBallroomVenueId!;
    const resortVenueId = ctx.resortVenueId!;
    const lakesideVenueId = ctx.lakesideVenueId!;
    const weddingVenueEvId = ctx.weddingVenueEvId!;
    const corpVenueEvId = ctx.corpVenueEvId!;
    const anniversaryVenueEvId = ctx.anniversaryVenueEvId!;
    const engVenueEvId = ctx.engVenueEvId!;
    const galaVenueEvId = ctx.galaVenueEvId!;
    const nyeVenueEvId = ctx.nyeVenueEvId!;
    const now = ctx.now!;
    const futureDate = ctx.futureDate!;
    const corporateDate = ctx.corporateDate!;
    const engagementDate = ctx.engagementDate!;
    const charityGalaDate = ctx.charityGalaDate!;
    const newYearDate = ctx.newYearDate!;
    // 13. Seed Rooms
    logger.info("🔑 Seeding rooms for guest accommodation...");
    const roomResult = await db.insert(room).values([
      { name: "Deluxe Suite 101", roomNumber: "101", roomType: "deluxe", venueId: grandBallroomVenueId, imageUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2" },
      { name: "Executive Suite 102", roomNumber: "102", roomType: "suite", venueId: grandBallroomVenueId, imageUrl: "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8" },
      { name: "Standard Room 103", roomNumber: "103", roomType: "family", venueId: grandBallroomVenueId, imageUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2" },
      { name: "Resort Villa 1", roomNumber: "V01", roomType: "deluxe", venueId: resortVenueId, imageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b" },
      { name: "Resort Villa 2", roomNumber: "V02", roomType: "deluxe", venueId: resortVenueId, imageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b" },
      { name: "Deluxe Room 201", roomNumber: "201", roomType: "deluxe", venueId: grandBallroomVenueId, imageUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2" },
      { name: "Lakeside Suite A1", roomNumber: "A1", roomType: "suite", venueId: lakesideVenueId, imageUrl: "https://images.unsplash.com/photo-1590490359683-658d3d23f972" },
      { name: "Lakeside Suite A2", roomNumber: "A2", roomType: "suite", venueId: lakesideVenueId, imageUrl: "https://images.unsplash.com/photo-1590490359683-658d3d23f972" },
      { name: "Lakeside Standard B1", roomNumber: "B1", roomType: "twin", venueId: lakesideVenueId },
      { name: "Resort Premium Suite P1", roomNumber: "P1", roomType: "suite", venueId: resortVenueId, imageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b" },
      { name: "Resort Premium Suite P2", roomNumber: "P2", roomType: "suite", venueId: resortVenueId, imageUrl: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b" },
      { name: "Lakeside Honeymoon Suite H1", roomNumber: "H1", roomType: "king", venueId: lakesideVenueId, imageUrl: "https://images.unsplash.com/photo-1590490359683-658d3d23f972" },
    ]).returning({ id: room.id });

    // 13.5. Seed Event Rooms (links rooms to event-vendor bookings with cost & booking window)
    logger.info("🏨 Seeding event-room assignments...");
    const eventRoomResult = await db.insert(eventRoom).values([
      { roomId: roomResult[0]!.id, eventVendorId: weddingVenueEvId, cost: 50, bookingStartAt: now, bookingEndAt: futureDate },
      { roomId: roomResult[1]!.id, eventVendorId: weddingVenueEvId, cost: 60, bookingStartAt: now, bookingEndAt: futureDate },
      { roomId: roomResult[2]!.id, eventVendorId: weddingVenueEvId, cost: 35, bookingStartAt: now, bookingEndAt: futureDate },
      { roomId: roomResult[3]!.id, eventVendorId: corpVenueEvId, cost: 100, bookingStartAt: corporateDate, bookingEndAt: new Date(corporateDate.getTime() + 86400000 * 3) },
      { roomId: roomResult[4]!.id, eventVendorId: corpVenueEvId, cost: 100, bookingStartAt: corporateDate, bookingEndAt: new Date(corporateDate.getTime() + 86400000 * 3) },
      { roomId: roomResult[5]!.id, eventVendorId: anniversaryVenueEvId, cost: 50 },
      { roomId: roomResult[6]!.id, eventVendorId: engVenueEvId, cost: 75, bookingStartAt: engagementDate, bookingEndAt: new Date(engagementDate.getTime() + 86400000) },
      { roomId: roomResult[7]!.id, eventVendorId: engVenueEvId, cost: 75, bookingStartAt: engagementDate, bookingEndAt: new Date(engagementDate.getTime() + 86400000) },
      { roomId: roomResult[8]!.id, eventVendorId: engVenueEvId, cost: 45, bookingStartAt: engagementDate, bookingEndAt: new Date(engagementDate.getTime() + 86400000) },
      { roomId: roomResult[9]!.id, eventVendorId: galaVenueEvId, cost: 150, bookingStartAt: charityGalaDate, bookingEndAt: new Date(charityGalaDate.getTime() + 86400000) },
      { roomId: roomResult[10]!.id, eventVendorId: galaVenueEvId, cost: 150, bookingStartAt: charityGalaDate, bookingEndAt: new Date(charityGalaDate.getTime() + 86400000) },
      { roomId: roomResult[11]!.id, eventVendorId: nyeVenueEvId, cost: 200, bookingStartAt: newYearDate, bookingEndAt: new Date(newYearDate.getTime() + 86400000) },
    ]).returning({ id: eventRoom.id });

    // Store event_room IDs in ctx (consumed by invitation.ts as eventRoomId)
    const suite101Id = eventRoomResult[0]!.id;
    const suite102Id = eventRoomResult[1]!.id;
    const room103Id = eventRoomResult[2]!.id;
    const villa1Id = eventRoomResult[3]!.id;
    const villa2Id = eventRoomResult[4]!.id;
    const lakesideA1Id = eventRoomResult[6]!.id;
    const lakesideA2Id = eventRoomResult[7]!.id;
    const lakesideB1Id = eventRoomResult[8]!.id;
    const resortP1Id = eventRoomResult[9]!.id;
    const resortP2Id = eventRoomResult[10]!.id;

    ctx.suite101Id = suite101Id;
    ctx.suite102Id = suite102Id;
    ctx.room103Id = room103Id;
    ctx.villa1Id = villa1Id;
    ctx.villa2Id = villa2Id;
    ctx.lakesideA1Id = lakesideA1Id;
    ctx.lakesideA2Id = lakesideA2Id;
    ctx.lakesideB1Id = lakesideB1Id;
    ctx.resortP1Id = resortP1Id;
    ctx.resortP2Id = resortP2Id;
    logger.info("✅ Accommodation rooms and event-room assignments seeded successfully");

}
