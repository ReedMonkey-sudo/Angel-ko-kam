import db from "@/config/db/index";
import logger from "@/config/logger";
import { favourites } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedFavourites(ctx: SeedContext): Promise<void> {
    const aliceId = ctx.userMap.get("alice_smith")!;
    const aliceEliteBizId = ctx.businessMap.get("Alice Elite Events & Management");
    const grandPalaceBizId = ctx.businessMap.get("Grand Palace Venues")!;
    const gourmetCateringBizId = ctx.businessMap.get("Gourmet Catering & Menus")!;
    const creativeBloomsBizId = ctx.businessMap.get("Creative Blooms & Decor")!;
    const radiantGlamourBizId = ctx.businessMap.get("Radiant Glamour Studio")!;
    const bobId = ctx.userMap.get("bob_johnson")!;
    const himalayanResortBizId = ctx.businessMap.get("Himalayan Luxury Resort & Garden")!;
    const luminaAvBizId = ctx.businessMap.get("Lumina AV Solutions")!;
    const charlieId = ctx.userMap.get("charlie_brown")!;
    const ktmSpicesBizId = ctx.businessMap.get("Kathmandu Spices & Buffet")!;
    const beatsRhythmsBizId = ctx.businessMap.get("Beats & Rhythms Entertainment")!;
    const emilyId = ctx.userMap.get("emily_davis")!;
    const sophiaId = ctx.userMap.get("sophia_patel")!;
    const lakesideBanquetBizId = ctx.businessMap.get("Pokhara Lakeside Banquet")!;
    const snapshotPhotoBizId = ctx.businessMap.get("Snapshot Wedding Photography")!;
    const priyaId = ctx.userMap.get("priya_sharma")!;
    const michaelId = ctx.userMap.get("michael_chen")!;
    const rajeshId = ctx.userMap.get("rajesh_kumar")!;
    const lunaId = ctx.userMap.get("luna_morgan")!;
    const zaraId = ctx.userMap.get("zara_khan")!;
    const davidId = ctx.userMap.get("david_wilson")!;
    const quinnId = ctx.userMap.get("quinn_harley")!;
    const rachelId = ctx.userMap.get("rachel_green")!;
    // 31. Seed Favourites
    logger.info("❤️ Seeding user favourites...");
    await db.insert(favourites).values([
      { userId: aliceId, businessId: grandPalaceBizId },
      { userId: aliceId, businessId: gourmetCateringBizId },
      { userId: aliceId, businessId: creativeBloomsBizId },
      { userId: aliceId, businessId: radiantGlamourBizId },
      { userId: bobId, businessId: himalayanResortBizId },
      { userId: bobId, businessId: grandPalaceBizId },
      { userId: bobId, businessId: luminaAvBizId },
      { userId: charlieId, businessId: ktmSpicesBizId },
      { userId: charlieId, businessId: beatsRhythmsBizId },
      { userId: emilyId, businessId: grandPalaceBizId },
      { userId: sophiaId, businessId: lakesideBanquetBizId },
      { userId: sophiaId, businessId: snapshotPhotoBizId },
      { userId: sophiaId, businessId: radiantGlamourBizId },
      { userId: priyaId, businessId: himalayanResortBizId },
      { userId: priyaId, businessId: beatsRhythmsBizId },
      { userId: priyaId, businessId: gourmetCateringBizId },
      { userId: michaelId, businessId: lakesideBanquetBizId },
      { userId: michaelId, businessId: beatsRhythmsBizId },
      { userId: rajeshId, businessId: creativeBloomsBizId },
      { userId: lunaId, businessId: lakesideBanquetBizId },
      { userId: zaraId, businessId: radiantGlamourBizId },
      { userId: davidId, businessId: luminaAvBizId },
      { userId: quinnId, businessId: beatsRhythmsBizId },
      { userId: rachelId, businessId: snapshotPhotoBizId },
      ...(aliceEliteBizId && sophiaId ? [
        { userId: sophiaId, businessId: aliceEliteBizId },
      ] : []),
    ]);
    logger.info("✅ Favourites added successfully");

}
