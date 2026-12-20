import type { Request, Response } from "express";
import {
  generateMentorChatReply,
  type ChatHistoryItem,
  type ChatLanguage,
} from "../services/chatService";

export async function postMentorChat(req: Request, res: Response): Promise<void> {
  try {
    const { message, history, lang } = (req.body ?? {}) as {
      message?: unknown;
      history?: unknown;
      lang?: unknown;
    };

    if (typeof message !== "string" || message.trim().length === 0) {
      res.status(400).json({
        success: false,
        error: "message must be a non-empty string",
      });
      return;
    }

    if (message.length > 2000) {
      res.status(400).json({
        success: false,
        error: "message is too long (max 2000 characters)",
      });
      return;
    }

    const sanitizedHistory: ChatHistoryItem[] = Array.isArray(history)
      ? history
          .filter(
            (item): item is ChatHistoryItem =>
              typeof item === "object" &&
              item !== null &&
              (item.role === "user" || item.role === "ai") &&
              typeof item.text === "string"
          )
          .slice(-10)
      : [];

    const preferredLang: ChatLanguage = lang === "en" ? "en" : "my";

    const result = await generateMentorChatReply(
      message.trim(),
      sanitizedHistory,
      preferredLang
    );

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    const errMessage = error instanceof Error ? error.message : "";
    if (errMessage === "GEMINI_API_KEY_MISSING") {
      res.status(503).json({
        success: false,
        error: "GEMINI_API_KEY is not configured on the server",
      });
      return;
    }

    console.error("Error in postMentorChat controller:", error);
    res.status(502).json({
      success: false,
      error: "Failed to get response from Gemini API",
    });
  }
}
