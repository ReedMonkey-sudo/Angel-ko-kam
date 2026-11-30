import db from "@/config/db/index";
import logger from "@/config/logger";
import { performanceSchema, performerSchema } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedPerformance(ctx: SeedContext): Promise<void> {
    const weddingEventId = ctx.weddingEventId!;
    const aliceId = ctx.userMap.get("alice_smith")!;
    const engagementEventId = ctx.engagementEventId!;
    const sophiaId = ctx.userMap.get("sophia_patel")!;
    const newYearEventId = ctx.newYearEventId!;
    const michaelId = ctx.userMap.get("michael_chen")!;
    const hankId = ctx.userMap.get("hank_taylor")!;
    const ivyId = ctx.userMap.get("ivy_thomas")!;
    const jackId = ctx.userMap.get("jack_white")!;
    const noraId = ctx.userMap.get("nora_jones")!;
    const oliverId = ctx.userMap.get("oliver_twist")!;
    const quinnId = ctx.userMap.get("quinn_harley")!;
    const rachelId = ctx.userMap.get("rachel_green")!;
    const lunaId = ctx.userMap.get("luna_morgan")!;
    const oscarId = ctx.userMap.get("oscar_wilde")!;
    const miaId = ctx.userMap.get("mia_anderson")!;
    const leoId = ctx.userMap.get("leo_garcia")!;
    const zaraId = ctx.userMap.get("zara_khan")!;
    const ethanId = ctx.userMap.get("ethan_hunt")!;
    const chloeId = ctx.userMap.get("chloe_bennett")!;
    const charlieId = ctx.userMap.get("charlie_brown")!;
    // 32. Seed Performance Playlists & Performers
    logger.info("🎵 Seeding performance playlists & performers...");

    // Wedding event performance playlist (created by organizer Alice)
    const weddingPerformances = await db.insert(performanceSchema).values([
      { eventId: weddingEventId, songName: "Mehendi Hai Rachnewali", type: "Bollywood", link: "https://www.youtube.com/watch?v=m1", duration: 280, createdBy: aliceId },
      { eventId: weddingEventId, songName: "Nachde Ne Saare", type: "Bollywood", link: "https://www.youtube.com/watch?v=m2", duration: 240, createdBy: aliceId },
      { eventId: weddingEventId, songName: "Galla Goodiyaan", type: "Bollywood", link: "https://www.youtube.com/watch?v=m3", duration: 260, createdBy: aliceId },
      { eventId: weddingEventId, songName: "London Thumakda", type: "Punjabi", link: "https://www.youtube.com/watch?v=m4", duration: 200, createdBy: aliceId },
      { eventId: weddingEventId, songName: "Mahi Ve", type: "Punjabi", link: "https://www.youtube.com/watch?v=m5", duration: 300, createdBy: aliceId },
      { eventId: weddingEventId, songName: "Dilbaro", type: "Bollywood", link: "https://www.youtube.com/watch?v=m6", duration: 230, createdBy: aliceId },
    ] as any).returning({ id: performanceSchema.id });
    const weddingPerformancesIds = weddingPerformances.map((s) => s.id);

    // Engagement event performance playlist (created by organizer Sophia)
    const engagementPerformances = await db.insert(performanceSchema).values([
      { eventId: engagementEventId, songName: "Engagement Mashup", type: "Romantic", link: "https://www.youtube.com/watch?v=e1", duration: 250, createdBy: sophiaId },
      { eventId: engagementEventId, songName: "Tum Hi Ho", type: "Romantic", link: "https://www.youtube.com/watch?v=e2", duration: 282, createdBy: sophiaId },
      { eventId: engagementEventId, songName: "Raatan Lambiyan", type: "Romantic", link: "https://www.youtube.com/watch?v=e3", duration: 220, createdBy: sophiaId },
    ] as any).returning({ id: performanceSchema.id });
    const engagementPerformancesIds = engagementPerformances.map((s) => s.id);

    // New Year event performance playlist (created by organizer Michael)
    const nyePerformances = await db.insert(performanceSchema).values([
      { eventId: newYearEventId, songName: "Dance Mashup 2025", type: "Party", link: "https://www.youtube.com/watch?v=n1", duration: 300, createdBy: michaelId },
      { eventId: newYearEventId, songName: "Shut Up and Dance", type: "Pop", link: "https://www.youtube.com/watch?v=n2", duration: 190, createdBy: michaelId },
    ] as any).returning({ id: performanceSchema.id });
    const nyePerformancesIds = nyePerformances.map((s) => s.id);

    // Performers for the performance playlists (assigning event members as performers)
    await db.insert(performerSchema).values([
      // Wedding performers
      { userId: hankId, performanceId: weddingPerformancesIds[0]!, participantRole: "bride" },
      { userId: ivyId, performanceId: weddingPerformancesIds[0]!, participantRole: "bride" },
      { userId: jackId, performanceId: weddingPerformancesIds[1]!, participantRole: "groom" },
      { userId: noraId, performanceId: weddingPerformancesIds[1]!, participantRole: "bride" },
      { userId: oliverId, performanceId: weddingPerformancesIds[1]!, participantRole: "groom" },
      { userId: quinnId, performanceId: weddingPerformancesIds[2]!, participantRole: "bride" },
      { userId: rachelId, performanceId: weddingPerformancesIds[2]!, participantRole: "bride" },
      { userId: lunaId, performanceId: weddingPerformancesIds[3]!, participantRole: "groom" },
      { userId: oscarId, performanceId: weddingPerformancesIds[3]!, participantRole: "groom" },
      { userId: miaId, performanceId: weddingPerformancesIds[4]!, participantRole: "bride" },
      { userId: leoId, performanceId: weddingPerformancesIds[4]!, participantRole: "groom" },
      { userId: zaraId, performanceId: weddingPerformancesIds[5]!, participantRole: "bride" },
      { userId: ethanId, performanceId: weddingPerformancesIds[5]!, participantRole: "groom" },
      // Engagement performers
      { userId: lunaId, performanceId: engagementPerformancesIds[0]!, participantRole: "bride" },
      { userId: zaraId, performanceId: engagementPerformancesIds[0]!, participantRole: "bride" },
      { userId: oscarId, performanceId: engagementPerformancesIds[1]!, participantRole: "groom" },
      { userId: chloeId, performanceId: engagementPerformancesIds[1]!, participantRole: "bride" },
      { userId: leoId, performanceId: engagementPerformancesIds[2]!, participantRole: "groom" },
      { userId: ethanId, performanceId: engagementPerformancesIds[2]!, participantRole: "groom" },
      // New Year performers
      { userId: charlieId, performanceId: nyePerformancesIds[0]!, participantRole: "groom" },
      { userId: miaId, performanceId: nyePerformancesIds[0]!, participantRole: "bride" },
      { userId: leoId, performanceId: nyePerformancesIds[1]!, participantRole: "groom" },
      { userId: hankId, performanceId: nyePerformancesIds[1]!, participantRole: "bride" },
    ] as any);
    logger.info(`✅ Seeded ${weddingPerformancesIds.length + engagementPerformancesIds.length + nyePerformancesIds.length} performance playlists with performers`);
}
