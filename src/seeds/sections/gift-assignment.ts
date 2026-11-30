import db from "@/config/db/index";
import logger from "@/config/logger";
import { giftAssignmentTable } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedGiftAssignment(ctx: SeedContext): Promise<void> {
    const hankWeddingInvId = ctx.hankWeddingInvId!;
    const tvGiftId = ctx.tvGiftId!;
    const aliceId = ctx.userMap.get("alice_smith")!;
    const goldCoinGiftId = ctx.goldCoinGiftId!;
    const lunaWeddingInvId = ctx.lunaWeddingInvId!;
    const espressoMachineGiftId = ctx.espressoMachineGiftId!;
    const sofaSetGiftId = ctx.sofaSetGiftId!;
    const maldivesVoucherGiftId = ctx.maldivesVoucherGiftId!;
    const designerSareeGiftId = ctx.designerSareeGiftId!;
    const thangkaPaintingGiftId = ctx.thangkaPaintingGiftId!;
    const silverLaxmiIdolGiftId = ctx.silverLaxmiIdolGiftId!;
    const engravedAlbumGiftId = ctx.engravedAlbumGiftId!;
    const oliverCorpInvId = ctx.oliverCorpInvId!;
    const agendaGiftId = ctx.agendaGiftId!;
    const bobId = ctx.userMap.get("bob_johnson")!;
    const lunaEngagementInvId = ctx.lunaEngagementInvId!;
    const photoFrameGiftId = ctx.photoFrameGiftId!;
    const sophiaId = ctx.userMap.get("sophia_patel")!;
    const perfumeGiftId = ctx.perfumeGiftId!;
    const oliverGalaInvId = ctx.oliverGalaInvId!;
    const donorHamperGiftId = ctx.donorHamperGiftId!;
    const priyaId = ctx.userMap.get("priya_sharma")!;
    const rajeshFarewellInvId = ctx.rajeshFarewellInvId!;
    const farewellPlaqueGiftId = ctx.farewellPlaqueGiftId!;
    const davidId = ctx.userMap.get("david_wilson")!;
    const photoAlbumGiftId = ctx.photoAlbumGiftId!;
    // 21. Seed Gift Assignment
    logger.info("🎁 Allocating gifts to invitations...");
    await db.insert(giftAssignmentTable).values([
      // Wedding — original assignments
      { invitationId: hankWeddingInvId, giftId: tvGiftId, assignedBy: aliceId },
      { invitationId: hankWeddingInvId, giftId: goldCoinGiftId, assignedBy: aliceId },
      { invitationId: lunaWeddingInvId, giftId: espressoMachineGiftId, assignedBy: aliceId },
      { invitationId: hankWeddingInvId, giftId: sofaSetGiftId, assignedBy: aliceId },
      { invitationId: hankWeddingInvId, giftId: maldivesVoucherGiftId, assignedBy: aliceId },
      { invitationId: lunaWeddingInvId, giftId: designerSareeGiftId, assignedBy: aliceId },
      { invitationId: hankWeddingInvId, giftId: thangkaPaintingGiftId, assignedBy: aliceId },
      { invitationId: hankWeddingInvId, giftId: silverLaxmiIdolGiftId, assignedBy: aliceId },
      { invitationId: lunaWeddingInvId, giftId: engravedAlbumGiftId, assignedBy: aliceId },
      // Corp
      { invitationId: oliverCorpInvId, giftId: agendaGiftId, assignedBy: bobId },
      // Engagement
      { invitationId: lunaEngagementInvId, giftId: photoFrameGiftId, assignedBy: sophiaId },
      { invitationId: lunaEngagementInvId, giftId: perfumeGiftId, assignedBy: sophiaId },
      { invitationId: lunaEngagementInvId, giftId: goldCoinGiftId, assignedBy: sophiaId },
      // Charity Gala
      { invitationId: oliverGalaInvId, giftId: donorHamperGiftId, assignedBy: priyaId },
      // Farewell
      { invitationId: rajeshFarewellInvId, giftId: farewellPlaqueGiftId, assignedBy: davidId },
      { invitationId: rajeshFarewellInvId, giftId: photoAlbumGiftId, assignedBy: davidId },
    ]);
    logger.info("✅ Gifts assigned successfully");

}
