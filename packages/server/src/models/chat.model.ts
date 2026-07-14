import { z } from "zod";

export const chatRoleSchema = z.enum(["system", "user", "assistant"]);

export const chatMessageSchema = z.object({
  role: chatRoleSchema,
  content: z.string().trim().min(1, "Message content is required"),
});

export const sendChatMessageRequestSchema = z.object({
  conversationId: z.string().trim().min(1).optional(),
  message: z.string().trim().min(1, "Message is required").max(8_000),
});

export const chatResponseSchema = z.object({
  conversationId: z.string(),
  message: z.string(),
  responseId: z.string().optional(),
});

export const apiErrorSchema = z.object({
  error: z.object({
    message: z.string(),
    issues: z.unknown().optional(),
  }),
});

export type ChatRole = z.infer<typeof chatRoleSchema>;
export type ChatMessage = z.infer<typeof chatMessageSchema>;
export type SendChatMessageRequest = z.infer<typeof sendChatMessageRequestSchema>;
export type ChatResponse = z.infer<typeof chatResponseSchema>;
export type ApiError = z.infer<typeof apiErrorSchema>;
