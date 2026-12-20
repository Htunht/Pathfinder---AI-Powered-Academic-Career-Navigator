import { Link } from "react-router";
import { ClipboardList, GraduationCap, Briefcase, BookOpen, ArrowRight, Sparkles } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { usePreferences } from "@/contexts/PreferencesContext";

export default function Home() {
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const { t } = usePreferences();

  const cards = [
    {
      title: t.home.cards.testTitle,
      path: user ? "/major-test" : "/signup",
      description: user ? t.home.cards.testDescAuth : t.home.cards.testDescGuest,
      icon: ClipboardList,
      color: "border-slate-200 text-slate-500",
      cta: user ? t.home.cards.testCtaAuth : t.home.cards.testCtaGuest,
    },
    {
      title: t.home.cards.majorsTitle,
      path: "/major",
      description: t.home.cards.majorsDesc,
      icon: GraduationCap,
      color: "border-slate-200 text-slate-500",
      cta: t.home.cards.majorsCta,
    },
    {
      title: t.home.cards.careersTitle,
      path: "/career",
      description: t.home.cards.careersDesc,
      icon: Briefcase,
      color: "border-slate-200 text-slate-500",
      cta: t.home.cards.careersCta,
    },
    {
      title: t.home.cards.resourcesTitle,
      path: "/resources",
      description: t.home.cards.resourcesDesc,
      icon: BookOpen,
      color: "border-slate-200 text-slate-500",
      cta: t.home.cards.resourcesCta,
    },
  ];

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20 flex flex-col gap-16 items-center justify-center animate-in fade-in duration-500">
      
      {/* Hero Section */}
      <div className="text-center max-w-3xl flex flex-col items-center gap-6">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-green-100 border-2 border-green-500/20 text-xs font-bold text-green-700 animate-pulse">
          <Sparkles className="size-3.5" />
          <span>{t.home.badge}</span>
        </div>
        
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none text-slate-900 text-center">
          {t.home.heroTitle}
        </h1>
        
        <p className="text-slate-500 font-semibold text-sm sm:text-base md:text-lg max-w-xl leading-relaxed">
          {t.home.heroDesc}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mt-4">
          {user ? (
            <Link to="/major-test" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white font-black text-base px-8 py-4 rounded-2xl border-b-4 border-green-700 hover:-translate-y-0.5 active:translate-y-[4px] active:border-b-0 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md">
                <span>{t.home.ctaStart}</span>
                <ArrowRight className="size-4.5" />
              </button>
            </Link>
          ) : (
            <Link to="/signup" className="w-full sm:w-auto">
              <button className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white font-black text-base px-8 py-4 rounded-2xl border-b-4 border-green-700 hover:-translate-y-0.5 active:translate-y-[4px] active:border-b-0 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md">
                <span>{t.home.ctaSignup}</span>
                <ArrowRight className="size-4.5" />
              </button>
            </Link>
          )}
          <Link to="/major" className="w-full sm:w-auto">
            <button className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-600 font-black text-base px-8 py-4 rounded-2xl border-2 border-slate-200 border-b-4 border-slate-300 hover:-translate-y-0.5 active:translate-y-[2px] active:border-b-2 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_4px_0_#cbd5e1]">
              {t.home.ctaMajors}
            </button>
          </Link>
        </div>
      </div>

      {/* Directory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        {cards.map((c, i) => (
          <Link
            key={i}
            to={c.path}
            className={`p-6 rounded-3xl border-2 ${c.color} bg-white hover:-translate-y-1 hover:shadow-[0_8px_0_#cbd5e1] shadow-[0_6px_0_#cbd5e1] transition-all duration-200 flex flex-col gap-4 group cursor-pointer`}
          >
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-green-50 border-2 border-green-100 flex items-center justify-center text-green-600 shadow-none">
                <c.icon className="size-6 shrink-0" />
              </div>
              <div className="text-slate-300 group-hover:text-green-500 transition-colors">
                <ArrowRight className="size-5" />
              </div>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-xl font-black text-slate-800 leading-snug group-hover:text-green-600 transition-colors">
                {c.title}
              </h3>
              <p className="text-sm text-slate-500 font-semibold leading-relaxed">
                {c.description}
              </p>
            </div>

            <div className="mt-auto pt-2 text-xs font-black text-green-600 uppercase tracking-widest flex items-center gap-1.5">
              <span>{c.cta}</span>
              <ArrowRight className="size-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>
        ))}
      </div>

      {/* Sign Up CTA Section */}
      {!user && (
        <div className="w-full bg-white border-2 border-slate-200 rounded-3xl p-8 shadow-[0_6px_0_#cbd5e1] flex flex-col md:flex-row items-center justify-between gap-6 transition-all duration-200">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-100 border-2 border-green-500/20 text-xs font-bold text-green-700">
              <Sparkles className="size-3" />
              <span>{t.home.ctaBannerBadge}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black tracking-tight text-slate-800">
              {t.home.ctaBannerTitle}
            </h2>
            <p className="text-slate-500 font-semibold text-sm md:text-base max-w-xl leading-relaxed">
              {t.home.ctaBannerDesc}
            </p>
          </div>
          <Link to="/signup" className="w-full md:w-auto shrink-0">
            <button className="w-full md:w-auto bg-green-500 hover:bg-green-600 text-white font-black text-base px-8 py-4 rounded-2xl border-b-4 border-green-700 hover:-translate-y-0.5 active:translate-y-[4px] active:border-b-0 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md">
              <span>{t.home.ctaBannerBtn}</span>
              <ArrowRight className="size-4" />
            </button>
          </Link>
        </div>
      )}

    </div>
  );
}
