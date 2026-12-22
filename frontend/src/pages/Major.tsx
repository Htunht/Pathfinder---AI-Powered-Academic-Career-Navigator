import { useState, useMemo } from "react";
import { Search, X, Info, Clock, Users } from "lucide-react";
import MajorDetailsHub from "../components/MajorDetailsHub";
import { usePreferences } from "@/contexts/PreferencesContext";
import { MAJORS_DATA, type EnrichedMajorData } from "@/data/majorsData";

const getCategoryStyles = (category: EnrichedMajorData["category"]) => {
  switch (category) {
    case "Architecture":
      return {
        bg: "bg-purple-50 text-purple-700 border-purple-200",
        iconBg: "bg-purple-50 text-purple-700 border-purple-200",
      };
    case "Process & Energy":
      return {
        bg: "bg-emerald-50 text-emerald-700 border-emerald-200",
        iconBg: "bg-emerald-50 text-emerald-700 border-emerald-200",
      };
    case "Infrastructure":
      return {
        bg: "bg-amber-50 text-amber-700 border-amber-200",
        iconBg: "bg-amber-50 text-amber-700 border-amber-200",
      };
    default:
      return {
        bg: "bg-blue-50 text-blue-700 border-blue-200",
        iconBg: "bg-blue-50 text-blue-700 border-blue-200",
      };
  }
};

const getCategoryLabel = (category: EnrichedMajorData["category"], lang: "my" | "en") => {
  if (lang === "en") return category;
  switch (category) {
    case "Architecture":
      return "ဗိသုကာ";
    case "Infrastructure":
      return "အခြေခံအဆောက်အအုံ";
    case "Process & Energy":
      return "စွမ်းအားနှင့် စွမ်းအင်";
    default:
      return "နည်းပညာ & အီလက်";
  }
};

export default function Major() {
  const { t, lang } = usePreferences();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMajor, setSelectedMajor] = useState<EnrichedMajorData | null>(null);

  const filteredMajors = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const sorted = [...MAJORS_DATA].sort((a, b) => b.cutoffMark - a.cutoffMark);
    if (!q) return sorted;
    return sorted.filter((major) => {
      return (
        major.majorCode.toLowerCase().includes(q) ||
        major.name.toLowerCase().includes(q) ||
        major.myanmarName.toLowerCase().includes(q) ||
        major.description.toLowerCase().includes(q) ||
        major.courses.some((c) => c.toLowerCase().includes(q)) ||
        major.jobs.some((j) => j.toLowerCase().includes(q)) ||
        (major.software ?? []).some((s) => s.toLowerCase().includes(q)) ||
        major.topSkills.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [searchTerm]);

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col gap-6 md:gap-8">
      {/* Header section */}
      <div className="relative rounded-3xl overflow-hidden bg-white border-2 border-slate-200 p-6 md:p-8 flex flex-col gap-4 shadow-[0_6px_0_#cbd5e1]">
        <div className="space-y-1.5 max-w-2xl">
          <h1 className="text-2xl md:text-3xl font-black tracking-tight text-slate-800">
            {t.majors.title}
          </h1>
          <p className="text-sm font-semibold text-slate-500 leading-relaxed">
            {t.majors.desc}
          </p>
        </div>

        {/* Search and Info */}
        <div className="flex flex-col sm:flex-row gap-3 items-center w-full mt-1">
          <div className="relative w-full sm:flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
            <input
              type="text"
              placeholder={t.majors.searchPlaceholder}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full h-12 pl-10 pr-10 rounded-2xl border-2 border-slate-200 bg-white text-sm placeholder:text-slate-400 outline-none focus:border-green-500 focus:shadow-[0_3px_0_#15803d] transition-all shadow-[0_3px_0_#cbd5e1]"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="size-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 bg-slate-50 border-2 border-slate-200 px-4 h-12 rounded-2xl shrink-0 w-full sm:w-auto justify-center font-mono">
            <Clock className="size-4 text-green-500" />
            <span>{t.majors.durationBadge}</span>
          </div>
        </div>
      </div>

      {/* Grid List */}
      {filteredMajors.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredMajors.map((major) => {
            const styles = getCategoryStyles(major.category);
            return (
              <div
                key={major.majorCode}
                onClick={() => setSelectedMajor(major)}
                className="bg-white hover:bg-slate-50 border-2 border-slate-200 rounded-3xl p-5 cursor-pointer flex flex-col gap-3.5 relative group hover:-translate-y-1 hover:shadow-[0_6px_0_#cbd5e1] shadow-[0_4px_0_#cbd5e1] transition-all duration-150"
              >
                {/* Top row: Icon + Code/Cutoff */}
                <div className="flex items-start justify-between gap-2 w-full">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center border-2 shrink-0 transition-all duration-300 group-hover:scale-105 ${styles.iconBg}`}
                  >
                    <major.icon className="size-5.5" />
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="font-mono text-[10px] font-black px-2 py-0.5 rounded-lg bg-slate-800 text-white">
                      {major.majorCode}
                    </span>
                    <span className="font-mono text-[11px] font-black text-green-700 bg-green-50 border border-green-200 px-2 py-0.5 rounded-full">
                      EMCP {major.cutoffMark}
                    </span>
                  </div>
                </div>

                {/* Title Area */}
                <div className="flex-1 min-w-0 space-y-1">
                  <span
                    className={`inline-block text-[9px] font-black tracking-wider uppercase px-2 py-0.5 rounded-full border ${styles.bg}`}
                  >
                    {getCategoryLabel(major.category, lang)}
                  </span>
                  <h3 className="font-black text-sm md:text-base text-slate-800 tracking-tight group-hover:text-green-600 transition-colors leading-snug pt-0.5">
                    {major.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 font-myanmar leading-snug">
                    {major.myanmarName}
                  </p>
                </div>

                {/* Bottom Quick Stats */}
                <div className="flex flex-wrap items-center justify-between gap-1.5 pt-3 border-t border-slate-100 text-[10px] text-slate-500 font-bold">
                  <span className="font-mono">{major.duration}</span>
                  {major.intake ? (
                    <span className="inline-flex items-center gap-1 text-slate-600">
                      <Users className="size-3 text-slate-400" />
                      <span>{major.intake}</span>
                    </span>
                  ) : major.qa && major.qa.length > 0 ? (
                    <span className="text-green-600 font-black">Q&A {major.qa.length}</span>
                  ) : (
                    <span className="text-slate-400">2025-2026</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="py-16 text-center flex flex-col items-center gap-3 border-2 border-slate-200 rounded-3xl bg-white shadow-[0_4px_0_#e2e8f0]">
          <Info className="size-10 text-slate-400" />
          <h3 className="font-black text-lg text-slate-800">{t.majors.emptyTitle}</h3>
          <p className="text-sm font-semibold text-slate-500 max-w-xs">
            "{searchTerm}" {t.majors.emptyDesc}
          </p>
        </div>
      )}

      {/* Detail Modal */}
      {selectedMajor && (
        <MajorDetailsHub
          major={selectedMajor}
          onClose={() => setSelectedMajor(null)}
        />
      )}
    </div>
  );
}
