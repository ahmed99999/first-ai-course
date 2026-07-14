import { Hono } from "hono";
import type { Context } from "hono";
import { chatResponseSchema, sendChatMessageRequestSchema } from "../models/chat.model";
import { chatService } from "../services/chat.service";

class ChatController {
  readonly routes = new Hono();

  constructor() {
    this.routes.post("/messages", this.handleMessage);
  }

  private handleMessage = async (context: Context) => {
    const body = await context.req.json().catch(() => null);
    const request = sendChatMessageRequestSchema.safeParse(body);

    if (!request.success) {
      return context.json(
        {
          error: {
            message: "Invalid chat message request",
            issues: request.error.flatten(),
          },
        },
        400,
      );
    }

    try {
      const response = await chatService.handleMessage(request.data);
      const payload = chatResponseSchema.parse(response);

      return context.json(payload, 200);
    } catch (error) {
      return context.json(
        {
          error: {
            message: error instanceof Error ? error.message : "Failed to process chat message",
          },
        },
        500,
      );
    }
  };
}

export const chatController = new ChatController();
