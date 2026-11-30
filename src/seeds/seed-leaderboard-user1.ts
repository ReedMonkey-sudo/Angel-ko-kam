// import db from "@/config/db/index";
// import logger from "@/config/logger";
// import { eventPointsLedger } from "@/modules/leaderboard/schema";
// import event from "@/modules/event/schema";
// import user from "@/modules/user/schema";
// import { asc, eq } from "drizzle-orm";

// // Standalone test seed: winners for ONE event created by userId 1.
// // Does NOT wipe the database — only replaces ledger rows for that event.
// //
// // Run:  pnpm db:seed:leaderboard:user1   (or: npx tsx src/seeds/seed-leaderboard-user1.ts)
// // Test: GET /api/leaderboard/event/:eventId  → expect 8 ranked entries.
// const ORGANIZER_ID = 1;

// async function main() {
//   // 1. Find an event created by user 1 (fallback: create a minimal one).
//   let [target] = await db
//     .select({ id: event.id, title: event.title })
//     .from(event)
//     .where(eq(event.organizer, ORGANIZER_ID))
//     .orderBy(asc(event.id))
//     .limit(1);

//   if (!target) {
//     const now = new Date();
//     const end = new Date(now.getTime() + 30 * 86400000);
//     const [created] = await db
//       .insert(event)
//       .values({
//         title: "User 1 Test Event",
//         description: "Seeded for leaderboard testing",
//         type: "Wedding",
//         startDateTime: now,
//         endDateTime: end,
//         organizer: ORGANIZER_ID,
//         status: "published",
//         isPublic: false,
//       } as any)
//       .returning({ id: event.id, title: event.title });
//     if (!created) throw new Error("Failed to create fallback event for user 1");
//     target = created;
//     logger.info(`📅 Created fallback event ${created.id} for user 1`);
//   }
//   const eventId = target.id;
//   logger.info(`🎯 Seeding leaderboard for event ${eventId} ("${target.title}")`);

//   // 2. Pick up to 8 real users, always including user 1 (so YOU badge shows).
//   const users = await db
//     .select({ id: user.id, username: user.username })
//     .from(user)
//     .orderBy(asc(user.id))
//     .limit(8);
//   if (!users.length) throw new Error("No users found — seed users first");

//   let players = [...users];
//   if (!players.some((p) => p.id === ORGANIZER_ID)) {
//     const [me] = await db
//       .select({ id: user.id, username: user.username })
//       .from(user)
//       .where(eq(user.id, ORGANIZER_ID))
//       .limit(1);
//     if (me) players = [me, ...players].slice(0, 8);
//   }
//   const [p1, p2, p3, p4, p5, p6, p7, p8] = players;
//   if (!p1 || !p2 || !p3 || !p4) throw new Error("Need at least 4 users to seed winners");

//   // 3. Replace only this event's ledger rows (safe: no TRUNCATE).
//   await db.delete(eventPointsLedger).where(eq(eventPointsLedger.eventId, eventId));

//   // Points mirror backend defaults: early-five 20, lines 25, four-corners 30,
//   // full-house 100, tagline win 50, quiz win 40.
//   const rows: Array<{
//     eventId: number;
//     userId: number;
//     source: "tambola" | "tagline" | "quiz";
//     sourceId: number;
//     subSource: string;
//     points: number;
//   }> = [
//     // 🥇 210 pts (4 wins)
//     { eventId, userId: p1.id, source: "tambola", sourceId: 9001, subSource: "full-house", points: 100 },
//     { eventId, userId: p1.id, source: "tagline", sourceId: 8001, subSource: "win", points: 50 },
//     { eventId, userId: p1.id, source: "quiz", sourceId: 7001, subSource: "win", points: 40 },
//     { eventId, userId: p1.id, source: "tambola", sourceId: 9002, subSource: "early-five", points: 20 },
//     // 🥈 155 pts (3 wins)
//     { eventId, userId: p2.id, source: "tambola", sourceId: 9001, subSource: "full-house", points: 100 },
//     { eventId, userId: p2.id, source: "quiz", sourceId: 7001, subSource: "win", points: 30 },
//     { eventId, userId: p2.id, source: "tambola", sourceId: 9003, subSource: "lines", points: 25 },
//     // 🥉 115 pts (4 wins)
//     { eventId, userId: p3.id, source: "tagline", sourceId: 8002, subSource: "win", points: 50 },
//     { eventId, userId: p3.id, source: "tambola", sourceId: 9003, subSource: "lines", points: 25 },
//     { eventId, userId: p3.id, source: "quiz", sourceId: 7001, subSource: "win", points: 20 },
//     { eventId, userId: p3.id, source: "tambola", sourceId: 9002, subSource: "early-five", points: 20 },
//     // Rank 4 — 115 pts
//     { eventId, userId: p4.id, source: "tagline", sourceId: 8003, subSource: "win", points: 50 },
//     { eventId, userId: p4.id, source: "quiz", sourceId: 7001, subSource: "win", points: 35 },
//     { eventId, userId: p4.id, source: "tambola", sourceId: 9004, subSource: "four-corners", points: 30 },
//   ];
//   if (p5) {
//     rows.push(
//       { eventId, userId: p5.id, source: "tambola", sourceId: 9004, subSource: "four-corners", points: 30 },
//       { eventId, userId: p5.id, source: "tambola", sourceId: 9005, subSource: "lines", points: 25 },
//     );
//   }
//   if (p6) {
//     rows.push(
//       { eventId, userId: p6.id, source: "tambola", sourceId: 9005, subSource: "lines", points: 25 },
//       { eventId, userId: p6.id, source: "tambola", sourceId: 9006, subSource: "early-five", points: 20 },
//     );
//   }
//   if (p7) rows.push({ eventId, userId: p7.id, source: "tambola", sourceId: 9006, subSource: "early-five", points: 20 });
//   if (p8) rows.push({ eventId, userId: p8.id, source: "tambola", sourceId: 9007, subSource: "early-five", points: 20 });

//   await db.insert(eventPointsLedger).values(rows);

//   logger.info(`✅ Seeded ${rows.length} ledger rows → ${players.length} ranked players`);
//   players.forEach((p, i) => logger.info(`   #${i + 1} user ${p.id} (${p.username})`));
//   logger.info(`👉 Test: GET /api/leaderboard/event/${eventId}`);
// }

// main()
//   .then(() => process.exit(0))
//   .catch((err) => {
//     logger.error("❌ Leaderboard user-1 seed failed: %s", err?.message ?? err);
//     process.exit(1);
//   });
