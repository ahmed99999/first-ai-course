import OpenAI from "openai";

const openAIApiKey = process.env.OPENAI_API_KEY;

if (!openAIApiKey) {
  throw new Error("OPENAI_API_KEY is required to start the server");
}

export const openAIClient = new OpenAI({
  apiKey: openAIApiKey,
});
