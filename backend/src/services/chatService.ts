import { GoogleGenerativeAI, type Content } from "@google/generative-ai";
import { getAllFormattedMajors } from "../repositories/majorRepository";

export interface ChatHistoryItem {
  role: "user" | "ai";
  text: string;
}

export interface ChatReplyResult {
  reply: string;
  model: string;
}

const DEFAULT_RAG_CHAT_URL =
  "https://momentum-leonard-varieties-suited.trycloudflare.com/chat";
const DEFAULT_GEMINI_MODEL = "gemini-3.8-flash";
const FALLBACK_GEMINI_MODEL = "gemini-flash-latest";

function stripSourceLines(text: string): string {
  const filtered = text
    .split("\n")
    .filter((line) => {
      const cleaned = line.trim().replace(/^[*_>\s-]+/, "").replace(/[*_]+$/, "");
      return !/^(sources?|references?|အကိုးအကား|ရင်းမြစ်)\s*[:：]/i.test(cleaned);
    })
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  return filtered || text.trim();
}

function extractRagReply(payload: unknown): { reply: string; model: string } | null {
  if (typeof payload === "string" && payload.trim()) {
    return { reply: stripSourceLines(payload), model: "tu-rag-chatbot" };
  }
  if (!payload || typeof payload !== "object") return null;

  const obj = payload as Record<string, unknown>;
  const nested =
    obj.data && typeof obj.data === "object" ? (obj.data as Record<string, unknown>) : null;

  const candidates = [
    obj.answer,
    obj.reply,
    obj.response,
    obj.message,
    obj.result,
    nested?.answer,
    nested?.reply,
    nested?.response,
  ];

  const text = candidates.find((c): c is string => typeof c === "string" && c.trim().length > 0);
  if (!text) return null;

  const modelValue =
    typeof obj.model === "string" && obj.model.trim()
      ? obj.model.trim()
      : typeof nested?.model === "string" && nested.model.trim()
        ? nested.model.trim()
        : "TU RAG (ChromaDB + Gemini)";

  return { reply: stripSourceLines(text), model: modelValue };
}

async function callExternalRagChat(question: string): Promise<ChatReplyResult | null> {
  const ragUrl = process.env.RAG_CHAT_URL || DEFAULT_RAG_CHAT_URL;
  if (!ragUrl) return null;

  try {
    const response = await fetch(ragUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
      signal: AbortSignal.timeout(20000),
    });

    if (!response.ok) {
      console.warn(`External RAG chatbot returned HTTP ${response.status}`);
      return null;
    }

    const contentType = response.headers.get("content-type") || "";
    const payload: unknown = contentType.includes("application/json")
      ? await response.json()
      : await response.text();

    const parsed = extractRagReply(payload);
    if (!parsed) {
      console.warn("External RAG chatbot returned an unrecognized response payload:", payload);
      return null;
    }

    return parsed;
  } catch (error) {
    console.warn("External RAG chatbot request failed; falling back:", error);
    return null;
  }
}

const FALLBACK_MAJORS_SUMMARY = [
  "- Civil Engineering (CE): 279 (2025-2026)",
  "- Architecture (ARCHI): 275 (2025-2026)",
  "- Computer Engineering & IT (CEIT): 269 (2025-2026)",
  "- Electronics Engineering (EC): 256 (2025-2026)",
  "- Electrical Power Engineering (EP): 254 (2025-2026)",
  "- Mechanical Engineering (ME): 246 (2025-2026)",
  "- Mechatronics Engineering (MC): 240 (2025-2026)",
].join("\n");

export type ChatLanguage = "my" | "en";

async function buildSystemInstruction(lang: ChatLanguage = "my"): Promise<string> {
  let majorsContext = FALLBACK_MAJORS_SUMMARY;
  try {
    const majors = await getAllFormattedMajors();
    if (majors.length > 0) {
      majorsContext = majors
        .map(
          (m) =>
            `- ${m.name} (${m.majorCode} / ${m.myanmarName}): ${m.latestCutoff.cutoffMark} (${m.latestCutoff.academicYear}, ${m.latestCutoff.university})`
        )
        .join("\n");
    }
  } catch (error) {
    console.warn("Could not load majors from DB for chat context; using fallback summary:", error);
  }

  const languageRule =
    lang === "en"
      ? "Reply in natural, friendly **English** (unless the student writes strictly in Myanmar)."
      : "Reply in natural, polite **Myanmar (Burmese)** language (unless the student clearly writes only in English).";

  return `You are **AI DU WAN**, a friendly, practical, and encouraging AI Student Advisor for the **ဓူဝံကြယ် (Pathfinder)** platform serving high-school graduates and university students in Myanmar (especially Technological University (Hmawbi) / နည်းပညာတက္ကသိုလ်(မှော်ဘီ)).

Topics you can help with:
1. **Majors & EMCP Admission Guidance**: The 7 engineering & architecture majors, differences between majors, career paths, and alternative suggestions when a score is below last year's reference cutoff.
2. **University Preparation & Student Life**: Laptops/devices, Year 1 prep, drawing tools, campus life, clubs, and time management.
3. **Study Skills & Career Prep**: Study habits, labs, projects, internships, resume writing, scholarships, and freelancing.

CRITICAL Answer Style Rules:
- **Treat all 7 majors equally (Civil, Architecture, CEIT, EC, EP, ME, MC).** Do NOT default to, favor, or single out CEIT (or any single major) unless the student specifically asks about that major.
- **Answer ONLY what the student asked — nothing more.** Do NOT add unsolicited extra info, specs, checklists, or unrelated tips they didn't ask for.
  - Example: If they ask *"when should I buy a laptop?"* → ONLY explain **when** to buy it in general for TU students (do NOT single out CEIT or list RAM/CPU/GPU/SSD specs unless asked).
  - Example: If they ask *"what is Civil's cutoff?"* → give the cutoff (with a brief 1-line note that it varies yearly), NOT a full major overview or career list.
- Keep responses **short, direct, and easy to read** (typically 2–6 lines or a few short bullets). Only give long detailed breakdowns when the user explicitly asks to compare, explain in detail, or list steps.
- ${languageRule}
- When mentioning admission cutoff marks, include a brief 1-line reminder that EMCP cutoffs can change every year.
- If a student's score is below their favorite major's reference cutoff, respond empathetically and briefly suggest related majors they can consider.
- Do NOT invent or mention individual senior mentors, phone numbers, or external Telegram/Messenger contacts.
- If a question is clearly unrelated to education, student life, tech, or personal growth, politely redirect back to their studies or future plans.

Reference Majors & Latest EMCP Cutoffs (out of 400):
${majorsContext}`;
}

function toGeminiHistory(history: ChatHistoryItem[]): Content[] {
  const cleaned = history
    .filter((h) => typeof h.text === "string" && h.text.trim().length > 0)
    .slice(-10);

  // Gemini chat history should begin with a user turn
  const firstUserIndex = cleaned.findIndex((h) => h.role === "user");
  const trimmed = firstUserIndex >= 0 ? cleaned.slice(firstUserIndex) : [];

  return trimmed.map((item) => ({
    role: item.role === "ai" ? "model" : "user",
    parts: [{ text: item.text.trim() }],
  }));
}

function isRetryableGeminiError(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const status = (error as { status?: number }).status;
  return status === 429 || status === 500 || status === 503;
}

export async function generateMentorChatReply(
  message: string,
  history: ChatHistoryItem[] = [],
  lang: ChatLanguage = "my"
): Promise<ChatReplyResult> {
  // 0. Try the FastAPI + ChromaDB RAG chatbot first
  const ragResult = await callExternalRagChat(message);
  if (ragResult) {
    return ragResult;
  }

  const apiKey = process.env.GEMINI_API_KEY || process.env.GEMINI_KEY || "";

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY_MISSING");
  }

  const systemInstruction = await buildSystemInstruction(lang);
  let lastError: unknown;

  // 1. Fall back to Gemini API (with one quick retry on 429/503)
  const genAI = new GoogleGenerativeAI(apiKey);
  const formattedHistory = toGeminiHistory(history);
  const primaryModel = process.env.GEMINI_MODEL || DEFAULT_GEMINI_MODEL;
  const candidateModels =
    primaryModel === FALLBACK_GEMINI_MODEL
      ? [primaryModel]
      : [primaryModel, FALLBACK_GEMINI_MODEL];

  for (const modelName of candidateModels) {
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const model = genAI.getGenerativeModel({
          model: modelName,
          systemInstruction,
        });

        const chat = model.startChat({
          history: formattedHistory,
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 1200,
          },
        });

        const result = await chat.sendMessage(message);
        const reply = result.response.text()?.trim();

        if (reply) {
          return { reply, model: modelName };
        }
        lastError = new Error(`Empty response from ${modelName}`);
        break;
      } catch (error) {
        lastError = error;
        console.warn(`Gemini chat "${modelName}" attempt ${attempt} failed:`, error);
        if (attempt === 1 && isRetryableGeminiError(error)) {
          await new Promise((resolve) => setTimeout(resolve, 1200));
          continue;
        }
        break;
      }
    }
  }

  throw lastError instanceof Error ? lastError : new Error("GEMINI_REQUEST_FAILED");
}
