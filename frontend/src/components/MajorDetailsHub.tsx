import React, { useState } from "react";
import {
  Home,
  Cpu,
  Zap,
  Settings,
  Bot,
  HardHat,
  X,
  Users,
  Scale,
  Laptop,
  BookOpen,
  AlertCircle,
  Lock,
} from "lucide-react";
import { usePreferences } from "@/contexts/PreferencesContext";
import { findEnrichedMajor, type MajorQAItem } from "@/data/majorsData";

export interface CutoffSummary {
  academicYear: string;
  university: string;
  cutoffMark: number;
  isOfficial: boolean;
  note: string | null;
}

export type AdmissionStatus = "SAFE" | "BORDERLINE" | "STRETCH";

interface BackendMajor {
  id: number | string;
  majorCode?: string;
  name: string;
  myanmarName: string;
  cutoffMark?: number;
  category: string;
  description: string;
  topSkills: string[];
  seniorTips: string;
  activitiesPhotos: string[];
  careerRoadmap: string[];
  duration?: string;
  difficulty?: number;
  courses?: string[];
  jobs?: string[];
  icon?: React.ComponentType<{ className?: string }>;
  admissionStatus?: AdmissionStatus;
  scoreDiff?: number;
  latestCutoff?: CutoffSummary;
  cutoffHistory?: CutoffSummary[];
  cutoffRange?: { min: number; max: number };
  intake?: string;
  theoryPractical?: string;
  laptopWhen?: string;
  laptopSpec?: string;
  extraTools?: string;
  grade12Focus?: string[];
  bestFor?: string;
  misconceptions?: string[];
  hardSubjects?: string[];
  software?: string[];
  studyTips?: string;
  startingSalary?: string;
  internship?: string;
  abroadCountries?: string[];
  relatedMajors?: string[];
  futureTrend?: string;
  dataSourceNote?: string;
  qa?: MajorQAItem[];
}

interface MajorDetailsHubProps {
  major: BackendMajor;
  onClose: () => void;
}

type ModalTab = "overview" | "study" | "career" | "qa";

function MajorIcon({
  majorCode,
  name,
  category,
  className,
}: {
  majorCode?: string;
  name?: string;
  category: string;
  className?: string;
}) {
  const code = (majorCode || name || "").toUpperCase();
  if (code.includes("ARCHI")) return <Home className={className} />;
  if (code.includes("CIVIL") || (code.includes("CE") && !code.includes("CEIT")))
    return <HardHat className={className} />;
  if (code.includes("CPE") || code.includes("CEIT") || code.includes("COMPUTER") || code.includes("IT"))
    return <Cpu className={className} />;
  if (code.includes("ELECTRONIC") || code.includes("EC")) return <Cpu className={className} />;
  if (code.includes("POWER") || code.includes("EP")) return <Zap className={className} />;
  if (code.includes("MECHATRONIC") || code.includes("MC")) return <Bot className={className} />;
  if (code.includes("MECHANIC") || code.includes("ME")) return <Settings className={className} />;

  if (category === "Architecture") return <Home className={className} />;
  return <Cpu className={className} />;
}

const getCategoryStyles = (category: string) => {
  const cat = (category || "").toLowerCase();
  if (cat.includes("infrastructure")) {
    return {
      bg: "bg-blue-50 text-blue-700 border-blue-200",
      text: "text-blue-700",
      iconBg: "bg-blue-50 text-blue-700 border-blue-200",
      iconBorder: "border-blue-200",
    };
  }
  if (cat.includes("architecture")) {
    return {
      bg: "bg-purple-50 text-purple-700 border-purple-200",
      text: "text-purple-700",
      iconBg: "bg-purple-50 text-purple-700 border-purple-200",
      iconBorder: "border-purple-200",
    };
  }
  if (cat.includes("process") || cat.includes("energy")) {
    return {
      bg: "bg-emerald-50 text-emerald-700 border-emerald-200",
      text: "text-emerald-700",
      iconBg: "bg-emerald-50 text-emerald-700 border-emerald-200",
      iconBorder: "border-emerald-200",
    };
  }
  return {
    bg: "bg-sky-50 text-sky-700 border-sky-200",
    text: "text-sky-700",
    iconBg: "bg-sky-50 text-sky-700 border-sky-200",
    iconBorder: "border-sky-200",
  };
};

const getCategoryMyanmarLabel = (category: string) => {
  const cat = (category || "").toLowerCase();
  if (cat.includes("infrastructure")) return "အခြေခံအဆောက်အအုံ";
  if (cat.includes("architecture")) return "ဗိသုကာ";
  if (cat.includes("process") || cat.includes("energy")) return "စွမ်းအားစနစ်နှင့် စွမ်းအင်";
  return "နည်းပညာနှင့် အီလက်ထရောနစ်";
};

export default function MajorDetailsHub({ major, onClose }: MajorDetailsHubProps) {
  const { t, lang } = usePreferences();
  const [activeTab, setActiveTab] = useState<ModalTab>("overview");

  // Enrich backend records automatically with collected TU (Hmawbi) interview data
  const enriched = findEnrichedMajor(major.majorCode, major.name);
  const majorCode = major.majorCode || enriched?.majorCode;
  const description = major.description || enriched?.description || "";
  const cutoffHistory =
    major.cutoffHistory && major.cutoffHistory.length > 0
      ? major.cutoffHistory
      : enriched?.cutoffHistory ??
        (major.cutoffMark !== undefined
          ? [
              {
                academicYear: "2025-2026",
                university: "နည်းပညာတက္ကသိုလ်(မှော်ဘီ)",
                cutoffMark: major.cutoffMark,
                isOfficial: true,
                note: "တရားဝင် ဝင်ခွင့်အနိမ့်ဆုံးရမှတ် (EMCP)",
              },
            ]
          : []);

  const intake = major.intake ?? enriched?.intake;
  const theoryPractical = major.theoryPractical ?? enriched?.theoryPractical;
  const laptopWhen = major.laptopWhen ?? enriched?.laptopWhen;
  const grade12Focus = major.grade12Focus ?? enriched?.grade12Focus ?? [];
  const bestFor = major.bestFor ?? enriched?.bestFor;
  const misconceptions = major.misconceptions ?? enriched?.misconceptions ?? [];
  const seniorTips = major.seniorTips || enriched?.seniorTips || "";
  const dataSourceNote = major.dataSourceNote ?? enriched?.dataSourceNote;

  const styles = getCategoryStyles(major.category);
  const displayName = lang === "en" ? major.name : major.myanmarName || major.name;
  const displaySubName = lang === "en" ? major.myanmarName : major.myanmarName ? major.name : "";

  const tabs: { id: ModalTab; label: string; locked?: boolean }[] = [
    { id: "overview", label: t.modal.tabs.overview },
    { id: "study", label: t.modal.tabs.study, locked: true },
    { id: "career", label: t.modal.tabs.career, locked: true },
    { id: "qa", label: t.modal.tabs.qa, locked: true },
  ];

  const activeTabLabel = tabs.find((tab) => tab.id === activeTab)?.label ?? "";

  const quickFacts = [
    intake ? { icon: Users, label: t.modal.intake, value: intake } : null,
    theoryPractical ? { icon: Scale, label: t.modal.theoryPractical, value: theoryPractical } : null,
    laptopWhen ? { icon: Laptop, label: t.modal.laptopWhen, value: laptopWhen } : null,
    grade12Focus.length > 0
      ? { icon: BookOpen, label: t.modal.grade12Focus, value: grade12Focus.join(" • ") }
      : null,
  ].filter(Boolean) as { icon: React.ComponentType<{ className?: string }>; label: string; value: string }[];

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-white border-3 border-slate-800 rounded-3xl w-full max-w-3xl shadow-[0_14px_0_#1e293b] overflow-hidden relative animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b-2 border-slate-200 flex items-start justify-between gap-3 bg-slate-50/70 shrink-0">
          <div className="flex gap-3.5 min-w-0">
            <div
              className={`w-13 h-13 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shrink-0 border-3 border-slate-800 ${styles.iconBg} shadow-[0_4px_0_#1e293b]`}
            >
              <MajorIcon
                majorCode={majorCode}
                name={major.name}
                category={major.category}
                className="size-7 text-slate-800"
              />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg sm:text-2xl font-black text-slate-800 leading-tight tracking-tight">
                  {displayName}
                </h2>
                {majorCode && (
                  <span className="font-mono text-[10px] font-black px-2 py-0.5 rounded-lg bg-slate-800 text-white">
                    {majorCode}
                  </span>
                )}
              </div>
              {displaySubName && (
                <p className="text-[11px] sm:text-xs font-bold text-slate-400 mt-0.5 truncate">
                  {displaySubName}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-2 mt-2">
                <span
                  className={`text-[9px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full border-2 border-slate-800 inline-block ${styles.bg} ${styles.text} shadow-[0_2px_0_#1e293b]`}
                >
                  {getCategoryMyanmarLabel(major.category)}
                </span>
                {major.admissionStatus && (
                  <span
                    className={`text-[10px] font-black px-2.5 py-0.5 rounded-full border-2 ${
                      major.admissionStatus === "SAFE"
                        ? "bg-green-100 text-green-800 border-green-300"
                        : major.admissionStatus === "BORDERLINE"
                          ? "bg-amber-100 text-amber-800 border-amber-300"
                          : "bg-slate-200 text-slate-700 border-slate-300"
                    }`}
                  >
                    {major.admissionStatus === "SAFE"
                      ? t.modal.safe
                      : major.admissionStatus === "BORDERLINE"
                        ? t.modal.borderline
                        : t.modal.stretch}
                    {typeof major.scoreDiff === "number"
                      ? ` (${major.scoreDiff >= 0 ? `+${major.scoreDiff}` : major.scoreDiff})`
                      : ""}
                  </span>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl border-2 border-slate-800 hover:bg-slate-100 text-slate-800 active:translate-y-0.5 transition-all cursor-pointer bg-white shadow-[0_3px_0_#1e293b] active:shadow-none shrink-0"
            aria-label={t.modal.close}
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Tab Bar */}
        <div className="px-4 sm:px-6 pt-3 pb-0 border-b-2 border-slate-100 bg-white flex items-center gap-1.5 overflow-x-auto shrink-0">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2.5 text-xs sm:text-sm font-black rounded-t-xl border-b-3 transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? tab.locked
                      ? "text-amber-700 border-amber-500 bg-amber-50/70"
                      : "text-green-600 border-green-500 bg-green-50/70"
                    : tab.locked
                      ? "text-slate-400 border-transparent hover:text-slate-600 hover:bg-slate-50"
                      : "text-slate-500 border-transparent hover:text-slate-800 hover:bg-slate-50"
                }`}
              >
                {tab.locked && <Lock className="size-3.5 shrink-0 opacity-75" />}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Modal Content */}
        <div className="p-5 sm:p-6 flex flex-col gap-5 overflow-y-auto flex-1">
          {activeTab === "overview" ? (
            <>
              {/* Overview Description */}
              <div className="space-y-2">
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">
                  💡 {t.modal.intro}
                </h4>
                <p className="text-sm font-semibold text-slate-700 leading-relaxed bg-slate-50 border-2 border-slate-200/70 p-4 rounded-2xl">
                  {description}
                </p>
              </div>

              {/* Quick Facts Grid */}
              {quickFacts.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {quickFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex items-start gap-3 bg-white border-2 border-slate-200 rounded-2xl p-3.5 shadow-[0_2px_0_#e2e8f0]"
                    >
                      <div className="w-9 h-9 rounded-xl bg-green-50 border border-green-200 text-green-600 flex items-center justify-center shrink-0">
                        <fact.icon className="size-4.5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                          {fact.label}
                        </p>
                        <p className="text-xs sm:text-sm font-bold text-slate-800 leading-snug mt-0.5">
                          {fact.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Yearly EMCP Cutoff History */}
              {cutoffHistory.length > 0 && (
                <div className="space-y-2.5 bg-slate-50 border-2 border-slate-200 rounded-2xl p-4">
                  <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest">
                    📊 {t.modal.cutoffHistory}
                  </h4>
                  <div className="space-y-2">
                    {cutoffHistory.map((item, idx) => (
                      <div
                        key={`${item.academicYear}-${item.university}-${idx}`}
                        className="flex items-center justify-between gap-3 bg-white border-2 border-slate-200/80 rounded-xl px-3.5 py-2.5"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-black text-slate-700">
                            {item.academicYear} {t.modal.academicYear}
                          </p>
                          <p className="text-[11px] font-bold text-slate-400 truncate">
                            {item.university} • {item.isOfficial ? t.modal.official : t.modal.estimated}
                          </p>
                          {item.note && (
                            <p className="text-[10px] font-semibold text-slate-400 mt-0.5">
                              {item.note}
                            </p>
                          )}
                        </div>
                        <span className="font-mono font-black text-sm sm:text-base text-slate-800 shrink-0 bg-slate-100 border border-slate-200 px-3 py-1 rounded-lg">
                          {item.cutoffMark} / 400
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="text-[11px] font-bold text-slate-400 leading-relaxed">
                    {t.modal.cutoffNote}
                  </p>
                </div>
              )}

              {/* Best Suited For */}
              {bestFor && (
                <div className="bg-blue-50/70 border-2 border-blue-200 rounded-2xl p-4 space-y-1.5">
                  <h4 className="text-xs font-black text-blue-700 uppercase tracking-widest">
                    🎯 {t.modal.bestFor}
                  </h4>
                  <p className="text-sm font-semibold text-slate-700 leading-relaxed">
                    {bestFor}
                  </p>
                </div>
              )}

              {/* Common Misconceptions */}
              {misconceptions.length > 0 && (
                <div className="bg-amber-50/80 border-2 border-amber-200 rounded-2xl p-4 space-y-2">
                  <h4 className="text-xs font-black text-amber-800 uppercase tracking-widest flex items-center gap-1.5">
                    <AlertCircle className="size-3.5" />
                    <span>{t.modal.misconceptions}</span>
                  </h4>
                  <ul className="space-y-1.5">
                    {misconceptions.map((item, idx) => (
                      <li
                        key={idx}
                        className="text-xs sm:text-sm font-semibold text-amber-950 leading-relaxed flex items-start gap-2"
                      >
                        <span className="mt-2 size-1.5 rounded-full bg-amber-500 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Senior Tips */}
              {seniorTips && (
                <div className="bg-green-50/70 border-2 border-green-300 rounded-2xl p-4 space-y-1.5 shadow-[0_3px_0_#bbf7d0]">
                  <h4 className="text-xs font-black text-green-700 uppercase tracking-widest">
                    🎓 {t.modal.seniorTips}
                  </h4>
                  <p className="text-sm font-semibold text-slate-800 leading-relaxed">
                    {seniorTips}
                  </p>
                </div>
              )}

              {dataSourceNote && (
                <p className="text-[11px] font-bold text-slate-400 text-right">
                  Source: {dataSourceNote}
                </p>
              )}
            </>
          ) : (
            /* Locked / Unavailable Tab View (Study & Tools, Career & Future, Q&A) */
            <div className="my-auto py-12 px-6 flex flex-col items-center text-center gap-4 bg-slate-50 border-2 border-dashed border-slate-300 rounded-3xl">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 border-2 border-amber-300 text-amber-700 flex items-center justify-center shadow-[0_4px_0_#fcd34d]">
                <Lock className="size-7" />
              </div>

              <div className="space-y-1.5 max-w-md">
                <span className="inline-block text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-amber-800">
                  {activeTabLabel} • {t.modal.comingSoonBadge}
                </span>
                <h3 className="text-lg sm:text-xl font-black text-slate-800 pt-1">
                  {t.modal.comingSoonTitle}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-slate-500 leading-relaxed">
                  {t.modal.comingSoonDesc}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveTab("overview")}
                className="mt-1 px-5 py-2.5 rounded-2xl bg-white hover:bg-slate-50 border-2 border-slate-200 border-b-4 border-slate-300 text-slate-700 font-black text-xs sm:text-sm transition-all active:border-b-2 active:translate-y-[2px] cursor-pointer"
              >
                {t.modal.backToOverview}
              </button>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 border-t-2 border-slate-200 bg-slate-50/70 flex justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="bg-green-500 hover:bg-green-600 text-white font-black px-7 py-2.5 rounded-2xl border-3 border-slate-800 active:translate-y-1 active:shadow-none shadow-[0_4px_0_#1e293b] transition-all cursor-pointer text-sm font-sans"
          >
            {t.modal.close}
          </button>
        </div>
      </div>
    </div>
  );
}
