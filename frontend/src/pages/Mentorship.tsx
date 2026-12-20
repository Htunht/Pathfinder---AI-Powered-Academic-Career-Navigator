import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import {
  Send,
  Bot,
  User,
  Sparkles,
  RotateCcw,
  Copy,
  Check,
  ArrowDown,
  Compass,
  GraduationCap,
  Building2,
  HardHat,
} from "lucide-react";
import { usePreferences } from "@/contexts/PreferencesContext";

// ─── Types & Config ───────────────────────────────────────────────────────────

interface ChatMessage {
  id: string;
  role: "user" | "ai";
  text: string;
  timestamp: string;
  isFallback?: boolean;
}

interface StarterPrompt {
  label: string;
  prompt: string;
  icon: "civil" | "score" | "it" | "compare";
  tint: string;
}

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";
const MAX_MESSAGE_LENGTH = 2000;

const STARTER_PROMPTS: StarterPrompt[] = [
  {
    label: "Civil (279) နဲ့ ME (246) ကွာခြားချက်",
    prompt: "Civil (279) နဲ့ ME (246) ဘာကွာလဲ? ဝါသနာတူရင် ဘယ်လိုရွေးသင့်လဲ?",
    icon: "civil",
    tint: "bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100/70 hover:border-amber-300",
  },
  {
    label: "EMCP 255 ဆို ဘယ်မေဂျာ ရနိုင်လဲ?",
    prompt: "ငါ့ EMCP ရမှတ် 255 ဆို TU (မှော်ဘီ) မှာ ဘယ်မေဂျာတွေ ရနိုင်မလဲ?",
    icon: "score",
    tint: "bg-green-50 border-green-200 text-green-700 hover:bg-green-100/70 hover:border-green-300",
  },
  {
    label: "Architecture နဲ့ Civil ရွေးချယ်မှု",
    prompt: "Architecture (275) နဲ့ Civil (279) ဘာကွာလဲ? ဘယ်လိုလူမျိုးနဲ့ ပိုကိုက်လဲ?",
    icon: "it",
    tint: "bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100/70 hover:border-blue-300",
  },
  {
    label: "မေဂျာ ၇ ခုလုံး အလုပ်အကိုင်",
    prompt: "TU (မှော်ဘီ) မေဂျာ ၇ ခုလုံး (CE, ARCHI, CEIT, EC, EP, ME, MC) ရဲ့ အဓိက အလုပ်အကိုင်လမ်းကြောင်းတွေ အကျဉ်းချုပ်ပြောပြပါ",
    icon: "compare",
    tint: "bg-purple-50 border-purple-200 text-purple-700 hover:bg-purple-100/70 hover:border-purple-300",
  },
];

const STARTER_PROMPTS_BY_LANG: Record<"my" | "en", StarterPrompt[]> = {
  my: STARTER_PROMPTS,
  en: [
    {
      label: "Civil (279) vs ME (246)",
      prompt: "What is the difference between Civil Engineering (279) and Mechanical Engineering (246)?",
      icon: "civil",
      tint: "bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100/70 hover:border-amber-300",
    },
    {
      label: "Which majors fit EMCP 255?",
      prompt: "With an EMCP score of 255, which majors at TU (Hmawbi) could I consider?",
      icon: "score",
      tint: "bg-green-50 border-green-200 text-green-700 hover:bg-green-100/70 hover:border-green-300",
    },
    {
      label: "Architecture vs Civil",
      prompt: "How do Architecture (275) and Civil Engineering (279) differ? Who fits each best?",
      icon: "it",
      tint: "bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100/70 hover:border-blue-300",
    },
    {
      label: "Careers for all 7 majors",
      prompt: "Give a brief overview of career paths for all 7 TU (Hmawbi) majors (CE, ARCHI, CEIT, EC, EP, ME, MC).",
      icon: "compare",
      tint: "bg-purple-50 border-purple-200 text-purple-700 hover:bg-purple-100/70 hover:border-purple-300",
    },
  ],
};

const QUICK_CHIPS_BY_LANG: Record<"my" | "en", string[]> = {
  my: [
    "Laptop ဘယ်အချိန် ဝယ်သင့်လဲ?",
    "Civil မေဂျာ အကြောင်း",
    "Year 1 ကြိုပြင်ရမယ့်အရာ",
    "245 မှတ်နဲ့ ဘာရနိုင်လဲ?",
  ],
  en: [
    "When should I buy a laptop?",
    "About Civil major",
    "How to prep for Year 1",
    "What fits 245 EMCP marks?",
  ],
};

// ─── Offline Fallback Responses ───────────────────────────────────────────────

const FALLBACK_RESPONSES: Record<string, string> = {
  laptop:
    "နည်းပညာတက္ကသိုလ် ကျောင်းသားအများစုအတွက် **Year 1 Semester 2 (သို့) Year 2 စချိန်** (မေဂျာဆိုင်ရာ software နဲ့ project တွေ စသုံးရချိန်) မှ laptop ဝယ်တာ အသင့်တော်ဆုံးပါ။ Year 1 စစချင်းမှာတော့ အခြေခံဘာသာရပ်တွေပဲ များလို့ အလျင်စလို မဝယ်သေးလည်း အဆင်ပြေပါတယ်။",
  prep:
    "**တက္ကသိုလ် Year 1 မတက်ခင် ကြိုပြင်သင့်တဲ့အရာများ**\n- Engineering Math / Physics အခြေခံနဲ့ English ဖတ်နည်း ပြန်နွှေးထားပါ။\n- Drafting/Drawing tools (T-square, set square, compass) လိုအပ်နိုင်လို့ ကျောင်းစဖွင့်ချိန် department က ညွှန်တဲ့အတိုင်း ဝယ်ပါ။\n- Time management နဲ့ Note-taking habit ကောင်းအောင် လေ့ကျင့်ထားပြီး campus club / workshop တွေမှာ တက်တက်ကြွကြွ ပါဝင်ပါ။",
  study:
    "**လေ့လာနည်းနှင့် GPA ကောင်းအောင်**\n- စာမေးပွဲနီးမှ အလွတ်ကျက်မယ့်အစား အပတ်စဉ် lab/assignment တွေကို နားလည်အောင် လုပ်ပါ။\n- **Pomodoro (25/5)** နဲ့ **Feynman** နည်းလမ်းတွေကို သုံးပြီး သူငယ်ချင်းတွေနဲ့ study group ဖွဲ့လေ့လာပါ။\n- စာအုပ်အပြင် မိမိမေဂျာနဲ့ သက်ဆိုင်တဲ့ mini project / portfolio တွေ စုဆောင်းထားပါ။",
  career:
    "**အလုပ်အကိုင် / Internship / ပညာသင်ဆု**\n- Year 3–4 လောက်ကစပြီး internship, volunteer project နဲ့ online certification တွေ ရှာလုပ်ထားပါ။\n- CV/Resume ကို ရိုးရိုးရှင်းရှင်း ၁–၂ မျက်နှာနဲ့ ကိုယ်လုပ်ခဲ့တဲ့ project ရလဒ်တွေ ပေါ်လွင်အောင် ပြင်ဆင်ပါ။\n- Scholarship အတွက် GPA ကောင်းဖို့အပြင် IELTS/TOEFL နဲ့ recommendation letter တွေ ကြိုပြင်ထားပါ။",
  civil:
    "**Civil Engineering (CE — 2025-2026: 279)** သည် လမ်း၊ တံတား၊ အဆောက်အအုံနှင့် အခြေခံအဆောက်အအုံ တည်ဆောက်ရေးကို အဓိကထားပါသည်။ AutoCAD, Revit နှင့် Structural Analysis အခြေခံများကို ကြိုလေ့လာထားပါ။ ရမှတ်နိမ့်ပါက အလားတူနယ်ပယ်ဖြစ်သည့် **Mechanical Engineering (ME — 246)** ကိုလည်း စဉ်းစားနိုင်ပါသည်။",
  archi:
    "**Architecture (ARCHI — 2025-2026: 275)** သည် ဒီဇိုင်း၊ နေရာလွတ်စီမံခန့်ခွဲမှုနှင့် 3D Modeling (SketchUp, Lumion) တို့ကို ပေါင်းစပ်သင်ယူရသည့် မေဂျာဖြစ်ပါသည်။ Studio project များအတွက် တီထွင်ဖန်တီးနိုင်စွမ်းနှင့် Sketching လေ့ကျင့်ထားပါ။",
  ec:
    "**Electronics Engineering (EC — 2025-2026: 256)** သည် Circuit Design, Embedded Systems, PCB နှင့် Microcontroller (Arduino/ESP32) များကို အဓိကသင်ကြားပါသည်။ Hardware project အသေးလေးများ ကိုယ်တိုင်စမ်းလုပ်ကြည့်ထားပါ။",
  ep:
    "**Electrical Power Engineering (EP — 2025-2026: 254)** သည် လျှပ်စစ်ဓာတ်အား ထုတ်လုပ်/ပို့လွှတ်/ဖြန့်ဖြူးရေးနှင့် ပြန်လည်ပြည့်ဖြိုးမြဲစွမ်းအင် ကဏ္ဍကို အဓိကထားပါသည်။ Safety protocol နှင့် MATLAB/PLC အခြေခံများက အလွန်အသုံးဝင်ပါသည်။",
  me:
    "**Mechanical Engineering (ME — 2025-2026: 246)** သည် စက်ပစ္စည်းဒီဇိုင်း၊ Thermodynamics, Fluid Mechanics နှင့် SolidWorks CAD တို့ကို သင်ကြားပါသည်။ Civil/Architecture ကဲ့သို့ လက်တွေ့တည်ဆောက်မှုကို နှစ်သက်သူများအတွက်လည်း ကောင်းမွန်သော ရွေးချယ်မှုဖြစ်ပါသည်။",
  mc:
    "**Mechatronics Engineering (MC — 2025-2026: 240)** သည် စက်မှု၊ အီလက်ထရောနစ်နှင့် ပရိုဂရမ်မင်းကို ပေါင်းစပ်ထားသည့် စက်ရုပ်နည်းပညာနှင့် Automation (PLC, ROS, Python) မေဂျာဖြစ်ပါသည်။",
  it:
    "**Computer Engineering & IT (CEIT — 2025-2026: 269)** သည် Software Development, Data Structures, Databases, Networking နှင့် Cybersecurity တို့ကို သင်ယူရပါသည်။ Python/C++, Git/GitHub နှင့် ကိုယ်ပိုင် mini project များ စတင်ရေးသားထားပါ။",
  hello:
    "မင်္ဂလာပါ! 👋 ကျွန်တော်က **AI DU WAN** ဖြစ်ပါတယ်။ မေဂျာ ၇ ခု (Civil, Archi, CEIT, EC, EP, ME, MC)၊ EMCP ရမှတ်ခန့်မှန်းချက်နှင့် လေ့လာရေး tips တွေကို မေးမြန်းနိုင်ပါတယ်။ ဘာသိချင်ပါသလဲ?",
  default:
    "မေဂျာအမည် သို့မဟုတ် သင့် EMCP ရမှတ်ကို ဖော်ပြပြီး မေးမြန်းနိုင်ပါတယ်။ ဥပမာ — \"Civil နဲ့ ME ဘာကွာလဲ\" သို့မဟုတ် \"EMCP 255 ဆို ဘယ်မေဂျာ ရနိုင်လဲ\" လို့ မေးကြည့်ပါ!",
};

function getFallbackResponse(input: string): string {
  const lower = input.toLowerCase();
  if (
    lower.includes("laptop") ||
    (lower.includes("computer") && lower.includes("ဝယ်")) ||
    (lower.includes("ကွန်ပျူတာ") && lower.includes("ဝယ်")) ||
    lower.includes("လက်ပ်တော့")
  ) return FALLBACK_RESPONSES.laptop;
  if (lower.includes("year 1") || lower.includes("freshman") || lower.includes("ကြိုပြင်") || lower.includes("ပထမနှစ်")) return FALLBACK_RESPONSES.prep;
  if (lower.includes("study") || lower.includes("gpa") || lower.includes("စာမေးပွဲ") || lower.includes("လေ့လာနည်း")) return FALLBACK_RESPONSES.study;
  if (lower.includes("intern") || lower.includes("scholarship") || lower.includes("ပညာသင်ဆု") || lower.includes("resume") || lower.includes("cv")) return FALLBACK_RESPONSES.career;
  if (lower.includes("civil") || lower.includes("မြို့ပြ") || lower.includes("ဆောက်လုပ်")) return FALLBACK_RESPONSES.civil;
  if (lower.includes("archi") || lower.includes("ဗိသုကာ")) return FALLBACK_RESPONSES.archi;
  if (/\bec\b/.test(lower) || lower.includes("electronics") || lower.includes("circuit")) return FALLBACK_RESPONSES.ec;
  if (/\bep\b/.test(lower) || lower.includes("power") || lower.includes("electric")) return FALLBACK_RESPONSES.ep;
  if (/\bme\b/.test(lower) || lower.includes("mechanic") || lower.includes("solid")) return FALLBACK_RESPONSES.me;
  if (/\bmc\b/.test(lower) || lower.includes("mechatronic") || lower.includes("robot")) return FALLBACK_RESPONSES.mc;
  if (/\bit\b/.test(lower) || lower.includes("ceit") || lower.includes("computer") || lower.includes("web") || lower.includes("coding")) return FALLBACK_RESPONSES.it;
  if (lower.includes("hello") || /\bhi\b/.test(lower) || lower.includes("မင်္ဂလာ")) return FALLBACK_RESPONSES.hello;
  return FALLBACK_RESPONSES.default;
}

function formatTimeNow(): string {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

// ─── Safe Lightweight Markdown Renderer ───────────────────────────────────────

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-black text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 rounded-md bg-slate-100 border border-slate-200 font-mono text-[0.85em] text-slate-800"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

function FormattedMessageText({ text, isUser }: { text: string; isUser: boolean }) {
  if (isUser) {
    return <p className="whitespace-pre-wrap break-words leading-relaxed">{text}</p>;
  }

  const lines = text.split("\n");
  return (
    <div className="space-y-1.5 leading-relaxed break-words">
      {lines.map((rawLine, index) => {
        const line = rawLine.trim();
        if (!line) {
          return <div key={index} className="h-1.5" />;
        }

        const bulletMatch = /^[-*•]\s+(.*)$/.exec(line);
        if (bulletMatch) {
          return (
            <div key={index} className="flex items-start gap-2 pl-1">
              <span className="mt-2 size-1.5 rounded-full bg-green-500 shrink-0" />
              <span>{renderInlineMarkdown(bulletMatch[1])}</span>
            </div>
          );
        }

        const orderedMatch = /^(\d+)[.)]\s+(.*)$/.exec(line);
        if (orderedMatch) {
          return (
            <div key={index} className="flex items-start gap-2 pl-0.5">
              <span className="font-mono text-xs font-black text-green-700 bg-green-50 border border-green-200 rounded-md px-1.5 py-0.5 shrink-0 mt-0.5">
                {orderedMatch[1]}
              </span>
              <span>{renderInlineMarkdown(orderedMatch[2])}</span>
            </div>
          );
        }

        const quoteMatch = /^>\s*(.*)$/.exec(line);
        if (quoteMatch) {
          return (
            <div
              key={index}
              className="border-l-4 border-amber-400 bg-amber-50/80 rounded-r-xl px-3.5 py-2 text-xs sm:text-sm text-amber-900 font-semibold"
            >
              {renderInlineMarkdown(quoteMatch[1])}
            </div>
          );
        }

        const headingMatch = /^#{1,3}\s+(.*)$/.exec(line);
        if (headingMatch) {
          return (
            <p key={index} className="font-black text-slate-900 pt-1">
              {renderInlineMarkdown(headingMatch[1])}
            </p>
          );
        }

        return <p key={index}>{renderInlineMarkdown(line)}</p>;
      })}
    </div>
  );
}

function StarterIcon({ type }: { type: StarterPrompt["icon"] }) {
  switch (type) {
    case "civil":
      return <HardHat className="size-4 shrink-0" />;
    case "score":
      return <GraduationCap className="size-4 shrink-0" />;
    case "it":
      return <Building2 className="size-4 shrink-0" />;
    case "compare":
      return <Compass className="size-4 shrink-0" />;
  }
}

// ─── Framer Motion Variants ───────────────────────────────────────────────────

const msgVariants: Variants = {
  hidden: { opacity: 0, y: 10, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.2 } },
};

// ─── Main Component ───────────────────────────────────────────────────────────

export default function Mentorship() {
  const { t, lang } = usePreferences();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [activeModel, setActiveModel] = useState<string>("gemini-3.8-flash");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showScrollBottom, setShowScrollBottom] = useState(false);

  const starterPrompts = STARTER_PROMPTS_BY_LANG[lang];
  const quickChips = QUICK_CHIPS_BY_LANG[lang];

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const messageIdRef = useRef(0);

  const createMessageId = (suffix: string) => {
    messageIdRef.current += 1;
    return `msg-${messageIdRef.current}-${suffix}`;
  };

  const scrollToBottom = (behavior: ScrollBehavior = "smooth") => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior });
    }
  };

  useEffect(() => {
    if (messages.length > 0 || isTyping) {
      scrollToBottom("smooth");
    }
  }, [messages.length, isTyping]);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    setShowScrollBottom(distanceFromBottom > 120);
  };

  const adjustTextareaHeight = (el: HTMLTextAreaElement) => {
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
  };

  const sendMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isTyping) return;

    const userMsg: ChatMessage = {
      id: createMessageId("user"),
      role: "user",
      text,
      timestamp: formatTimeNow(),
    };
    const nextHistory = messages.slice(-10).map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
    setIsTyping(true);

    let replyText: string;
    let isFallback = false;

    try {
      const response = await fetch(`${API_BASE_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: nextHistory,
          lang,
        }),
      });

      const payload = (await response.json()) as {
        success?: boolean;
        data?: { reply?: string; model?: string };
        error?: string;
      };

      if (response.ok && payload.success && payload.data?.reply) {
        replyText = payload.data.reply;
        if (payload.data.model) {
          setActiveModel(payload.data.model);
        }
      } else {
        console.warn("AI chat API returned error:", payload.error || response.status);
        isFallback = true;
        replyText = getFallbackResponse(text);
      }
    } catch (error) {
      console.error("Failed to reach AI chat endpoint:", error);
      isFallback = true;
      replyText = getFallbackResponse(text);
    }

    const aiMsg: ChatMessage = {
      id: createMessageId("ai"),
      role: "ai",
      text: replyText,
      timestamp: formatTimeNow(),
      isFallback,
    };

    setMessages((prev) => [...prev, aiMsg]);
    setIsTyping(false);
    textareaRef.current?.focus();
  };

  const handleSubmit = () => {
    void sendMessage(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1600);
    } catch (error) {
      console.error("Copy failed:", error);
    }
  };

  const handleNewChat = () => {
    if (isTyping) return;
    setMessages([]);
    setInput("");
    setShowScrollBottom(false);
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.focus();
    }
  };

  const isEmptyState = messages.length === 0;

  return (
    <div className="flex-1 w-full max-w-4xl mx-auto px-4 md:px-6 py-4 md:py-6 flex flex-col">
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="w-full h-[calc(100vh-10rem)] min-h-[520px] max-h-[780px] flex flex-col bg-white border-2 border-slate-200 rounded-3xl shadow-[0_8px_0_#cbd5e1] overflow-hidden"
      >
        {/* ── Header ──────────────────────────────────────────────────────── */}
        <header className="relative z-20 px-4 sm:px-6 py-3.5 bg-white border-b-2 border-slate-100 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 text-white flex items-center justify-center shadow-[0_3px_0_#15803d] shrink-0">
              <Bot className="size-6" strokeWidth={2.4} />
              <span className="absolute -bottom-0.5 -right-0.5 size-3.5 rounded-full bg-green-400 border-2 border-white" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="font-black text-slate-900 text-base sm:text-lg tracking-tight truncate">
                  AI DU WAN
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-black text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full font-mono">
                  <Sparkles className="size-2.5" />
                  {activeModel}
                </span>
              </div>
              <p className="text-[11px] sm:text-xs font-bold text-slate-400 truncate">
                {t.chat.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {!isEmptyState && (
              <button
                type="button"
                onClick={handleNewChat}
                disabled={isTyping}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl border-2 border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 text-xs font-black shadow-[0_2px_0_#e2e8f0] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer disabled:opacity-50"
                title={t.chat.newChatTitle}
              >
                <RotateCcw className="size-3.5" />
                <span className="hidden sm:inline">{t.chat.newChat}</span>
              </button>
            )}
          </div>
        </header>

        {/* ── Messages / Welcome Area ─────────────────────────────────────── */}
        <div className="relative flex-1 min-h-0 overflow-hidden bg-[#F8FAFC]">
          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="h-full overflow-y-auto px-4 sm:px-6 py-5 pb-6 flex flex-col"
          >
            {isEmptyState ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="my-auto flex flex-col items-center text-center max-w-2xl mx-auto py-4 gap-6"
              >
                <div className="w-16 h-16 rounded-3xl bg-green-100 border-2 border-green-300 text-green-600 flex items-center justify-center shadow-[0_5px_0_#86efac]">
                  <Bot className="size-9" strokeWidth={2.2} />
                </div>

                <div className="space-y-2">
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                    {t.chat.welcomeTitle}
                  </h2>
                  <p className="text-xs sm:text-sm font-bold text-slate-500 max-w-md mx-auto leading-relaxed">
                    {t.chat.welcomeDesc}
                  </p>
                </div>

                {/* Starter Prompt Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full text-left">
                  {starterPrompts.map((item) => (
                    <motion.button
                      key={item.label}
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ y: 1 }}
                      onClick={() => void sendMessage(item.prompt)}
                      className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-start gap-3 shadow-[0_3px_0_rgba(15,23,42,0.06)] ${item.tint}`}
                    >
                      <div className="mt-0.5 p-1.5 rounded-xl bg-white/80 border border-current/20">
                        <StarterIcon type={item.icon} />
                      </div>
                      <span className="text-xs sm:text-sm font-black leading-snug">
                        {item.label}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <div className="space-y-5 max-w-3xl w-full mx-auto">
                <AnimatePresence initial={false}>
                  {messages.map((msg) => {
                    const isUser = msg.role === "user";
                    return (
                      <motion.div
                        key={msg.id}
                        variants={msgVariants}
                        initial="hidden"
                        animate="show"
                        className={`flex items-start gap-2.5 ${isUser ? "flex-row-reverse" : "flex-row"}`}
                      >
                        {/* Avatar */}
                        <div
                          className={`shrink-0 w-8 h-8 rounded-xl flex items-center justify-center border-2 mt-0.5 ${
                            isUser
                              ? "bg-green-500 border-green-600 text-white shadow-[0_2px_0_#15803d]"
                              : "bg-white border-slate-200 text-emerald-600 shadow-[0_2px_0_#cbd5e1]"
                          }`}
                        >
                          {isUser ? <User className="size-4" /> : <Bot className="size-4" />}
                        </div>

                        {/* Bubble & Meta */}
                        <div className={`flex flex-col gap-1 max-w-[85%] sm:max-w-[78%] ${isUser ? "items-end" : "items-start"}`}>
                          <div
                            className={`px-4 py-3 rounded-2xl text-sm font-semibold ${
                              isUser
                                ? "bg-green-500 border-2 border-green-600 text-white rounded-tr-sm shadow-[0_3px_0_#15803d]"
                                : "bg-white border-2 border-slate-200 text-slate-700 rounded-tl-sm shadow-[0_3px_0_#e2e8f0]"
                            }`}
                          >
                            <FormattedMessageText text={msg.text} isUser={isUser} />
                          </div>

                          <div className="flex items-center gap-2 px-1 text-[10px] font-bold text-slate-400">
                            <span>{msg.timestamp}</span>
                            {msg.isFallback && (
                              <span className="px-1.5 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-700">
                                {t.chat.fallbackBadge}
                              </span>
                            )}
                            {!isUser && (
                              <button
                                type="button"
                                onClick={() => void handleCopy(msg.id, msg.text)}
                                className="inline-flex items-center gap-1 hover:text-slate-700 transition-colors cursor-pointer"
                                title={t.chat.copy}
                              >
                                {copiedId === msg.id ? (
                                  <>
                                    <Check className="size-3 text-green-600" />
                                    <span className="text-green-600">{t.chat.copied}</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="size-3" />
                                    <span>{t.chat.copy}</span>
                                  </>
                                )}
                              </button>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}

                  {/* Typing Indicator */}
                  {isTyping && (
                    <motion.div
                      key="typing"
                      variants={msgVariants}
                      initial="hidden"
                      animate="show"
                      className="flex items-start gap-2.5"
                    >
                      <div className="shrink-0 w-8 h-8 rounded-xl bg-white border-2 border-slate-200 text-emerald-600 flex items-center justify-center shadow-[0_2px_0_#cbd5e1] mt-0.5">
                        <Bot className="size-4" />
                      </div>
                      <div className="px-4 py-3 rounded-2xl rounded-tl-sm bg-white border-2 border-slate-200 shadow-[0_3px_0_#e2e8f0] flex items-center gap-2.5">
                        <div className="flex items-center gap-1">
                          <span className="size-2 rounded-full bg-green-500 animate-bounce" style={{ animationDelay: "0ms" }} />
                          <span className="size-2 rounded-full bg-green-500 animate-bounce" style={{ animationDelay: "150ms" }} />
                          <span className="size-2 rounded-full bg-green-500 animate-bounce" style={{ animationDelay: "300ms" }} />
                        </div>
                        <span className="text-xs font-bold text-slate-400">
                          {t.chat.thinking}
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>

          {/* Scroll to bottom button */}
          <AnimatePresence>
            {showScrollBottom && !isEmptyState && (
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                onClick={() => scrollToBottom("smooth")}
                className="absolute bottom-3 right-4 sm:right-6 size-9 rounded-full bg-white border-2 border-slate-200 text-slate-600 hover:text-green-600 hover:border-green-400 shadow-[0_3px_0_#cbd5e1] flex items-center justify-center cursor-pointer"
                aria-label={t.chat.scrollBottom}
              >
                <ArrowDown className="size-4" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* ── Composer Footer ─────────────────────────────────────────────── */}
        <footer className="relative z-20 px-4 sm:px-6 pt-3 pb-3.5 bg-white border-t-2 border-slate-100 shrink-0 space-y-2.5">
          {/* Follow-up Quick Chips (shown during active conversation) */}
          {!isEmptyState && (
            <div className="flex items-center gap-2 overflow-x-auto pb-0.5 scrollbar-none">
              {quickChips.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  disabled={isTyping}
                  onClick={() => void sendMessage(chip)}
                  className="text-[11px] font-bold px-3 py-1.5 rounded-full border-2 border-slate-200 bg-slate-50 text-slate-600 hover:border-green-500 hover:text-green-700 hover:bg-green-50 transition-all cursor-pointer whitespace-nowrap disabled:opacity-50"
                >
                  {chip}
                </button>
              ))}
            </div>
          )}

          {/* Input Box */}
          <div className="flex items-end gap-2.5">
            <div className="flex-1 relative">
              <textarea
                ref={textareaRef}
                id="ai-chat-input"
                rows={1}
                value={input}
                maxLength={MAX_MESSAGE_LENGTH}
                onChange={(e) => {
                  setInput(e.target.value);
                  adjustTextareaHeight(e.target);
                }}
                onKeyDown={handleKeyDown}
                placeholder={t.chat.placeholder}
                className="w-full min-h-[48px] max-h-[140px] px-4 py-3 rounded-2xl border-2 border-slate-200 bg-slate-50 focus:bg-white focus:border-green-500 text-sm font-bold text-slate-800 placeholder:text-slate-400 placeholder:font-medium outline-none resize-none leading-snug transition-colors block"
                disabled={isTyping}
              />
              {input.length > 1600 && (
                <span className="absolute right-3 bottom-1.5 text-[10px] font-mono font-bold text-slate-400">
                  {input.length}/{MAX_MESSAGE_LENGTH}
                </span>
              )}
            </div>

            <motion.button
              id="ai-chat-send-btn"
              type="button"
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.96, y: 2 }}
              onClick={handleSubmit}
              disabled={isTyping || !input.trim()}
              className="h-12 w-12 shrink-0 rounded-2xl bg-green-500 hover:bg-green-600 border-2 border-green-600 shadow-[0_3px_0_#15803d] active:shadow-none text-white flex items-center justify-center cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
              aria-label={t.chat.sendAria}
            >
              <Send className="size-5" />
            </motion.button>
          </div>

          <p className="text-[10px] font-bold text-slate-400 text-center">
            {t.chat.disclaimer}
          </p>
        </footer>
      </motion.section>
    </div>
  );
}
