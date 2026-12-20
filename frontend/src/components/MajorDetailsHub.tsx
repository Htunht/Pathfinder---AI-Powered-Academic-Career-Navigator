import React from "react";
import { 
  Home, 
  Cpu, 
  Zap, 
  Settings, 
  Bot, 
  HardHat,
  X,
  CheckCircle,
} from "lucide-react";
import { usePreferences } from "@/contexts/PreferencesContext";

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
}

interface MajorDetailsHubProps {
  major: BackendMajor;
  onClose: () => void;
}

function MajorIcon({ majorCode, name, category, className }: { majorCode?: string; name?: string; category: string; className?: string }) {
  const code = (majorCode || name || "").toUpperCase();
  if (code.includes("ARCHI")) return <Home className={className} />;
  if (code.includes("CIVIL") || (code.includes("CE") && !code.includes("CEIT"))) return <HardHat className={className} />;
  if (code.includes("CPE") || code.includes("CEIT") || code.includes("COMPUTER") || code.includes("IT")) return <Cpu className={className} />;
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
      iconBorder: "border-blue-200"
    };
  } else if (cat.includes("architecture")) {
    return {
      bg: "bg-purple-50 text-purple-700 border-purple-200",
      text: "text-purple-700",
      iconBg: "bg-purple-50 text-purple-700 border-purple-200",
      iconBorder: "border-purple-200"
    };
  } else if (cat.includes("process") || cat.includes("energy")) {
    return {
      bg: "bg-emerald-50 text-emerald-700 border-emerald-200",
      text: "text-emerald-700",
      iconBg: "bg-emerald-50 text-emerald-700 border-emerald-200",
      iconBorder: "border-emerald-200"
    };
  } else {
    return {
      bg: "bg-blue-50 text-blue-700 border-blue-200",
      text: "text-blue-700",
      iconBg: "bg-blue-50 text-blue-700 border-blue-200",
      iconBorder: "border-blue-200"
    };
  }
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
  const styles = getCategoryStyles(major.category);

  const displayName = lang === "en" ? major.name : major.myanmarName || major.name;
  const displayEnglishName = lang === "en" ? major.myanmarName : major.myanmarName ? major.name : "";

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white border-3 border-slate-800 rounded-3xl w-full max-w-2xl shadow-[0_16px_0_#1e293b] overflow-hidden relative animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="p-6 border-b-3 border-slate-800 flex items-start justify-between bg-slate-50/50">
          <div className="flex gap-3">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border-3 border-slate-800 ${styles.iconBg} ${styles.iconBorder} shadow-[0_4px_0_#1e293b]`}>
              <MajorIcon majorCode={major.majorCode} name={major.name} category={major.category} className="size-7 text-slate-800" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-black text-slate-800 leading-tight tracking-tight">
                {displayName}
              </h2>
              {displayEnglishName && (
                <p className="text-[10px] md:text-xs font-black text-slate-400 uppercase tracking-widest mt-0.5">
                  {displayEnglishName}
                </p>
              )}
              <span className={`text-[9px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full border-2 border-slate-800 mt-2 inline-block ${styles.bg} ${styles.text} shadow-[0_2px_0_#1e293b]`}>
                {getCategoryMyanmarLabel(major.category)}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 rounded-xl border-3 border-slate-800 hover:bg-slate-100 text-slate-800 hover:scale-105 active:translate-y-0.5 transition-all cursor-pointer bg-white shadow-[0_3px_0_#1e293b] active:shadow-none"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 flex flex-col gap-6 overflow-y-auto">
          

          {/* Overview */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              💡 <span>{t.modal.intro}</span>
            </h4>
            <p className="text-sm font-semibold text-slate-600 leading-relaxed bg-slate-50 border-2 border-slate-200/60 p-4 rounded-2xl">
              {major.description}
            </p>
          </div>

          {/* Yearly EMCP Cutoff History */}
          {(major.cutoffHistory && major.cutoffHistory.length > 0) || major.cutoffMark !== undefined ? (
            <div className="space-y-3 bg-slate-50 border-2 border-slate-200 rounded-2xl p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                  📊 <span>{t.modal.cutoffHistory}</span>
                </h4>
                {major.admissionStatus && (
                  <span
                    className={`text-[10px] font-black px-2.5 py-1 rounded-full border-2 ${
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

              <div className="space-y-2">
                {(major.cutoffHistory && major.cutoffHistory.length > 0
                  ? major.cutoffHistory
                  : [
                      {
                        academicYear: "2025-2026",
                        university: "နည်းပညာတက္ကသိုလ်(မှော်ဘီ)",
                        cutoffMark: major.cutoffMark ?? 0,
                        isOfficial: true,
                        note: "တရားဝင် ဝင်ခွင့်အနိမ့်ဆုံးရမှတ် (EMCP)",
                      },
                    ]
                ).map((item, idx) => (
                  <div
                    key={`${item.academicYear}-${item.university}-${idx}`}
                    className="flex items-center justify-between gap-3 bg-white border-2 border-slate-200/80 rounded-xl px-3.5 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-black text-slate-700">
                        {item.academicYear} {t.modal.academicYear}
                      </p>
                      <p className="text-[11px] font-bold text-slate-400 truncate">
                        {item.university} {item.isOfficial ? `• ${t.modal.official}` : `• ${t.modal.estimated}`}
                      </p>
                    </div>
                    <span className="font-mono font-black text-base text-slate-800 shrink-0 bg-slate-100 border border-slate-200 px-3 py-1 rounded-lg">
                      {item.cutoffMark} / 400
                    </span>
                  </div>
                ))}
              </div>

              <p className="text-[11px] font-bold text-slate-400 leading-relaxed">
                {t.modal.cutoffNote}
              </p>
            </div>
          ) : null}

          {/* Top Skills Badges Grid */}
          {major.topSkills && major.topSkills.length > 0 && (
            <div className="space-y-2.5">
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                ⚡ <span>{t.modal.skills}</span>
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {major.topSkills.map((skill, idx) => (
                  <div 
                    key={idx} 
                    className="flex items-center gap-2.5 bg-green-50 border-2 border-green-200 rounded-2xl p-3 px-4 shadow-[0_3px_0_#bbf7d0] hover:bg-green-100/60 transition-all duration-150"
                  >
                    <CheckCircle className="size-4.5 text-green-600 shrink-0" />
                    <span className="text-xs font-black text-green-800 truncate">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Senior Note */}
          {major.seniorTips && (
            <div className="bg-green-50/70 border-3 border-green-400 rounded-3xl p-5 shadow-[0_6px_0_#bbf7d0] space-y-2 relative">
              <h4 className="text-xs font-black text-green-700 uppercase tracking-widest flex items-center gap-1.5">
                🎓 <span>{t.modal.seniorTips}</span>
              </h4>
              <p className="text-sm font-semibold text-slate-800 leading-relaxed pt-1">
                {major.seniorTips}
              </p>
            </div>
          )}


          {/* Fallback support for original courses and jobs from Major.tsx */}
          {(major.courses || major.jobs) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-slate-100">
              {major.courses && major.courses.length > 0 && (
                <div className="space-y-3.5">
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                    📚 <span>{t.modal.courses}</span>
                  </h4>
                  <ul className="space-y-2">
                    {major.courses.map((course, idx) => (
                      <li key={idx} className="text-xs font-bold text-slate-600 bg-slate-50 border-2 border-slate-200/50 p-2.5 px-3 rounded-2xl">
                        {course}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {major.jobs && major.jobs.length > 0 && (
                <div className="space-y-3.5">
                  <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                    💼 <span>{t.modal.jobs}</span>
                  </h4>
                  <ul className="space-y-2">
                    {major.jobs.map((job, idx) => (
                      <li key={idx} className="text-xs font-bold text-slate-600 bg-slate-50 border-2 border-slate-200/50 p-2.5 px-3 rounded-2xl">
                        {job}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-5 border-t-3 border-slate-800 bg-slate-50/50 flex justify-end">
          <button 
            onClick={onClose} 
            className="bg-green-500 hover:bg-green-600 text-white font-black px-7 py-3 rounded-2xl border-3 border-slate-800 active:translate-y-1 active:shadow-none shadow-[0_4px_0_#1e293b] transition-all cursor-pointer text-sm font-sans"
          >
            {t.modal.close}
          </button>
        </div>
      </div>
    </div>
  );
}
