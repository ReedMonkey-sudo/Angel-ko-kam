import db from "@/config/db/index";
import logger from "@/config/logger";
import {
  wordPuzzleTable,
  gameWordTable,
  playerGamesTable,
  playerFoundWordsTable,
} from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedWordPuzzle(ctx: SeedContext): Promise<void> {
  const eventId = ctx.weddingEventId;
  if (!eventId) {
    logger.warn("⚠️ Skipping word puzzle seed: no weddingEventId in context");
    return;
  }

  logger.info("🧩 Seeding word puzzle games, words, players & found words...");

  const u = (username: string): number => {
    const id = ctx.userMap.get(username);
    if (!id) throw new Error(`seedWordPuzzle: missing user ${username}`);
    return id;
  };

  const aliceId = u("alice_smith");
  const bobId = u("bob_johnson");
  const hankId = u("hank_taylor");
  const ivyId = u("ivy_thomas");

  // 1. Create an active Word Puzzle for Alice's Wedding
  const [createdPuzzle] = await db
    .insert(wordPuzzleTable)
    .values({
      eventId,
      title: "Wedding Day Word Hunt",
      description: "Find all the hidden wedding celebration words in the letter grid!",
      status: "active",
      startAt: new Date(),
      endAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      createdBy: aliceId,
    })
    .returning({ id: wordPuzzleTable.id });

  if (!createdPuzzle) {
    throw new Error("Failed to seed wedding word puzzle");
  }

  const puzzleId = createdPuzzle.id;
  ctx.weddingWordPuzzleId = puzzleId;

  // 2. Add words for the puzzle
  const wordsData = [
    { gameId: puzzleId, word: "BRIDE" },
    { gameId: puzzleId, word: "GROOM" },
    { gameId: puzzleId, word: "RINGS" },
    { gameId: puzzleId, word: "LOVE" },
    { gameId: puzzleId, word: "CAKE" },
  ];

  const insertedWords = await db
    .insert(gameWordTable)
    .values(wordsData)
    .returning({ id: gameWordTable.id, word: gameWordTable.word });

  const wordMap = new Map<string, number>();
  for (const w of insertedWords) {
    wordMap.set(w.word, w.id);
  }

  // 3. 7x7 grid with words placed horizontally
  const puzzleGrid: string[][] = [
    ["B", "R", "I", "D", "E", "P", "T"],
    ["G", "R", "O", "O", "M", "Q", "U"],
    ["R", "I", "N", "G", "S", "R", "V"],
    ["L", "O", "V", "E", "A", "S", "W"],
    ["C", "A", "K", "E", "B", "T", "X"],
    ["M", "N", "O", "P", "C", "U", "Y"],
    ["H", "J", "K", "L", "D", "V", "Z"],
  ];

  // 4. Player 1: Hank (in progress, found 2 words)
  const [hankPlayerGame] = await db
    .insert(playerGamesTable)
    .values({
      gameId: puzzleId,
      playerId: hankId,
      grid: puzzleGrid,
      startedAt: new Date(Date.now() - 30 * 60 * 1000),
      completedAt: null,
    })
    .returning({ id: playerGamesTable.id });

  if (hankPlayerGame) {
    await db.insert(playerFoundWordsTable).values([
      {
        playerGameId: hankPlayerGame.id,
        wordId: wordMap.get("BRIDE")!,
        foundAt: new Date(Date.now() - 25 * 60 * 1000),
      },
      {
        playerGameId: hankPlayerGame.id,
        wordId: wordMap.get("GROOM")!,
        foundAt: new Date(Date.now() - 20 * 60 * 1000),
      },
    ]);
  }

  // 5. Player 2: Ivy (completed, found all 5 words)
  const [ivyPlayerGame] = await db
    .insert(playerGamesTable)
    .values({
      gameId: puzzleId,
      playerId: ivyId,
      grid: puzzleGrid,
      startedAt: new Date(Date.now() - 40 * 60 * 1000),
      completedAt: new Date(Date.now() - 10 * 60 * 1000),
    })
    .returning({ id: playerGamesTable.id });

  if (ivyPlayerGame) {
    await db.insert(playerFoundWordsTable).values([
      {
        playerGameId: ivyPlayerGame.id,
        wordId: wordMap.get("BRIDE")!,
        foundAt: new Date(Date.now() - 35 * 60 * 1000),
      },
      {
        playerGameId: ivyPlayerGame.id,
        wordId: wordMap.get("GROOM")!,
        foundAt: new Date(Date.now() - 30 * 60 * 1000),
      },
      {
        playerGameId: ivyPlayerGame.id,
        wordId: wordMap.get("RINGS")!,
        foundAt: new Date(Date.now() - 25 * 60 * 1000),
      },
      {
        playerGameId: ivyPlayerGame.id,
        wordId: wordMap.get("LOVE")!,
        foundAt: new Date(Date.now() - 18 * 60 * 1000),
      },
      {
        playerGameId: ivyPlayerGame.id,
        wordId: wordMap.get("CAKE")!,
        foundAt: new Date(Date.now() - 10 * 60 * 1000),
      },
    ]);
  }

  // 6. Draft puzzle for Corporate Event
  if (ctx.corpEventId) {
    const [draftPuzzle] = await db
      .insert(wordPuzzleTable)
      .values({
        eventId: ctx.corpEventId,
        title: "Tech Innovation Word Search",
        description: "Explore tech concepts in this word hunt puzzle.",
        status: "draft",
        createdBy: bobId,
      })
      .returning({ id: wordPuzzleTable.id });

    if (draftPuzzle) {
      await db.insert(gameWordTable).values([
        { gameId: draftPuzzle.id, word: "CLOUD" },
        { gameId: draftPuzzle.id, word: "DATA" },
        { gameId: draftPuzzle.id, word: "CODE" },
      ]);
    }
  }

  logger.info(`✅ Seeded word puzzle "${createdPuzzle.id}" with 5 words and 2 players`);
}
