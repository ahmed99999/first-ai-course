import { openAIClient } from "../clients/openAI.client";
import type { ChatResponse, SendChatMessageRequest } from "../models/chat.model";
import { conversationRepository } from "../repositories/conversation.repository";

const DEFAULT_CHAT_MODEL = "gpt-4.1-mini";

class ChatService {
  async handleMessage({ conversationId, message }: SendChatMessageRequest): Promise<ChatResponse> {
    const currentConversationId = conversationId ?? crypto.randomUUID();
    const previousResponseId = conversationRepository.getLastResponseId(currentConversationId);

    const response = await openAIClient.responses.create({
      model: process.env.OPENAI_MODEL ?? DEFAULT_CHAT_MODEL,
      input: message,
      previous_response_id: previousResponseId,
    });

    conversationRepository.setLastResponseId(currentConversationId, response.id);

    return {
      conversationId: currentConversationId,
      message: response.output_text,
      responseId: response.id,
    };
  }
}

export const chatService = new ChatService();
