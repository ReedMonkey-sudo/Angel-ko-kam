import db from "@/config/db/index";
import logger from "@/config/logger";
import { eventQuiz, quizQuestion, quizParticipant, quizAnswer } from "@/config/db/schema";
import type { SeedContext } from "./types";

export async function seedQuiz(ctx: SeedContext): Promise<void> {
  const eventId = ctx.weddingEventId;
  if (!eventId) {
    logger.warn("⚠️ Skipping quiz seed: no weddingEventId in context");
    return;
  }

  logger.info("🧠 Seeding quiz game, questions, participants & answers...");

  const u = (username: string): number => {
    const id = ctx.userMap.get(username);
    if (!id) throw new Error(`seedQuiz: missing user ${username}`);
    return id;
  };

  const aliceId = u("alice_smith");
  const hankId = u("hank_taylor");
  const ivyId = u("ivy_thomas");
  const jackId = u("jack_white");
  const noraId = u("nora_jones");

  // 1. Create a completed quiz for Alice's Wedding
  const [createdQuiz] = await db
    .insert(eventQuiz)
    .values({
      eventId,
      title: "Wedding Trivia & Couple Quiz",
      description: "How well do you know Alice and Hank? Test your knowledge in this wedding trivia game!",
      status: "completed",
      totalAnswers: 16,
      validatedCount: 16,
      createdBy: aliceId,
      publishedAt: new Date(),
      liveAt: new Date(),
      completedAt: new Date(),
    })
    .returning({ id: eventQuiz.id });

  if (!createdQuiz) {
    throw new Error("Failed to seed event quiz");
  }

  const quizId = createdQuiz.id;
  ctx.weddingQuizId = quizId;

  // 2. Questions across supported types
  const questionsData = [
    {
      quizId,
      type: "mcq",
      questionText: "Where did Alice and Hank first meet?",
      payloadJson: {
        options: ["College Library", "Coffee Shop in Pokhara", "Music Festival", "At a mutual friend's wedding"],
      },
      answerKeyJson: { correctIndex: 1 },
      timeLimitSec: 30,
      maxPoints: 50,
      order: 1,
    },
    {
      quizId,
      type: "tf",
      questionText: "Hank proposed to Alice during a sunrise hike in Nagarkot.",
      payloadJson: {
        statement: "Hank proposed to Alice during a sunrise hike in Nagarkot.",
      },
      answerKeyJson: { correct: true },
      timeLimitSec: 20,
      maxPoints: 30,
      order: 2,
    },
    {
      quizId,
      type: "fast_tap",
      questionText: "What is Alice's all-time favorite dessert?",
      payloadJson: {
        options: ["Gulab Jamun", "Tiramisu", "Mango Sorbet", "Chocolate Lava Cake"],
      },
      answerKeyJson: { correctIndex: 3 },
      timeLimitSec: 15,
      maxPoints: 40,
      order: 3,
    },
    {
      quizId,
      type: "match_pair",
      questionText: "Match the wedding party roles to the friends!",
      payloadJson: {
        left: ["Best Man", "Maid of Honor"],
        right: ["Jack White", "Nora Jones"],
      },
      answerKeyJson: {
        mapping: {
          "Best Man": "Jack White",
          "Maid of Honor": "Nora Jones",
        },
      },
      timeLimitSec: 30,
      maxPoints: 50,
      order: 4,
    },
  ];

  const insertedQuestions = await db
    .insert(quizQuestion)
    .values(questionsData)
    .returning({ id: quizQuestion.id, order: quizQuestion.order });

  const qMap = new Map<number, number>();
  for (const q of insertedQuestions) {
    qMap.set(q.order, q.id);
  }

  // 3. Quiz participants
  await db.insert(quizParticipant).values([
    { quizId, eventId, userId: hankId, guestName: "Hank Taylor", side: "groom", avatarEmoji: "🦊" },
    { quizId, eventId, userId: ivyId, guestName: "Ivy Thomas", side: "bride", avatarEmoji: "🐼" },
    { quizId, eventId, userId: jackId, guestName: "Jack White", side: "groom", avatarEmoji: "🦁" },
    { quizId, eventId, userId: noraId, guestName: "Nora Jones", side: "bride", avatarEmoji: "🦄" },
  ]);

  // 4. Quiz answers
  const q1Id = qMap.get(1)!;
  const q2Id = qMap.get(2)!;
  const q3Id = qMap.get(3)!;
  const q4Id = qMap.get(4)!;

  await db.insert(quizAnswer).values([
    // Hank: Q1 correct (+50), Q2 correct (+30), Q3 correct (+40), Q4 partial (+25) = 145 total in quiz
    { quizId, questionId: q1Id, eventId, userId: hankId, answerJson: { selectedIndex: 1 }, isCorrect: true, points: 50, status: "graded" },
    { quizId, questionId: q2Id, eventId, userId: hankId, answerJson: { answer: true }, isCorrect: true, points: 30, status: "graded" },
    { quizId, questionId: q3Id, eventId, userId: hankId, answerJson: { selectedIndex: 3 }, isCorrect: true, points: 40, status: "graded" },
    { quizId, questionId: q4Id, eventId, userId: hankId, answerJson: { mapping: { "Best Man": "Jack White" } }, isCorrect: false, points: 25, status: "graded" },

    // Ivy: Q1 correct (+50), Q2 correct (+30), Q3 wrong (0), Q4 correct (+50) = 130 total
    { quizId, questionId: q1Id, eventId, userId: ivyId, answerJson: { selectedIndex: 1 }, isCorrect: true, points: 50, status: "graded" },
    { quizId, questionId: q2Id, eventId, userId: ivyId, answerJson: { answer: true }, isCorrect: true, points: 30, status: "graded" },
    { quizId, questionId: q3Id, eventId, userId: ivyId, answerJson: { selectedIndex: 1 }, isCorrect: false, points: 0, status: "graded" },
    { quizId, questionId: q4Id, eventId, userId: ivyId, answerJson: { mapping: { "Best Man": "Jack White", "Maid of Honor": "Nora Jones" } }, isCorrect: true, points: 50, status: "graded" },

    // Jack: Q1 wrong (0), Q2 correct (+30), Q3 correct (+40), Q4 wrong (0) = 70 total
    { quizId, questionId: q1Id, eventId, userId: jackId, answerJson: { selectedIndex: 0 }, isCorrect: false, points: 0, status: "graded" },
    { quizId, questionId: q2Id, eventId, userId: jackId, answerJson: { answer: true }, isCorrect: true, points: 30, status: "graded" },
    { quizId, questionId: q3Id, eventId, userId: jackId, answerJson: { selectedIndex: 3 }, isCorrect: true, points: 40, status: "graded" },
    { quizId, questionId: q4Id, eventId, userId: jackId, answerJson: { mapping: {} }, isCorrect: false, points: 0, status: "graded" },

    // Nora: Q1 correct (+50), Q2 wrong (0), Q3 correct (+40), Q4 correct (+50) = 140 total
    { quizId, questionId: q1Id, eventId, userId: noraId, answerJson: { selectedIndex: 1 }, isCorrect: true, points: 50, status: "graded" },
    { quizId, questionId: q2Id, eventId, userId: noraId, answerJson: { answer: false }, isCorrect: false, points: 0, status: "graded" },
    { quizId, questionId: q3Id, eventId, userId: noraId, answerJson: { selectedIndex: 3 }, isCorrect: true, points: 40, status: "graded" },
    { quizId, questionId: q4Id, eventId, userId: noraId, answerJson: { mapping: { "Best Man": "Jack White", "Maid of Honor": "Nora Jones" } }, isCorrect: true, points: 50, status: "graded" },
  ]);

  logger.info(`✅ Seeded quiz "${createdQuiz.id}" with 4 questions, 4 participants, and 16 graded answers`);
}
