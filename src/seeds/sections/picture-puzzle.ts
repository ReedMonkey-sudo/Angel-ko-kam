import db from "@/config/db/index";
import logger from "@/config/logger";
import {
  picturePuzzleTable,
  picturePuzzlePieceTable,
  picturePuzzlePlayerTable,
  picturePuzzleScanTable,
} from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedPicturePuzzle(ctx: SeedContext): Promise<void> {
  const eventId = ctx.weddingEventId;
  if (!eventId) {
    logger.warn("⚠️ Skipping picture puzzle seed: no weddingEventId in context");
    return;
  }

  logger.info("🧩 Seeding picture puzzle games, pieces, hints, players & scans...");

  const u = (username: string): number => {
    const id = ctx.userMap.get(username);
    if (!id) throw new Error(`seedPicturePuzzle: missing user ${username}`);
    return id;
  };

  const aliceId = u("alice_smith");
  const bobId = u("bob_johnson");
  const hankId = u("hank_taylor");
  const ivyId = u("ivy_thomas");

  // 1. Create an active Picture Puzzle Game for Alice's Wedding
  // startedAt is set to 8 minutes ago, with a 3-minute (180s) interval.
  // This means Hints 1, 2, and 3 are currently unlocked for testing!
  const eightMinutesAgo = new Date(Date.now() - 8 * 60 * 1000);

  const [puzzle] = await db
    .insert(picturePuzzleTable)
    .values({
      eventId,
      title: "Secret Wedding Photo Treasure Hunt",
      description:
        "Find the 9 hidden QR codes around the wedding venue. Scan each code as hints unlock to reveal the secret photo piece by piece! Be the first to reveal all 9 pieces to win 1st place!",
      imageUrl:
        "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
      status: "active",
      hintIntervalSeconds: 180,
      gridRows: 3,
      gridCols: 3,
      startedAt: eightMinutesAgo,
      createdBy: aliceId,
    })
    .returning({ id: picturePuzzleTable.id });

  if (!puzzle) {
    throw new Error("Failed to seed wedding picture puzzle");
  }

  const puzzleId = puzzle.id;
  ctx.weddingPicturePuzzleId = puzzleId;

  // 2. Insert 9 Pieces with real location hints and unique QR tokens
  const piecesData = [
    {
      puzzleId,
      pieceIndex: 1,
      sequenceOrder: 1,
      hint: "Behind the welcome drinks bar near the champagne cooler",
      qrToken: `PZ-${puzzleId}-1-A1B2C3`,
    },
    {
      puzzleId,
      pieceIndex: 2,
      sequenceOrder: 2,
      hint: "Under the floral centerpiece of Table #4 where the bridesmaids sit",
      qrToken: `PZ-${puzzleId}-2-D4E5F6`,
    },
    {
      puzzleId,
      pieceIndex: 3,
      sequenceOrder: 3,
      hint: "Right next to the 3-tiered floral wedding cake table",
      qrToken: `PZ-${puzzleId}-3-G7H8I9`,
    },
    {
      puzzleId,
      pieceIndex: 4,
      sequenceOrder: 4,
      hint: "Behind the DJ booth tucked near the main sound mixer",
      qrToken: `PZ-${puzzleId}-4-J0K1L2`,
    },
    {
      puzzleId,
      pieceIndex: 5,
      sequenceOrder: 5,
      hint: "Inside the photo booth props basket under the funny hats",
      qrToken: `PZ-${puzzleId}-5-M3N4O5`,
    },
    {
      puzzleId,
      pieceIndex: 6,
      sequenceOrder: 6,
      hint: "Underneath the Bride's chair at the head table",
      qrToken: `PZ-${puzzleId}-6-P6Q7R8`,
    },
    {
      puzzleId,
      pieceIndex: 7,
      sequenceOrder: 7,
      hint: "On the left pillar of the flower arch at the grand entrance",
      qrToken: `PZ-${puzzleId}-7-S9T0U1`,
    },
    {
      puzzleId,
      pieceIndex: 8,
      sequenceOrder: 8,
      hint: "With the Groomsmen's emergency kit near the coat rack",
      qrToken: `PZ-${puzzleId}-8-V2W3X4`,
    },
    {
      puzzleId,
      pieceIndex: 9,
      sequenceOrder: 9,
      hint: "At the dessert buffet counter near the chocolate fountain",
      qrToken: `PZ-${puzzleId}-9-Y5Z6A7`,
    },
  ];

  const insertedPieces = await db
    .insert(picturePuzzlePieceTable)
    .values(piecesData)
    .returning({
      id: picturePuzzlePieceTable.id,
      pieceIndex: picturePuzzlePieceTable.pieceIndex,
    });

  const pieceMap = new Map<number, number>();
  for (const p of insertedPieces) {
    pieceMap.set(p.pieceIndex, p.id);
  }

  // 3. Player 1: Hank (Active player: has found Piece #1 and Piece #2)
  const [hankPlayer] = await db
    .insert(picturePuzzlePlayerTable)
    .values({
      puzzleId,
      playerId: hankId,
      scannedCount: 2,
      isCompleted: false,
    })
    .returning({ id: picturePuzzlePlayerTable.id });

  if (hankPlayer) {
    await db.insert(picturePuzzleScanTable).values([
      {
        playerPuzzleId: hankPlayer.id,
        pieceId: pieceMap.get(1)!,
        scannedAt: new Date(Date.now() - 6 * 60 * 1000),
      },
      {
        playerPuzzleId: hankPlayer.id,
        pieceId: pieceMap.get(2)!,
        scannedAt: new Date(Date.now() - 3 * 60 * 1000),
      },
    ]);
  }

  // 4. Player 2: Ivy (Active player: has found Piece #1)
  const [ivyPlayer] = await db
    .insert(picturePuzzlePlayerTable)
    .values({
      puzzleId,
      playerId: ivyId,
      scannedCount: 1,
      isCompleted: false,
    })
    .returning({ id: picturePuzzlePlayerTable.id });

  if (ivyPlayer) {
    await db.insert(picturePuzzleScanTable).values([
      {
        playerPuzzleId: ivyPlayer.id,
        pieceId: pieceMap.get(1)!,
        scannedAt: new Date(Date.now() - 5 * 60 * 1000),
      },
    ]);
  }

  // 5. Player 3: Bob (Joined the game, hasn't scanned yet)
  await db.insert(picturePuzzlePlayerTable).values({
    puzzleId,
    playerId: bobId,
    scannedCount: 0,
    isCompleted: false,
  });

  logger.info(
    `✅ Seeded picture puzzle (ID: ${puzzleId}) with 9 pieces and 3 active players (Hank: 2 scans, Ivy: 1 scan, Bob: joined).`,
  );
}
