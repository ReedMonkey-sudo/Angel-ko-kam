import db from "@/config/db/index";
import logger from "@/config/logger";
import { review } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedReviews(ctx: SeedContext): Promise<void> {
    const aliceEliteBizId = ctx.businessMap.get("Alice Elite Events & Management");
    const grandPalaceBizId = ctx.businessMap.get("Grand Palace Venues")!;
    const hankId = ctx.userMap.get("hank_taylor")!;
    const gourmetCateringBizId = ctx.businessMap.get("Gourmet Catering & Menus")!;
    const jackId = ctx.userMap.get("jack_white")!;
    const himalayanResortBizId = ctx.businessMap.get("Himalayan Luxury Resort & Garden")!;
    const penelopeId = ctx.userMap.get("penelope_cruz")!;
    const creativeBloomsBizId = ctx.businessMap.get("Creative Blooms & Decor")!;
    const ivyId = ctx.userMap.get("ivy_thomas")!;
    const beatsRhythmsBizId = ctx.businessMap.get("Beats & Rhythms Entertainment")!;
    const charlieId = ctx.userMap.get("charlie_brown")!;
    const quinnId = ctx.userMap.get("quinn_harley")!;
    const radiantGlamourBizId = ctx.businessMap.get("Radiant Glamour Studio")!;
    const sophiaId = ctx.userMap.get("sophia_patel")!;
    const luminaAvBizId = ctx.businessMap.get("Lumina AV Solutions")!;
    const bobId = ctx.userMap.get("bob_johnson")!;
    const davidId = ctx.userMap.get("david_wilson")!;
    const lakesideBanquetBizId = ctx.businessMap.get("Pokhara Lakeside Banquet")!;
    const lunaId = ctx.userMap.get("luna_morgan")!;
    const snapshotPhotoBizId = ctx.businessMap.get("Snapshot Wedding Photography")!;
    const rachelId = ctx.userMap.get("rachel_green")!;
    const ktmSpicesBizId = ctx.businessMap.get("Kathmandu Spices & Buffet")!;
    const oscarId = ctx.userMap.get("oscar_wilde")!;
    // 30. Seed Reviews
    logger.info("⭐ Seeding vendor reviews...");
    await db.insert(review).values([
      { businessId: grandPalaceBizId, userId: hankId, rating: 5, description: "Absolutely majestic Ballroom! Alice's wedding was fantastic here." },
      { businessId: gourmetCateringBizId, userId: jackId, rating: 4, description: "Loved the butter chicken. Very professional waiters." },
      { businessId: himalayanResortBizId, userId: penelopeId, rating: 5, description: "Lush gardens and gorgeous mountain view. Excellent stay!" },
      { businessId: creativeBloomsBizId, userId: ivyId, rating: 5, description: "Stunning floral installations. Transformed the hall beautifully." },
      { businessId: beatsRhythmsBizId, userId: charlieId, rating: 5, description: "DJ Marco kept the dance floor alive all night! Incredible energy and song selection." },
      { businessId: beatsRhythmsBizId, userId: quinnId, rating: 4, description: "Great live band, but the DJ transition was slightly delayed." },
      { businessId: radiantGlamourBizId, userId: sophiaId, rating: 5, description: "Sara's bridal makeup was flawless! Received so many compliments. Long-lasting and picture-perfect." },
      { businessId: luminaAvBizId, userId: bobId, rating: 4, description: "Solid AV setup for our corporate summit. LED wall was crisp and sound was clear." },
      { businessId: luminaAvBizId, userId: davidId, rating: 3, description: "Good lighting but one projector had a brief flicker issue. Team resolved it quickly though." },
      { businessId: lakesideBanquetBizId, userId: lunaId, rating: 5, description: "The lakeside view during the engagement was magical. Nina and her team were exceptional!" },
      { businessId: snapshotPhotoBizId, userId: rachelId, rating: 4, description: "Beautiful candid shots. Slightly delayed delivery of final album but worth the wait." },
      { businessId: ktmSpicesBizId, userId: oscarId, rating: 5, description: "Best Thakali khana set in town! Authentic flavors and generous portions." },
      ...(aliceEliteBizId && hankId ? [{
        businessId: aliceEliteBizId,
        userId: hankId,
        rating: 5,
        description: "Alice Smith and her team made our wedding planning effortless and truly magical!",
      }] : []),
    ]);
    logger.info("✅ Reviews added successfully");

}
