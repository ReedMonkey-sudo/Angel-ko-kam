// import db from "@/config/db/index";
// import logger from "@/config/logger";
// import {
//   picturePuzzleTable,
//   picturePuzzlePieceTable,
//   picturePuzzlePlayerTable,
//   picturePuzzleScanTable,
// } from "@/config/db/schema";
// import event from "@/modules/event/schema";
// import user from "@/modules/user/schema";
// import { asc, eq } from "drizzle-orm";

// /**
//  * Standalone seed script for testing the 3x3 Picture Puzzle game.
//  * Does NOT clear the database.
//  *
//  * Run:  npx tsx src/seeds/seed-picture-puzzle.ts
//  */
// async function main() {
//   logger.info("🧩 Running standalone Picture Puzzle seeder...");

//   // 1. Find an event to attach the puzzle to
//   let [targetEvent] = await db
//     .select({ id: event.id, title: event.title, organizer: event.organizer })
//     .from(event)
//     .orderBy(asc(event.id))
//     .limit(1);

//   if (!targetEvent) {
//     logger.error("❌ No event found in the database. Please create an event first or run `npm run db:seed`.");
//     process.exit(1);
//   }

//   const eventId = targetEvent.id;
//   const organizerId = targetEvent.organizer || 1;
//   logger.info(`🎯 Attaching Picture Puzzle to Event #${eventId} ("${targetEvent.title}")`);

//   // 2. Fetch available users
//   const users = await db
//     .select({ id: user.id, username: user.username })
//     .from(user)
//     .limit(5);

//   const player1 = users[1] || users[0];
//   const player2 = users[2] || users[0];

//   // 3. Create active Picture Puzzle game
//   // startedAt set to 8 minutes ago, hintIntervalSeconds = 180 (3 mins).
//   // Hints 1, 2, and 3 are currently unlocked.
//   const eightMinutesAgo = new Date(Date.now() - 8 * 60 * 1000);

//   const [puzzle] = await db
//     .insert(picturePuzzleTable)
//     .values({
//       eventId,
//       title: "Secret Wedding Photo Treasure Hunt",
//       description:
//         "Find the 9 hidden QR codes around the wedding venue. Scan each code as hints unlock to reveal the secret photo piece by piece! Be the first to reveal all 9 pieces to win 1st place!",
//       imageUrl:
//         "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
//       status: "active",
//       hintIntervalSeconds: 180,
//       gridRows: 3,
//       gridCols: 3,
//       startedAt: eightMinutesAgo,
//       createdBy: organizerId,
//     })
//     .returning({ id: picturePuzzleTable.id });

//   if (!puzzle) throw new Error("Failed to create puzzle");
//   const puzzleId = puzzle.id;

//   // 4. Create 9 pieces with realistic clues and QR tokens
//   const piecesData = [
//     {
//       puzzleId,
//       pieceIndex: 1,
//       sequenceOrder: 1,
//       hint: "Behind the welcome drinks bar near the champagne cooler",
//       qrToken: `PZ-${puzzleId}-1-A1B2C3`,
//     },
//     {
//       puzzleId,
//       pieceIndex: 2,
//       sequenceOrder: 2,
//       hint: "Under the floral centerpiece of Table #4 where the bridesmaids sit",
//       qrToken: `PZ-${puzzleId}-2-D4E5F6`,
//     },
//     {
//       puzzleId,
//       pieceIndex: 3,
//       sequenceOrder: 3,
//       hint: "Right next to the 3-tiered floral wedding cake table",
//       qrToken: `PZ-${puzzleId}-3-G7H8I9`,
//     },
//     {
//       puzzleId,
//       pieceIndex: 4,
//       sequenceOrder: 4,
//       hint: "Behind the DJ booth tucked near the main sound mixer",
//       qrToken: `PZ-${puzzleId}-4-J0K1L2`,
//     },
//     {
//       puzzleId,
//       pieceIndex: 5,
//       sequenceOrder: 5,
//       hint: "Inside the photo booth props basket under the funny hats",
//       qrToken: `PZ-${puzzleId}-5-M3N4O5`,
//     },
//     {
//       puzzleId,
//       pieceIndex: 6,
//       sequenceOrder: 6,
//       hint: "Underneath the Bride's chair at the head table",
//       qrToken: `PZ-${puzzleId}-6-P6Q7R8`,
//     },
//     {
//       puzzleId,
//       pieceIndex: 7,
//       sequenceOrder: 7,
//       hint: "On the left pillar of the flower arch at the grand entrance",
//       qrToken: `PZ-${puzzleId}-7-S9T0U1`,
//     },
//     {
//       puzzleId,
//       pieceIndex: 8,
//       sequenceOrder: 8,
//       hint: "With the Groomsmen's emergency kit near the coat rack",
//       qrToken: `PZ-${puzzleId}-8-V2W3X4`,
//     },
//     {
//       puzzleId,
//       pieceIndex: 9,
//       sequenceOrder: 9,
//       hint: "At the dessert buffet counter near the chocolate fountain",
//       qrToken: `PZ-${puzzleId}-9-Y5Z6A7`,
//     },
//   ];

//   const insertedPieces = await db
//     .insert(picturePuzzlePieceTable)
//     .values(piecesData)
//     .returning({
//       id: picturePuzzlePieceTable.id,
//       pieceIndex: picturePuzzlePieceTable.pieceIndex,
//     });

//   const pieceMap = new Map<number, number>();
//   for (const p of insertedPieces) {
//     pieceMap.set(p.pieceIndex, p.id);
//   }

//   // 5. Add simulated player progress
//   if (player1) {
//     const [p1] = await db
//       .insert(picturePuzzlePlayerTable)
//       .values({
//         puzzleId,
//         playerId: player1.id,
//         scannedCount: 2,
//         isCompleted: false,
//       })
//       .returning({ id: picturePuzzlePlayerTable.id });

//     if (p1) {
//       await db.insert(picturePuzzleScanTable).values([
//         {
//           playerPuzzleId: p1.id,
//           pieceId: pieceMap.get(1)!,
//           scannedAt: new Date(Date.now() - 6 * 60 * 1000),
//         },
//         {
//           playerPuzzleId: p1.id,
//           pieceId: pieceMap.get(2)!,
//           scannedAt: new Date(Date.now() - 3 * 60 * 1000),
//         },
//       ]);
//     }
//   }

//   if (player2 && player2.id !== player1?.id) {
//     const [p2] = await db
//       .insert(picturePuzzlePlayerTable)
//       .values({
//         puzzleId,
//         playerId: player2.id,
//         scannedCount: 1,
//         isCompleted: false,
//       })
//       .returning({ id: picturePuzzlePlayerTable.id });

//     if (p2) {
//       await db.insert(picturePuzzleScanTable).values([
//         {
//           playerPuzzleId: p2.id,
//           pieceId: pieceMap.get(1)!,
//           scannedAt: new Date(Date.now() - 5 * 60 * 1000),
//         },
//       ]);
//     }
//   }

//   logger.info("\n=======================================================");
//   logger.info(`✨ Picture Puzzle Seeded Successfully!`);
//   logger.info(`🎮 Puzzle ID: ${puzzleId}`);
//   logger.info(`📅 Event ID:  ${eventId}`);
//   logger.info(`⏱️  Hint Interval: 180s (Hints 1, 2, 3 are UNLOCKED)`);
//   logger.info("-------------------------------------------------------");
//   logger.info("🔑 Test QR Tokens to scan:");
//   piecesData.forEach((p) => {
//     logger.info(`  Piece #${p.pieceIndex} (Order: ${p.sequenceOrder}): ${p.qrToken}`);
//     logger.info(`    Hint: "${p.hint}"`);
//   });
//   logger.info("=======================================================\n");
//   logger.info(`👉 Test Play State: GET  /api/picturePuzzle/${puzzleId}/play`);
//   logger.info(`👉 Test Scan Piece: POST /api/picturePuzzle/${puzzleId}/scan  { "qrToken": "${piecesData[1]?.qrToken}" }`);
// }

// main()
//   .then(() => process.exit(0))
//   .catch((err) => {
//     logger.error("Seeding failed:", err);
//     process.exit(1);
//   });
