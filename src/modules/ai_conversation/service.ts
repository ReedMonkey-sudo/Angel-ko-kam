import env from "@/config/env";
import AiConversationModel from "./model";
import FindingModel from "@/modules/finding/model";
import ProjectModel from "@/modules/project/model";
import { throwErrorOnValidation, throwNotFoundError } from "@/utils/error";
import {
  createConversationValidationSchema,
  addMessageValidationSchema,
  interpretFindingValidationSchema,
  paginationValidationSchema,
} from "./validators";

const validateProjectOwnership = async (projectId: number, ownerId: number) => {
  const project = await ProjectModel.find({ id: projectId });
  if (!project) throwNotFoundError("Project");
  if ((project as any).ownerId !== ownerId) throwErrorOnValidation("Access denied");
};

const validateConversation = async (conversationId: number, ownerId: number) => {
  const conversation = await AiConversationModel.getById(conversationId);
  if (!conversation) throwNotFoundError("AI conversation");
  await validateProjectOwnership(conversation.projectId, ownerId);
  return conversation;
};

const create = async (input: unknown, ownerId: number) => {
  const parsed = createConversationValidationSchema.safeParse(input);
  if (!parsed.success) throwErrorOnValidation(parsed.error);
  await validateProjectOwnership(parsed.data!.project_id, ownerId);
  if (parsed.data!.finding_id) {
    const finding = await FindingModel.getById(parsed.data!.finding_id);
    if (!finding) throwNotFoundError("Finding");
    if (finding.projectId !== parsed.data!.project_id) throwErrorOnValidation("Finding does not belong to project");
  }
  const title = parsed.data!.title ?? (parsed.data!.finding_id ? `Finding ${parsed.data!.finding_id}` : "Security analysis");
  const conversation = await AiConversationModel.create(parsed.data!.project_id, parsed.data!.finding_id ?? null, title);
  return conversation;
};

const list = async (projectId: number, input: unknown, ownerId: number) => {
  await validateProjectOwnership(projectId, ownerId);
  const parsed = paginationValidationSchema.safeParse(input ?? {});
  if (!parsed.success) throwErrorOnValidation(parsed.error);
  return AiConversationModel.list(projectId, parsed.data!.page, parsed.data!.limit);
};

const get = async (conversationId: number, ownerId: number) => {
  const conversation = await validateConversation(conversationId, ownerId);
  const messages = await AiConversationModel.getMessages(conversationId);
  return { ...conversation, messages };
};

const callOpenRouter = async (systemPrompt: string, messages: Array<{ role: "user" | "assistant"; content: string }>) => {
  if (!env.OPENROUTER_API_KEY) throwErrorOnValidation("OPENROUTER_API_KEY is not configured");
  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${env.OPENROUTER_API_KEY}`,
    },
    body: JSON.stringify({
      model: env.OPENROUTER_MODEL,
      messages: [{ role: "system", content: systemPrompt }, ...messages],
      temperature: 0.2,
    }),
  });
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`OpenRouter request failed (${response.status}): ${text.slice(0, 500)}`);
  }
  const payload = await response.json() as any;
  const content = payload?.choices?.[0]?.message?.content;
  if (typeof content !== "string" || !content.trim()) throw new Error("OpenRouter returned an empty response");
  return content.trim();
};

const interpretFinding = async (input: unknown, ownerId: number) => {
  const parsed = interpretFindingValidationSchema.safeParse(input);
  if (!parsed.success) throwErrorOnValidation(parsed.error);
  const finding = await FindingModel.getById(parsed.data!.finding_id);
  if (!finding) throwNotFoundError("Finding");
  await validateProjectOwnership(finding.projectId, ownerId);

  let conversation;
  if (parsed.data!.conversation_id) {
    conversation = await validateConversation(parsed.data!.conversation_id, ownerId);
    if (conversation.projectId !== finding.projectId) throwErrorOnValidation("Conversation does not belong to finding's project");
  } else {
    conversation = await AiConversationModel.create(finding.projectId, finding.id, `Finding ${finding.id}: ${finding.title}`);
  }

  const userContent = parsed.data!.question?.trim() || "Explain this finding and provide concrete remediation steps.";
  await AiConversationModel.addMessage(conversation.id, "user", userContent);
  const history = await AiConversationModel.getMessages(conversation.id);
  const findingContext = [
    `Title: ${finding.title}`,
    `Severity: ${finding.severity}`,
    `Type: ${finding.type}`,
    `Description: ${finding.description}`,
    finding.evidence ? `Evidence: ${finding.evidence}` : null,
    finding.sourceLocation ? `Source: ${JSON.stringify(finding.sourceLocation)}` : null,
  ].filter(Boolean).join("\n");

  const answer = await callOpenRouter(
    `You are a JavaScript application security expert. Interpret findings accurately, avoid unsupported claims, and provide prioritized remediation with secure code guidance.\n\nFinding context:\n${findingContext}`,
    history.map((message) => ({ role: message.role, content: message.content })),
  );
  await AiConversationModel.addMessage(conversation.id, "assistant", answer);
  return { conversationId: conversation.id, findingId: finding.id, answer };
};

const addMessage = async (conversationId: number, input: unknown, ownerId: number) => {
  await validateConversation(conversationId, ownerId);
  const parsed = addMessageValidationSchema.safeParse(input);
  if (!parsed.success) throwErrorOnValidation(parsed.error);
  await AiConversationModel.addMessage(conversationId, "user", parsed.data!.content);
  const conversation = await AiConversationModel.getById(conversationId);
  const history = await AiConversationModel.getMessages(conversationId);
  const answer = await callOpenRouter(
    "You are a JavaScript application security expert. Give practical, accurate remediation advice and be explicit when context is insufficient.",
    history.map((message) => ({ role: message.role, content: message.content })),
  );
  await AiConversationModel.addMessage(conversationId, "assistant", answer);
  return { conversationId, answer };
};

export default { create, list, get, addMessage, interpretFinding };
