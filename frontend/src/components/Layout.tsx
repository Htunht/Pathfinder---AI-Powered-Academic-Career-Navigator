import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router";
import {
  GraduationCap,
  Briefcase,
  ClipboardList,
  Menu,
  X,
  ArrowRight,
  LogOut,
  Bot,
  Compass,
  Sun,
  Moon,
  Languages,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { usePreferences } from "@/contexts/PreferencesContext";

export default function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [avatarFailedSrc, setAvatarFailedSrc] = useState<string | null>(null);
  const navigate = useNavigate();

  const { data: session } = authClient.useSession();
  const user = session?.user;
  const showAvatarImage = Boolean(user?.image) && avatarFailedSrc !== user?.image;

  const { theme, toggleTheme, lang, toggleLang, t } = usePreferences();

  const navItems = [
    ...(user ? [{ name: t.nav.majorTest, path: "/major-test", icon: ClipboardList }] : []),
    { name: t.nav.majors, path: "/major", icon: GraduationCap },
    { name: t.nav.careers, path: "/career", icon: Briefcase },
    { name: t.nav.mentorship, path: "/mentorship", icon: Bot },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 flex flex-col font-sans transition-colors duration-200">
      {/* Pinned Gamified NavBar */}
      <header className="sticky top-0 z-50 w-full bg-white border-b-2 border-slate-100 shadow-[0_4px_0_#f1f5f9]">
        <div className="container mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-3">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-green-500 text-white shadow-[0_3px_0_#15803d] transition-all duration-300 group-hover:scale-105 group-hover:rotate-12">
              <Compass className="size-5" strokeWidth={2.5} />
            </div>
            <span className="font-myanmar font-black text-xl sm:text-2xl tracking-tight bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent group-hover:from-emerald-600 group-hover:to-green-500 transition-all duration-300">
              {t.brand}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1.5">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `relative flex items-center gap-1.5 px-3.5 py-2 text-sm font-bold rounded-xl transition-all duration-150 select-none border-2 border-transparent whitespace-nowrap ${
                    isActive
                      ? "text-green-600 bg-green-50 border-green-500/20"
                      : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon className={`size-4 transition-transform duration-300 ${isActive ? "scale-105 text-green-600" : "opacity-85"}`} />
                    <span>{item.name}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Controls + CTA */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            {/* Language Switcher */}
            <button
              type="button"
              onClick={toggleLang}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl border-2 border-slate-200 bg-white hover:bg-slate-50 text-slate-600 text-xs font-black shadow-[0_2px_0_#cbd5e1] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer"
              title={lang === "my" ? "Switch to English" : "မြန်မာဘာသာသို့ ပြောင်းရန်"}
              aria-label="Toggle language"
            >
              <Languages className="size-3.5 text-green-600" />
              <span>{lang === "my" ? "EN" : "MY"}</span>
            </button>

            {/* Theme Switcher */}
            <button
              type="button"
              onClick={toggleTheme}
              className="flex items-center justify-center w-9 h-9 rounded-xl border-2 border-slate-200 bg-white hover:bg-slate-50 text-slate-600 shadow-[0_2px_0_#cbd5e1] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer"
              title={theme === "light" ? t.nav.darkMode : t.nav.lightMode}
              aria-label="Toggle theme"
            >
              {theme === "light" ? (
                <Moon className="size-4 text-slate-600" />
              ) : (
                <Sun className="size-4 text-amber-400" />
              )}
            </button>

            {user ? (
              <div className="flex items-center gap-3 relative ml-1">
                <Link to="/major-test">
                  <button className="gap-2 bg-green-500 hover:bg-green-600 text-white font-bold border-2 border-green-600 shadow-[0_3px_0_#15803d] rounded-xl px-4 py-2 hover:-translate-y-0.5 active:translate-y-[3px] active:shadow-none transition-all duration-150 text-sm flex items-center cursor-pointer whitespace-nowrap">
                    <span>{t.nav.startTest}</span>
                    <ArrowRight className="size-3.5" />
                  </button>
                </Link>
                <div className="relative">
                  <button
                    onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                    className="flex items-center justify-center w-9 h-9 rounded-full bg-green-100 border-2 border-green-500 text-green-700 font-bold text-sm cursor-pointer select-none transition-all duration-300 overflow-hidden"
                  >
                    {showAvatarImage && user.image ? (
                      <img
                        src={user.image}
                        alt={user.name || user.email || "User"}
                        referrerPolicy="no-referrer"
                        onError={() => setAvatarFailedSrc(user.image ?? null)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      (user.name || user.email || "U").charAt(0).toUpperCase()
                    )}
                  </button>
                  {profileDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 rounded-2xl border-2 border-slate-200 bg-white p-2 shadow-[0_6px_0_#cbd5e1] animate-in fade-in slide-in-from-top-2 duration-200">
                      <div className="px-3 py-2 text-xs border-b border-slate-100 mb-1">
                        <p className="font-bold text-slate-800 truncate">{user.name}</p>
                        <p className="text-slate-400 truncate">{user.email}</p>
                      </div>
                      <button
                        onClick={async () => {
                          await authClient.signOut();
                          setProfileDropdownOpen(false);
                          navigate("/");
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-50 rounded-xl transition-colors cursor-pointer font-bold"
                      >
                        <LogOut className="size-4" />
                        <span>{t.nav.logout}</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 ml-1">
                <Link to="/login" className="text-sm font-bold text-slate-500 hover:text-slate-800 transition-colors px-2 whitespace-nowrap">
                  {t.nav.login}
                </Link>
                <Link to="/signup">
                  <button className="rounded-xl border-2 border-slate-200 bg-white text-slate-600 hover:bg-slate-50 font-bold text-sm px-4 py-2 shadow-[0_3px_0_#cbd5e1] hover:-translate-y-0.5 active:translate-y-[3px] active:shadow-none transition-all cursor-pointer whitespace-nowrap">
                    {t.nav.signup}
                  </button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Quick Controls + Menu Button */}
          <div className="flex md:hidden items-center gap-1.5">
            <button
              type="button"
              onClick={toggleLang}
              className="flex items-center justify-center px-2.5 h-9 rounded-xl border-2 border-slate-200 bg-white text-slate-600 text-xs font-black cursor-pointer"
              aria-label="Toggle language"
            >
              {lang === "my" ? "EN" : "MY"}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="flex items-center justify-center w-9 h-9 rounded-xl border-2 border-slate-200 bg-white text-slate-600 cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === "light" ? (
                <Moon className="size-4" />
              ) : (
                <Sun className="size-4 text-amber-400" />
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-50 border-2 border-transparent transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-16 z-40 bg-white/95 backdrop-blur-md animate-in fade-in slide-in-from-top-4 duration-200">
          <nav className="container mx-auto px-6 py-8 flex flex-col gap-3 border-b-2 border-slate-200 bg-white">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 p-3 rounded-2xl text-base font-bold transition-all border-2 border-transparent ${
                    isActive
                      ? "text-green-600 bg-green-50 border-green-500/20"
                      : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"
                  }`
                }
              >
                <item.icon className="size-5" />
                <span>{item.name}</span>
              </NavLink>
            ))}
            <hr className="border-slate-100 my-2" />
            <div className="flex flex-col gap-2 w-full">
              {user ? (
                <>
                  <div className="px-3 py-2 border-2 border-slate-100 rounded-2xl bg-slate-50/50 mb-1">
                    <p className="font-bold text-slate-800 text-sm truncate">{user.name}</p>
                    <p className="text-xs text-slate-400 truncate">{user.email}</p>
                  </div>
                  <Link to="/major-test" onClick={() => setMobileMenuOpen(false)} className="w-full">
                    <button className="w-full justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold border-2 border-green-600 shadow-[0_3px_0_#15803d] rounded-xl py-3 flex items-center cursor-pointer">
                      <span>{t.nav.startTest}</span>
                      <ArrowRight className="size-4" />
                    </button>
                  </Link>
                  <button
                    onClick={async () => {
                      await authClient.signOut();
                      setMobileMenuOpen(false);
                      navigate("/");
                    }}
                    className="w-full justify-center gap-2 rounded-xl py-3 font-bold text-red-500 hover:bg-red-50 border-2 border-transparent transition-all mt-1 flex items-center cursor-pointer"
                  >
                    <LogOut className="size-4" />
                    <span>{t.nav.logout}</span>
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="w-full">
                    <button className="w-full justify-center gap-2 rounded-xl py-3 font-bold border-2 border-transparent text-slate-600 hover:bg-slate-50 flex items-center cursor-pointer">
                      {t.nav.login}
                    </button>
                  </Link>
                  <Link to="/signup" onClick={() => setMobileMenuOpen(false)} className="w-full">
                    <button className="w-full justify-center gap-2 rounded-xl py-3 font-bold border-2 border-slate-200 bg-white text-slate-600 shadow-[0_3px_0_#cbd5e1] flex items-center cursor-pointer">
                      {t.nav.signup}
                    </button>
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col pt-4">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-slate-100 bg-slate-50/50 py-8 mt-auto text-slate-500">
        <div className="container mx-auto px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex items-center gap-2">
            <Compass className="size-4 text-green-500" strokeWidth={2.5} />
            <p className="text-xs font-bold text-slate-400 font-myanmar">
              &copy; {new Date().getFullYear()} {t.footer.rights}
            </p>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-4 text-xs font-bold text-slate-400">
            <Link to="/major-test" className="hover:text-green-600 transition-colors">{t.footer.majorTest}</Link>
            <span>&bull;</span>
            <Link to="/major" className="hover:text-green-600 transition-colors">{t.footer.majors}</Link>
            <span>&bull;</span>
            <Link to="/career" className="hover:text-green-600 transition-colors">{t.footer.careers}</Link>
            <span>&bull;</span>
            <Link to="/mentorship" className="hover:text-green-600 transition-colors">{t.footer.mentorship}</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
