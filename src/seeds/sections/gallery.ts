import db from "@/config/db/index";
import logger from "@/config/logger";
import { gallery } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedGallery(ctx: SeedContext): Promise<void> {
    const weddingEventId = ctx.weddingEventId!;
    const aliceId = ctx.userMap.get("alice_smith")!;
    const aliceEliteBizId = ctx.businessMap.get("Alice Elite Events & Management");
    const corpEventId = ctx.corpEventId!;
    const bobId = ctx.userMap.get("bob_johnson")!;
    const engagementEventId = ctx.engagementEventId!;
    const sophiaId = ctx.userMap.get("sophia_patel")!;
    const charityGalaEventId = ctx.charityGalaEventId!;
    const priyaId = ctx.userMap.get("priya_sharma")!;
    const newYearEventId = ctx.newYearEventId!;
    const michaelId = ctx.userMap.get("michael_chen")!;
    const grandPalaceBizId = ctx.businessMap.get("Grand Palace Venues")!;
    const evaId = ctx.userMap.get("eva_venue_owner")!;
    const himalayanResortBizId = ctx.businessMap.get("Himalayan Luxury Resort & Garden")!;
    const georgeId = ctx.userMap.get("george_resort_owner")!;
    const gourmetCateringBizId = ctx.businessMap.get("Gourmet Catering & Menus")!;
    const frankId = ctx.userMap.get("frank_caterer")!;
    const creativeBloomsBizId = ctx.businessMap.get("Creative Blooms & Decor")!;
    const lilyId = ctx.userMap.get("lily_florist")!;
    const snapshotPhotoBizId = ctx.businessMap.get("Snapshot Wedding Photography")!;
    const graceId = ctx.userMap.get("grace_photographer")!;
    // 10.5. Seed Gallery
    logger.info("🖼️ Seeding gallery images...");
    await db.insert(gallery).values([
      { eventId: weddingEventId, uploadedBy: aliceId, mediaUrl: "https://images.unsplash.com/photo-1519741497674-611481863552", mediaType: "image", publicId: "wedding_venue_1" },
      { eventId: weddingEventId, uploadedBy: aliceId, mediaUrl: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6", mediaType: "image", publicId: "wedding_decor_1" },
      { eventId: weddingEventId, uploadedBy: aliceId, mediaUrl: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622", mediaType: "image", publicId: "wedding_guests_1" },
      { eventId: corpEventId, uploadedBy: bobId, mediaUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87", mediaType: "image", publicId: "corp_summit_1" },
      { eventId: corpEventId, uploadedBy: bobId, mediaUrl: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678", mediaType: "image", publicId: "corp_presentation_1" },
      { eventId: engagementEventId, uploadedBy: sophiaId, mediaUrl: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8", mediaType: "image", publicId: "engagement_ring_1" },
      { eventId: charityGalaEventId, uploadedBy: priyaId, mediaUrl: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce", mediaType: "image", publicId: "gala_night_1" },
      { eventId: newYearEventId, uploadedBy: michaelId, mediaUrl: "https://images.unsplash.com/photo-1481669624812-c47721341026", mediaType: "image", publicId: "nye_fireworks_1" },
      // Vendor gallery images
      { vendorId: grandPalaceBizId, uploadedBy: evaId, mediaUrl: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3", mediaType: "image", publicId: "grand_palace_ballroom" },
      { vendorId: grandPalaceBizId, uploadedBy: evaId, mediaUrl: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3", mediaType: "image", publicId: "grand_palace_lawn" },
      { vendorId: himalayanResortBizId, uploadedBy: georgeId, mediaUrl: "https://images.unsplash.com/photo-1540541338287-41700207dee6", mediaType: "image", publicId: "himalayan_resort_view" },
      { vendorId: gourmetCateringBizId, uploadedBy: frankId, mediaUrl: "https://images.unsplash.com/photo-1555244162-803834f70033", mediaType: "image", publicId: "gourmet_catering_setup" },
      { vendorId: creativeBloomsBizId, uploadedBy: lilyId, mediaUrl: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd", mediaType: "image", publicId: "creative_blooms_decor" },
      { vendorId: snapshotPhotoBizId, uploadedBy: graceId, mediaUrl: "https://images.unsplash.com/photo-1554048612-b6a482bc67e5", mediaType: "image", publicId: "snapshot_portfolio" },
      ...(aliceEliteBizId ? [
        { vendorId: aliceEliteBizId, uploadedBy: aliceId, mediaUrl: "https://images.unsplash.com/photo-1519741497674-611481863552", mediaType: "image", publicId: "alice_elite_events_1" },
      ] : []),
    ]);
    logger.info("✅ Gallery images seeded");

}
