import db from "@/config/db/index";
import logger from "@/config/logger";
import { eventVendorContactTable } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedEventVendors(ctx: SeedContext): Promise<void> {
    const weddingEventId = ctx.weddingEventId!;
    const grandPalaceBizId = ctx.businessMap.get("Grand Palace Venues")!;
    const aliceId = ctx.userMap.get("alice_smith")!;
    const gourmetCateringBizId = ctx.businessMap.get("Gourmet Catering & Menus")!;
    const creativeBloomsBizId = ctx.businessMap.get("Creative Blooms & Decor")!;
    const snapshotPhotoBizId = ctx.businessMap.get("Snapshot Wedding Photography")!;
    const beatsRhythmsBizId = ctx.businessMap.get("Beats & Rhythms Entertainment")!;
    const radiantGlamourBizId = ctx.businessMap.get("Radiant Glamour Studio")!;
    const luminaAvBizId = ctx.businessMap.get("Lumina AV Solutions")!;
    const corpEventId = ctx.corpEventId!;
    const himalayanResortBizId = ctx.businessMap.get("Himalayan Luxury Resort & Garden")!;
    const bobId = ctx.userMap.get("bob_johnson")!;
    const engagementEventId = ctx.engagementEventId!;
    const lakesideBanquetBizId = ctx.businessMap.get("Pokhara Lakeside Banquet")!;
    const sophiaId = ctx.userMap.get("sophia_patel")!;
    const charityGalaEventId = ctx.charityGalaEventId!;
    const priyaId = ctx.userMap.get("priya_sharma")!;
    const newYearEventId = ctx.newYearEventId!;
    const michaelId = ctx.userMap.get("michael_chen")!;
    const anniversaryEventId = ctx.anniversaryEventId!;
    const emilyId = ctx.userMap.get("emily_davis")!;
    // 26. Seed Event Vendors (12 event-vendor mappings)
    logger.info("🤝 Seeding event vendors...");
    const weddingStart = ctx.now;
    const weddingEnd = ctx.futureDate;
    const corpStart = ctx.corporateDate;
    const corpEnd = new Date(ctx.corporateDate!.getTime() + 86400000 * 3);
    const engStart = ctx.engagementDate;
    const engEnd = new Date(ctx.engagementDate!.getTime() + 86400000);
    const galaStart = ctx.charityGalaDate;
    const galaEnd = new Date(ctx.charityGalaDate!.getTime() + 86400000);
    const nyeStart = ctx.newYearDate;
    const nyeEnd = new Date(ctx.newYearDate!.getTime() + 86400000);
    const eventVendorResult = await db.insert(eventVendorContactTable).values([
      // Wedding Event Vendors
      { eventId: weddingEventId, vendorBusinessid: grandPalaceBizId, acquiredBy: aliceId, estimatedGuest: 150, status: "accepted", startDateTime: weddingStart, endDateTime: weddingEnd, roomCount: 5, roomType: "suite", notes: "Negotiated discount of 5%" },
      { eventId: weddingEventId, vendorBusinessid: gourmetCateringBizId, acquiredBy: aliceId, estimatedGuest: 150, status: "accepted", startDateTime: weddingStart, endDateTime: weddingEnd, notes: "Food tasting completed" },
      { eventId: weddingEventId, vendorBusinessid: creativeBloomsBizId, acquiredBy: aliceId, estimatedGuest: 150, status: "pending", startDateTime: weddingStart, endDateTime: weddingEnd, notes: "Theme selection: Royal White" },
      { eventId: weddingEventId, vendorBusinessid: snapshotPhotoBizId, acquiredBy: aliceId, estimatedGuest: 150, status: "accepted", startDateTime: weddingStart, endDateTime: weddingEnd, notes: "Full day candid coverage" },
      { eventId: weddingEventId, vendorBusinessid: beatsRhythmsBizId, acquiredBy: aliceId, estimatedGuest: 150, status: "accepted", startDateTime: weddingStart, endDateTime: weddingEnd, notes: "DJ for reception + live band for ceremony" },
      { eventId: weddingEventId, vendorBusinessid: radiantGlamourBizId, acquiredBy: aliceId, estimatedGuest: 150, status: "accepted", startDateTime: weddingStart, endDateTime: weddingEnd, notes: "Bridal + 5 family members makeup" },
      { eventId: weddingEventId, vendorBusinessid: luminaAvBizId, acquiredBy: aliceId, estimatedGuest: 150, status: "negotiating", startDateTime: weddingStart, endDateTime: weddingEnd, notes: "Pending AV setup confirmation" },
      // Corporate Event Vendors
      { eventId: corpEventId, vendorBusinessid: himalayanResortBizId, acquiredBy: bobId, estimatedGuest: 100, status: "accepted", startDateTime: corpStart, endDateTime: corpEnd, roomCount: 20, roomType: "deluxe", notes: "Includes audio equipment setup" },
      { eventId: corpEventId, vendorBusinessid: luminaAvBizId, acquiredBy: bobId, estimatedGuest: 100, status: "draft", startDateTime: corpStart, endDateTime: corpEnd, notes: "Projector, sound, and LED wall" },
      // Engagement Event Vendors
      { eventId: engagementEventId, vendorBusinessid: lakesideBanquetBizId, acquiredBy: sophiaId, estimatedGuest: 100, status: "accepted", startDateTime: engStart, endDateTime: engEnd, roomCount: 10, roomType: "queen", notes: "Full venue with mandap setup" },
      { eventId: engagementEventId, vendorBusinessid: gourmetCateringBizId, acquiredBy: sophiaId, estimatedGuest: 100, status: "pending", startDateTime: engStart, endDateTime: engEnd, notes: "Cocktail dinner menu finalized" },
      { eventId: engagementEventId, vendorBusinessid: snapshotPhotoBizId, acquiredBy: sophiaId, estimatedGuest: 100, status: "accepted", startDateTime: engStart, endDateTime: engEnd, notes: "Ring ceremony photography" },
      // Charity Gala Vendors
      { eventId: charityGalaEventId, vendorBusinessid: himalayanResortBizId, acquiredBy: priyaId, estimatedGuest: 120, status: "accepted", startDateTime: galaStart, endDateTime: galaEnd, roomCount: 12, roomType: "deluxe", notes: "Resort + garden for gala" },
      { eventId: charityGalaEventId, vendorBusinessid: beatsRhythmsBizId, acquiredBy: priyaId, estimatedGuest: 120, status: "rejected", startDateTime: galaStart, endDateTime: galaEnd, notes: "Jazz band + DJ after-party" },
      { eventId: charityGalaEventId, vendorBusinessid: luminaAvBizId, acquiredBy: priyaId, estimatedGuest: 120, status: "negotiating", startDateTime: galaStart, endDateTime: galaEnd, notes: "Stage lighting + LED wall for auction" },
      // New Year Vendors
      { eventId: newYearEventId, vendorBusinessid: lakesideBanquetBizId, acquiredBy: michaelId, estimatedGuest: 200, status: "accepted", startDateTime: nyeStart, endDateTime: nyeEnd, roomCount: 15, roomType: "suite", notes: "Full venue hire for NYE bash" },
      { eventId: newYearEventId, vendorBusinessid: beatsRhythmsBizId, acquiredBy: michaelId, estimatedGuest: 200, status: "accepted", startDateTime: nyeStart, endDateTime: nyeEnd, notes: "DJ Marco for countdown set" },
      { eventId: newYearEventId, vendorBusinessid: luminaAvBizId, acquiredBy: michaelId, estimatedGuest: 200, status: "negotiating", startDateTime: nyeStart, endDateTime: nyeEnd, notes: "Fireworks-friendly lighting setup" },
      // Anniversary Event Vendor
      { eventId: anniversaryEventId, vendorBusinessid: grandPalaceBizId, acquiredBy: emilyId, estimatedGuest: 100, status: "accepted", roomCount: 5, roomType: "deluxe", notes: "Silver jubilee anniversary at Grand Ballroom" },
    ]).returning({ id: eventVendorContactTable.id });

    const weddingVenueEvId = eventVendorResult[0]!.id;
    const weddingCaterEvId = eventVendorResult[1]!.id;
    const weddingDecorEvId = eventVendorResult[2]!.id;
    const weddingPhotoEvId = eventVendorResult[3]!.id;
    const weddingDjEvId = eventVendorResult[4]!.id;
    const weddingMakeupEvId = eventVendorResult[5]!.id;
    const weddingAvEvId = eventVendorResult[6]!.id;
    const corpVenueEvId = eventVendorResult[7]!.id;
    const corpAvEvId = eventVendorResult[8]!.id;
    const engVenueEvId = eventVendorResult[9]!.id;
    const engCaterEvId = eventVendorResult[10]!.id;
    const engPhotoEvId = eventVendorResult[11]!.id;
    const galaVenueEvId = eventVendorResult[12]!.id;
    const galaDjEvId = eventVendorResult[13]!.id;
    const galaAvEvId = eventVendorResult[14]!.id;
    const nyeVenueEvId = eventVendorResult[15]!.id;
    const nyeDjEvId = eventVendorResult[16]!.id;
    const anniversaryVenueEvId = eventVendorResult[18]!.id;

    ctx.weddingVenueEvId = weddingVenueEvId;
    ctx.weddingCaterEvId = weddingCaterEvId;
    ctx.weddingDecorEvId = weddingDecorEvId;
    ctx.weddingDjEvId = weddingDjEvId;
    ctx.weddingMakeupEvId = weddingMakeupEvId;
    ctx.weddingAvEvId = weddingAvEvId;
    ctx.corpVenueEvId = corpVenueEvId;
    ctx.engVenueEvId = engVenueEvId;
    ctx.galaAvEvId = galaAvEvId;
    ctx.galaVenueEvId = galaVenueEvId;
    ctx.nyeVenueEvId = nyeVenueEvId;
    ctx.anniversaryVenueEvId = anniversaryVenueEvId;
    logger.info("✅ Event vendors seeded");

}
