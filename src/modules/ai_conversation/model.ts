import { and, eq, sql } from "drizzle-orm";
import db from "@/config/db/index";
import aiConversation from "./schema";
import aiMessage from "@/modules/ai_message/schema";
import Repository from "./repository";

class AiConversationModel {
  static async create(projectId: number, findingId: number | null, title: string) {
    const [result] = await db.insert(aiConversation).values({
      project_id: projectId,
      finding_id: findingId,
      title,
    }).returning(Repository.conversationQuery);
    return result ?? null;
  }

  static async getById(id: number) {
    const [result] = await db.select(Repository.conversationQuery).from(aiConversation)
      .where(eq(aiConversation.id, id)).limit(1);
    return result ?? null;
  }

  static async list(projectId: number, page: number, limit: number) {
    const offset = (page - 1) * limit;
    const [items, countRows] = await Promise.all([
      db.select(Repository.conversationQuery).from(aiConversation)
        .where(eq(aiConversation.project_id, projectId)).orderBy(aiConversation.updated_at).limit(limit).offset(offset),
      db.select({ count: sql<number>`count(*)` }).from(aiConversation)
        .where(eq(aiConversation.project_id, projectId)),
    ]);
    const totalItems = Number(countRows[0]?.count ?? 0);
    return { items, page, totalItems, totalPages: Math.ceil(totalItems / limit) };
  }

  static async addMessage(conversationId: number, role: "user" | "assistant", content: string) {
    const [result] = await db.insert(aiMessage).values({
      conversation_id: conversationId,
      role,
      content,
    }).returning(Repository.messageQuery);
    return result ?? null;
  }

  static async getMessages(conversationId: number) {
    return db.select(Repository.messageQuery).from(aiMessage)
      .where(eq(aiMessage.conversation_id, conversationId)).orderBy(aiMessage.created_at);
  }
}

export default AiConversationModel;
