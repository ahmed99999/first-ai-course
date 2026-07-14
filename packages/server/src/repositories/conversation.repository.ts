class ConversationRepository {
  private conversations: Record<string, string> = {};

  setLastResponseId(conversationId: string, responseId: string): void {
    this.conversations[conversationId] = responseId;
  }

  getLastResponseId(conversationId: string): string | undefined {
    return this.conversations[conversationId];
  }
}

export const conversationRepository = new ConversationRepository();
