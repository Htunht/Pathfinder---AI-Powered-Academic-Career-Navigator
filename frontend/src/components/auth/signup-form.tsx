import { Link } from "react-router";
import { SignupForm } from "@/pages/auth/signup-form";
import { ArrowLeft, Compass, Languages, Moon, Sun } from "lucide-react";
import { usePreferences } from "@/contexts/PreferencesContext";

export default function SignupPage() {
  const { theme, toggleTheme, lang, toggleLang, t } = usePreferences();

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col justify-center items-center p-6 relative">
      <Link
        to="/"
        className="fixed top-4 left-4 z-20 flex items-center gap-1.5 px-3 h-9 rounded-xl border-2 border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-green-600 text-xs font-black shadow-[0_2px_0_#cbd5e1] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer"
        aria-label={t.auth.backHome}
        title={t.auth.backHome}
      >
        <ArrowLeft className="size-4" />
        <span className="hidden sm:inline">{t.auth.backHome}</span>
      </Link>

      <div className="fixed top-4 right-4 flex items-center gap-2 z-20">
        <button
          type="button"
          onClick={toggleLang}
          className="flex items-center gap-1.5 px-3 h-9 rounded-xl border-2 border-slate-200 bg-white text-slate-600 text-xs font-black shadow-[0_2px_0_#cbd5e1] cursor-pointer"
          aria-label="Toggle language"
        >
          <Languages className="size-3.5 text-green-600" />
          <span>{lang === "my" ? "EN" : "MY"}</span>
        </button>
        <button
          type="button"
          onClick={toggleTheme}
          className="flex items-center justify-center w-9 h-9 rounded-xl border-2 border-slate-200 bg-white text-slate-600 shadow-[0_2px_0_#cbd5e1] cursor-pointer"
          aria-label="Toggle theme"
        >
          {theme === "light" ? <Moon className="size-4" /> : <Sun className="size-4 text-amber-400" />}
        </button>
      </div>

      <div className="w-full max-w-md">
        {/* Logo wrapper */}
        <div className="flex justify-center mb-6">
          <Link to="/" className="flex items-center gap-2.5 group select-none">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-green-500 text-white shadow-[0_3px_0_#15803d] transition-all duration-300 group-hover:scale-105 group-hover:rotate-12">
              <Compass className="size-5" strokeWidth={2.5} />
            </div>
            <span className="font-myanmar font-black text-2xl tracking-tight bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent group-hover:from-emerald-600 group-hover:to-green-500 transition-all duration-300">
              {t.brand}
            </span>
          </Link>
        </div>

        {/* Card */}
        <div className="bg-white border-2 border-slate-200 rounded-3xl p-8 shadow-[0_8px_0_#cbd5e1] flex flex-col gap-6">
          <SignupForm />
        </div>
      </div>
    </div>
  );
}
