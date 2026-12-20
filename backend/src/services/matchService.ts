import { GoogleGenerativeAI } from "@google/generative-ai";
import OpenAI from "openai";
import { Groq } from "groq-sdk";
import {
  DEFAULT_ACADEMIC_YEAR,
  DEFAULT_UNIVERSITY,
  getAllFormattedMajors,
} from "../repositories/majorRepository";

export type AdmissionStatus = "SAFE" | "BORDERLINE" | "STRETCH";

export const SAFE_MARGIN = 5;
export const BORDERLINE_MARGIN = 10;

export const RELATED_MAJORS: Record<string, string[]> = {
  CE: ["ME", "ARCHI", "EP", "MC"],
  ARCHI: ["CE", "ME", "CEIT"],
  CEIT: ["EC", "MC", "EP"],
  EC: ["MC", "EP", "CEIT"],
  EP: ["MC", "ME", "EC"],
  ME: ["MC", "EP", "CE"],
  MC: ["ME", "EC", "EP"],
};

export interface AlternativeGuidanceMajor {
  majorCode: string;
  name: string;
  myanmarName: string;
  cutoffMark: number;
  scoreDiff: number;
  admissionStatus: AdmissionStatus;
  sameCategory: boolean;
}

export interface AlternativeGuidance {
  hasMissedInterest: boolean;
  missedMajors: {
    majorCode: string;
    name: string;
    myanmarName: string;
    cutoffMark: number;
    scoreDiff: number;
  }[];
  suggestedAlternatives: AlternativeGuidanceMajor[];
  message: string;
}

interface EvaluatedMajor {
  majorCode: string;
  name: string;
  myanmarName: string;
  category: string;
  isEligible: boolean;
  isRecommended: boolean;
  admissionStatus: AdmissionStatus;
  scoreDiff: number;
  latestCutoff: {
    academicYear: string;
    cutoffMark: number;
  };
}

export function buildAlternativeGuidance(
  totalScore: number,
  matches: EvaluatedMajor[],
  referenceYear: string
): AlternativeGuidance {
  const missed = matches
    .filter((m) => m.isRecommended && m.admissionStatus === "STRETCH")
    .sort((a, b) => b.latestCutoff.cutoffMark - a.latestCutoff.cutoffMark);

  if (missed.length === 0) {
    return {
      hasMissedInterest: false,
      missedMajors: [],
      suggestedAlternatives: [],
      message: "",
    };
  }

  const eligiblePool = matches.filter((m) => m.admissionStatus !== "STRETCH");
  const pickedCodes = new Set<string>();
  const suggested: AlternativeGuidanceMajor[] = [];

  const pushIfEligible = (candidate: EvaluatedMajor, sameCategory: boolean) => {
    if (pickedCodes.has(candidate.majorCode) || suggested.length >= 2) return;
    pickedCodes.add(candidate.majorCode);
    suggested.push({
      majorCode: candidate.majorCode,
      name: candidate.name,
      myanmarName: candidate.myanmarName,
      cutoffMark: candidate.latestCutoff.cutoffMark,
      scoreDiff: candidate.scoreDiff,
      admissionStatus: candidate.admissionStatus,
      sameCategory,
    });
  };

  // 1) Prioritize eligible majors in the exact same interest category
  for (const m of eligiblePool
    .filter((c) => c.isRecommended)
    .sort((a, b) => b.latestCutoff.cutoffMark - a.latestCutoff.cutoffMark)) {
    pushIfEligible(m, true);
  }

  // 2) Next, look at domain-related majors for each missed interest major
  for (const missedMajor of missed) {
    const relatedCodes = RELATED_MAJORS[missedMajor.majorCode] ?? [];
    for (const code of relatedCodes) {
      const candidate = eligiblePool.find((c) => c.majorCode === code);
      if (candidate) {
        pushIfEligible(candidate, candidate.isRecommended);
      }
    }
  }

  // 3) Finally, any remaining eligible majors (closest cutoff first)
  for (const m of eligiblePool.sort((a, b) => b.latestCutoff.cutoffMark - a.latestCutoff.cutoffMark)) {
    pushIfEligible(m, m.isRecommended);
  }

  const missedNames = missed
    .map((m) => `${m.myanmarName} (${m.majorCode} — ${m.latestCutoff.cutoffMark})`)
    .join("၊ ");
  const highestMissed = missed[0]!;
  const gap = Math.abs(highestMissed.scoreDiff);

  let message = "";
  if (suggested.length > 0) {
    const altNames = suggested
      .map((s) => `${s.myanmarName} (${s.majorCode} — ${s.cutoffMark})`)
      .join("၊ ");
    message = `သင်သည် ${missedNames} ကို ဝါသနာပါသော်လည်း ယခု EMCP ရမှတ် (${totalScore}) သည် ${referenceYear} ပညာသင်နှစ် ဝင်ခွင့်အမှတ်ထက် ${gap} မှတ်အထိ နိမ့်နေပါသည်။ ဒါပေမယ့် အလားတူ သင်နှင့် ကိုက်ညီမှုရှိနိုင်မည့် မေဂျာအဖြစ် ${altNames} ကို ရွေးချယ်လေ့လာနိုင်ပါသည်။`;
  } else {
    const closest = [...matches].sort(
      (a, b) => a.latestCutoff.cutoffMark - b.latestCutoff.cutoffMark
    )[0];
    if (closest) {
      message = `သင်သည် ${missedNames} ကို ဝါသနာပါသော်လည်း ယခု EMCP ရမှတ် (${totalScore}) သည် ${referenceYear} ပညာသင်နှစ် ဝင်ခွင့်အမှတ်များအောက် နိမ့်နေပါသည်။ လက်ရှိတွင် အနီးစပ်ဆုံး ရွေးချယ်နိုင်မည့် မေဂျာမှာ ${closest.myanmarName} (${closest.majorCode} — ${closest.latestCutoff.cutoffMark}) ဖြစ်ပြီး နှစ်စဉ် ဝင်ခွင့်အမှတ် အပြောင်းအလဲရှိနိုင်သလို အခြားတက္ကသိုလ်/ကျောင်းခွဲများကိုလည်း ထည့်သွင်းစဉ်းစားနိုင်ပါသည်။`;
    } else {
      message = `သင်သည် ${missedNames} ကို ဝါသနာပါသော်လည်း ယခု EMCP ရမှတ် (${totalScore}) သည် ${referenceYear} ပညာသင်နှစ် ဝင်ခွင့်အမှတ်များအောက် နိမ့်နေပါသည်။ နှစ်စဉ် ဝင်ခွင့်အမှတ် အပြောင်းအလဲရှိနိုင်သဖြင့် အခြားရွေးချယ်စရာများကိုလည်း ထည့်သွင်းစဉ်းစားပါ။`;
    }
  }

  return {
    hasMissedInterest: true,
    missedMajors: missed.map((m) => ({
      majorCode: m.majorCode,
      name: m.name,
      myanmarName: m.myanmarName,
      cutoffMark: m.latestCutoff.cutoffMark,
      scoreDiff: m.scoreDiff,
    })),
    suggestedAlternatives: suggested,
    message,
  };
}

export function evaluateAdmissionStatus(
  totalScore: number,
  referenceCutoff: number
): { admissionStatus: AdmissionStatus; scoreDiff: number; isEligible: boolean } {
  const scoreDiff = totalScore - referenceCutoff;
  if (scoreDiff >= SAFE_MARGIN) {
    return { admissionStatus: "SAFE", scoreDiff, isEligible: true };
  }
  if (scoreDiff >= -BORDERLINE_MARGIN) {
    return { admissionStatus: "BORDERLINE", scoreDiff, isEligible: true };
  }
  return { admissionStatus: "STRETCH", scoreDiff, isEligible: false };
}

export interface QuizScores {
  TECH: number;
  INFRASTRUCTURE: number;
  ENERGY: number;
  ARCHITECTURE?: number;
  [key: string]: number | undefined;
}

const apiKey = process.env.GEMINI_API_KEY || process.env.GEMINI_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);
const geminiModelName = process.env.GEMINI_MODEL || "gemini-3.8-flash";
const model = genAI.getGenerativeModel({ model: geminiModelName });

const hfToken = process.env.HF_TOKEN || "";
const openai = hfToken
  ? new OpenAI({
      baseURL: "https://router.huggingface.co/api/router/v1",
      apiKey: hfToken,
    })
  : null;

const groqApiKey = process.env.GROQ_API_KEY || "";
const groq = groqApiKey
  ? new Groq({
      apiKey: groqApiKey,
    })
  : null;

export async function calculateMatch(totalScore: number, quizScores: QuizScores) {
  const majors = await getAllFormattedMajors();

  // ၁။ အများဆုံး ဝါသနာ (Top Category) ကို ရှာမည်
  const scoreKeys = Object.keys(quizScores);
  if (scoreKeys.length === 0) {
    throw new Error("quizScores must not be empty");
  }
  const rawTopCategory = scoreKeys.reduce((a, b) =>
    (quizScores[a] ?? 0) > (quizScores[b] ?? 0) ? a : b
  );

  const categoryMap: { [key: string]: string } = {
    "TECH": "Tech & Electronics",
    "INFRASTRUCTURE": "Infrastructure",
    "ARCHITECTURE": "Architecture",
    "ENERGY": "Process & Energy"
  };

  const topCategory = categoryMap[rawTopCategory] || rawTopCategory;

  // ၃။ Logic တွက်ချက်မည် (နှစ်စဉ်ပြောင်းလဲနိုင်သဖြင့် SAFE / BORDERLINE / STRETCH ၃ ဆင့် ခွဲခြားမည်)
  const matches = majors.map((major) => {
    const { admissionStatus, scoreDiff, isEligible } = evaluateAdmissionStatus(
      totalScore,
      major.latestCutoff.cutoffMark
    );
    const isRecommended = major.category === topCategory;

    return {
      ...major,
      isEligible,
      isRecommended,
      admissionStatus,
      scoreDiff,
    };
  });

  const referenceYear = majors[0]?.latestCutoff.academicYear ?? DEFAULT_ACADEMIC_YEAR;
  const university = majors[0]?.latestCutoff.university ?? DEFAULT_UNIVERSITY;

  const topMatches = matches.filter((m) => m.isEligible && m.isRecommended);
  const otherEligible = matches.filter((m) => m.isEligible && !m.isRecommended);
  const ineligible = matches.filter((m) => !m.isEligible);

  const alternativeGuidance = buildAlternativeGuidance(totalScore, matches, referenceYear);

  // Generate AI Insight
  let aiInsight = "";
  const topMatchesNames = topMatches.map((m) => m.myanmarName || m.name).join(", ");
  const missedNamesForPrompt = alternativeGuidance.missedMajors
    .map((m) => `${m.name} (cutoff ${m.cutoffMark})`)
    .join(", ");
  const alternativeNamesForPrompt = alternativeGuidance.suggestedAlternatives
    .map((m) => `${m.name} (cutoff ${m.cutoffMark}, ${m.admissionStatus})`)
    .join(", ");

  const prompt = `You are a friendly and encouraging Senior Campus Guide welcoming a University Freshman.
The student has completed an academic assessment.

Student's Score Details:

- Total Score (EMCP, out of 400): ${totalScore}
- Reference Year: ${referenceYear}
- Student's Top Interest Category: ${topCategory}
- Student's Top Match Majors: ${topMatchesNames || "None directly eligible yet"}
${alternativeGuidance.hasMissedInterest ? `- Preferred Major(s) Currently Below Reference Cutoff: ${missedNamesForPrompt}\n- Similar Recommended Alternative(s): ${alternativeNamesForPrompt || "Closest options based on future yearly cutoff changes"}` : ""}

Write a short, professional, and encouraging guide message for the student.
Rules:

1. Write in ENGLISH language ONLY.
2. Keep it to 3-4 sentences.
3. Be friendly and welcoming, like a helpful Senior/Mentor.
4. Use appropriate emojis like 🥳, 🚀, 🎓, or 💡.
5. ${alternativeGuidance.hasMissedInterest ? "Empathetically acknowledge that their score is currently lower than last year's cutoff for their preferred major(s), and encourage them to explore the similar recommended alternative(s) while reminding them cutoffs can shift each year." : "Focus on the student's top interest and potential career path."}`;

  // 1. Try Groq first
  if (groq && groqApiKey) {
    try {
      console.log("Attempting Groq API call...");
      const chatCompletion = await groq.chat.completions.create({
        messages: [
          { role: "system", content: "You are a friendly and encouraging Senior Campus Guide welcoming a University Freshman. Respond in English only." },
          { role: "user", content: prompt }
        ],
        model: "llama-3.3-70b-versatile",
        temperature: 0.7,
        max_tokens: 1024,
      });
      const responseText = chatCompletion.choices[0]?.message?.content?.trim();
      if (responseText) {
        aiInsight = responseText;
        console.log("Groq API status: SUCCESS");
        console.log("Groq API call succeeded.");
      }
    } catch (error) {
      console.log("Groq API status: FAILED", error);
      console.error("Groq API Error:", error);
    }
  }

  // 2. Try Hugging Face second
  if (!aiInsight && openai && hfToken) {
    try {
      console.log("Attempting Hugging Face API call...");
      const completion = await openai.chat.completions.create({
        model: "mistralai/Mistral-Nemo-12B-Instruct-v1",
        messages: [
          { role: "system", content: "You are a friendly and encouraging Senior Campus Guide welcoming a University Freshman. Respond in English only." },
          { role: "user", content: prompt }
        ],
        max_tokens: 1024,
        temperature: 0.7,
      });
      const responseText = completion.choices[0]?.message?.content?.trim();
      if (responseText) {
        aiInsight = responseText;
        console.log("Hugging Face API call succeeded.");
      }
    } catch (error) {
      console.error("Hugging Face API Error:", error);
    }
  }

  // 3. Fall back to Gemini if others failed or were not configured
  if (!aiInsight && apiKey) {
    try {
      console.log("Attempting Gemini API call...");
      let attempts = 0;
      const maxAttempts = 2;
      while (attempts < maxAttempts) {
        try {
          attempts++;
          const aiResult = await model.generateContent(prompt);
          const response = await aiResult.response;
          const responseText = response.text()?.trim();
          if (responseText) {
            aiInsight = responseText;
            console.log("Gemini API call succeeded.");
            break;
          }
        } catch (error: any) {
          console.warn(`Gemini AI API Attempt ${attempts} Failed:`, error.message || error);
          if (error.status === 429 && attempts < maxAttempts) {
            let delayMs = 2000;
            const retryInfo = error.errorDetails?.find(
              (d: any) => d["@type"] === "type.googleapis.com/google.rpc.RetryInfo"
            );
            if (retryInfo && typeof retryInfo.retryDelay === "string") {
              const seconds = parseFloat(retryInfo.retryDelay);
              if (!isNaN(seconds)) {
                delayMs = seconds * 1000;
              }
            }
            console.log(`Rate limited (429). Retrying after ${delayMs}ms...`);
            await new Promise((resolve) => setTimeout(resolve, delayMs));
          } else {
            throw error;
          }
        }
      }
    } catch (error) {
      console.error("Gemini AI API Error:", error);
    }
  }

  // Fallback to static templates if AI generation failed or apiKey is missing
  if (!aiInsight) {
    if (alternativeGuidance.hasMissedInterest) {
      aiInsight = "မင်္ဂလာပါ! အင်ဂျင်နီယာလမ်းကြောင်းမှာ ရွေးချယ်စရာတစ်ခုတည်းမဟုတ်ဘဲ သင့်ဝါသနာနဲ့ ဆက်စပ်တဲ့ နယ်ပယ်တွေကနေလည်း အောင်မြင်စွာ လျှောက်လှမ်းနိုင်ပါတယ်။ အောက်မှာ ဖော်ပြထားတဲ့ အကြံပြုမေဂျာတွေကို လေ့လာကြည့်ပြီး ယုံကြည်မှုအပြည့်နဲ့ ဆက်လက်ကြိုးစားပါ! 💡";
    } else if (rawTopCategory === "TECH") {
      aiInsight = "မင်္ဂလာပါ! သင့်ရဲ့ ရလဒ်အရ သင်ဟာ နည်းပညာနဲ့ တီထွင်ဖန်တီးမှုတွေမှာ စိတ်အားထက်သန်သူတစ်ယောက် ဖြစ်ပါတယ်။ ဉာဏ်ရည်တု၊ ဆော့ဖ်ဝဲလ်အင်ဂျင်နီယာ ဒါမှမဟုတ် စက်ရုပ်နည်းပညာတွေဟာ သင့်အတွက် စိန်ခေါ်မှုအသစ်တွေနဲ့ ပြည့်နှက်နေတဲ့ အနာဂတ်ကောင်းတစ်ခု ဖြစ်စေမှာ သေချာပါတယ်။ ဆက်လက်ကြိုးစားပါ! 🚀";
    } else if (rawTopCategory === "ARCHITECTURE") {
      aiInsight = "မင်္ဂလာပါ! သင့်ရဲ့ မသိစိတ်ရွေးချယ်မှုတွေအရ အမြင်အာရုံဆိုင်ရာ အလှအပ၊ အချိုးအစားနဲ့ စိတ်ကူးသစ်တွေကို ပုံဖော်ရတာကို နှစ်သက်သူတစ်ယောက် ဖြစ်ပါတယ်။ ဗိသုကာပညာနဲ့ ဒီဇိုင်းဆိုင်ရာ နယ်ပယ်တွေမှာ သင့်ရဲ့ ဖန်တီးနိုင်စွမ်းက ထူးချွန်လာမှာ သေချာပါတယ်။ ဆက်လက်ကြိုးစားပါ! 🏛️";
    } else if (rawTopCategory === "INFRASTRUCTURE") {
      aiInsight = "မင်္ဂလာပါ! သင့်ရဲ့ ရလဒ်အရ မြို့ပြတည်ဆောက်ရေး၊ အဆောက်အဦးပုံစံထုတ်လုပ်ရေးနဲ့ အခြေခံအဆောက်အအုံတွေ ဖန်တီးရာမှာ စိတ်ဝင်စားသူတစ်ယောက် ဖြစ်ပါတယ်။ အနာဂတ်မြို့ပြတွေကို ပုံဖော်ပေးမယ့် သင့်ရဲ့ စွမ်းရည်တွေကို အကောင်းဆုံးအသုံးချပြီး နိုင်ငံတော်ဖွံ့ဖြိုးတိုးတက်ရေးမှာ ပါဝင်လိုက်ပါ။ ဆက်လက်ကြိုးစားပါ! 🏗️";
    } else if (rawTopCategory === "ENERGY") {
      aiInsight = "မင်္ဂလာပါ! သင့်ရဲ့ ရလဒ်အရ စွမ်းအင်သစ်တွေ ထုတ်လုပ်ရေး၊ ရေနံနဲ့ ပါဝါဖြန့်ဖြူးရေးစနစ်တွေအပေါ် စိတ်ဝင်စားမှု အလွန်မြင့်မားနေပါတယ်။ သဘာဝစွမ်းအင်နဲ့ လျှပ်စစ်ပါဝါကဏ္ဍတွေဟာ အနာဂတ်ကမ္ဘာအတွက် အဓိကကျတဲ့အတွက် ဒီပညာရပ်မှာ သင်ထူးချွန်အောင်မြင်မှာ သေချာပါတယ်။ ဆက်လက်ကြိုးစားပါ! 💡";
    } else {
      aiInsight = "မင်္ဂလာပါ! သင့်ရဲ့ ဖြေဆိုမှုတွေအရ သတ်မှတ်ထားတဲ့ မေဂျာတစ်ခုစီတိုင်းမှာ ထူးချွန်နိုင်စွမ်းရှိတဲ့ အရည်အချင်းတွေကို တွေ့မြင်ရပါတယ်။ သင့်ရဲ့ အားသာချက်တွေကို ပိုမိုဖွံ့ဖြိုးလာအောင် လေ့လာပြီး အနာဂတ်ခရီးလမ်းကို ယုံကြည်မှုအပြည့်နဲ့ လျှောက်လှမ်းလိုက်ပါ။ ဆက်လက်ကြိုးစားပါ! 🎓";
    }
  }

  return {
    topMatches,
    otherEligible,
    ineligible,
    aiInsight,
    alternativeGuidance,
    referenceYear,
    university,
    margins: {
      safe: SAFE_MARGIN,
      borderline: BORDERLINE_MARGIN,
    },
  };
}
