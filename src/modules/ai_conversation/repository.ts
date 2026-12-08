import aiConversation from "./schema";
import aiMessage from "@/modules/ai_message/schema";

const conversationQuery = {
  id: aiConversation.id,
  projectId: aiConversation.project_id,
  findingId: aiConversation.finding_id,
  title: aiConversation.title,
  createdAt: aiConversation.created_at,
  updatedAt: aiConversation.updated_at,
};

const messageQuery = {
  id: aiMessage.id,
  conversationId: aiMessage.conversation_id,
  role: aiMessage.role,
  content: aiMessage.content,
  createdAt: aiMessage.created_at,
};

export default { conversationQuery, messageQuery };
