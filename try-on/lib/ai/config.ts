import { gateway } from "@ai-sdk/gateway";

export const aiGateway = gateway({
  baseURL: process.env.AI_GATEWAY_URL || "https://api.vercel.ai",
});

export const tryOnModel = process.env.AI_MODEL || "openai/dall-e-3";
