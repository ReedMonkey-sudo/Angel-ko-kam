import db from "@/config/db/index";
import logger from "@/config/logger";
import { eventPointsLedger } from "@/modules/leaderboard/schema";
import type { SeedContext } from "./types";

// Full-seed section: realistic points spread on the wedding event so the
// Games → Leaderboard podium + rankings have data after `pnpm db:seed`.
// Ledger is append-only; unique(eventId, source, sourceId, subSource, userId)
// keeps this idempotent-ish (re-seed after clearDatabase starts fresh).
export async function seedLeaderboard(ctx: SeedContext): Promise<void> {
  const eventId = ctx.weddingEventId;
  if (!eventId) {
    logger.warn("⚠️ Skipping leaderboard seed: no weddingEventId in context");
    return;
  }

  logger.info("🏆 Seeding leaderboard winners...");

  const u = (username: string): number => {
    const id = ctx.userMap.get(username);
    if (!id) throw new Error(`seedLeaderboard: missing user ${username}`);
    return id;
  };

  // sourceIds are fake or seeded game/round ids (9000s = tambola, 8000s = tagline, quizId = quiz).
  // Points mirror backend defaults: early-five 20, lines 25, four-corners 30,
  // full-house 100, tagline win 50, quiz win points.
  const quizId = ctx.weddingQuizId ?? 7001;

  const rows: Array<{
    eventId: number;
    userId: number;
    source: "tambola" | "tagline" | "quiz";
    sourceId: number;
    subSource: string;
    points: number;
  }> = [
    // 🥇 hank — 220 pts (4 wins: tambola + tagline + quiz)
    { eventId, userId: u("hank_taylor"), source: "tambola", sourceId: 9001, subSource: "full-house", points: 100 },
    { eventId, userId: u("hank_taylor"), source: "tagline", sourceId: 8001, subSource: "win", points: 50 },
    { eventId, userId: u("hank_taylor"), source: "quiz", sourceId: quizId, subSource: "win", points: 50 },
    { eventId, userId: u("hank_taylor"), source: "tambola", sourceId: 9002, subSource: "early-five", points: 20 },
    // 🥈 ivy — 160 pts (3 wins)
    { eventId, userId: u("ivy_thomas"), source: "tambola", sourceId: 9001, subSource: "full-house", points: 100 },
    { eventId, userId: u("ivy_thomas"), source: "quiz", sourceId: quizId, subSource: "win", points: 35 },
    { eventId, userId: u("ivy_thomas"), source: "tambola", sourceId: 9003, subSource: "lines", points: 25 },
    // 🥉 jack — 120 pts (4 wins)
    { eventId, userId: u("jack_white"), source: "tagline", sourceId: 8002, subSource: "win", points: 50 },
    { eventId, userId: u("jack_white"), source: "tambola", sourceId: 9003, subSource: "lines", points: 25 },
    { eventId, userId: u("jack_white"), source: "quiz", sourceId: quizId, subSource: "win", points: 25 },
    { eventId, userId: u("jack_white"), source: "tambola", sourceId: 9002, subSource: "early-five", points: 20 },
    // Rest of the table
    { eventId, userId: u("nora_jones"), source: "tagline", sourceId: 8003, subSource: "win", points: 50 },
    { eventId, userId: u("nora_jones"), source: "quiz", sourceId: quizId, subSource: "win", points: 45 },
    { eventId, userId: u("nora_jones"), source: "tambola", sourceId: 9004, subSource: "four-corners", points: 30 },
    { eventId, userId: u("oliver_twist"), source: "tambola", sourceId: 9004, subSource: "four-corners", points: 30 },
    { eventId, userId: u("oliver_twist"), source: "tambola", sourceId: 9005, subSource: "lines", points: 25 },
    { eventId, userId: u("penelope_cruz"), source: "tambola", sourceId: 9005, subSource: "lines", points: 25 },
    { eventId, userId: u("penelope_cruz"), source: "tambola", sourceId: 9006, subSource: "early-five", points: 20 },
    { eventId, userId: u("quinn_harley"), source: "tambola", sourceId: 9006, subSource: "early-five", points: 20 },
    { eventId, userId: u("rachel_green"), source: "tambola", sourceId: 9007, subSource: "early-five", points: 20 },
  ];

  await db.insert(eventPointsLedger).values(rows);
  logger.info(`✅ Seeded ${rows.length} leaderboard ledger rows (event ${eventId})`);
}
