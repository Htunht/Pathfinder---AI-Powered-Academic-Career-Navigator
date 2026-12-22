import { Link, useNavigate, useSearchParams } from "react-router"
import { useState } from "react"
import { authClient } from "@/lib/auth-client"
import { z } from "zod"
import { Eye, EyeOff, Loader2 } from "lucide-react"
import { usePreferences } from "@/contexts/PreferencesContext"

const signupSchema = z.object({
  name: z.string().min(2, { message: "အမည်သည် အနည်းဆုံး ၂ လုံး ရှိရပါမည်။" }),
  email: z.string().email({ message: "အီးမေးလ်လိပ်စာ မှန်ကန်စွာ ထည့်သွင်းပေးပါ။" }),
  password: z.string().min(8, { message: "စကားဝှက်သည် အနည်းဆုံး ၈ လုံး ရှိရပါမည်။" }),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "စကားဝှက်များ ကိုက်ညီမှု မရှိပါ။",
  path: ["confirmPassword"]
});

export function SignupForm() {
  const { t } = usePreferences()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)
  const [googleError, setGoogleError] = useState<string | null>(null)

  const oauthErrorParam = searchParams.get("error")
  const displayGoogleError = googleError || (oauthErrorParam ? t.auth.googleError : null)

  const handleGoogleSignUp = async () => {
    setGoogleError(null)
    setIsGoogleLoading(true)
    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: `${window.location.origin}/`,
        errorCallbackURL: `${window.location.origin}/signup`,
      })
      if (error) {
        const msg = (error.message || "").toLowerCase()
        const notConfigured =
          error.status === 404 ||
          (msg.includes("provider") &&
            (msg.includes("not found") || msg.includes("disabled") || msg.includes("configured")))
        setGoogleError(notConfigured ? t.auth.googleNotConfigured : error.message || t.auth.googleError)
        setIsGoogleLoading(false)
      }
    } catch {
      setGoogleError(t.auth.googleError)
      setIsGoogleLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target
    setFormData((prev) => ({ ...prev, [id]: value }))
    if (errors[id]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[id]
        return next
      })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const result = signupSchema.safeParse(formData)
    if (!result.success) {
      const fieldErrors: Record<string, string> = {}
      result.error.issues.forEach((issue) => {
        const path = issue.path[0]
        if (typeof path === "string") {
          fieldErrors[path] = issue.message
        }
      })
      setErrors(fieldErrors)
      return
    }
    setErrors({})

    const { error } = await authClient.signUp.email({
      email: result.data.email,
      password: result.data.password,
      name: result.data.name,
    });

    if (error) {
      setErrors({ email: error.message || "အကောင့်ဖွင့်ခြင်း မအောင်မြင်ပါ။" })
    } else {
      navigate("/")
    }
  }

  return (
    <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
      <div className="flex flex-col items-center gap-1.5 text-center mb-2">
        <h1 className="text-2xl font-black text-slate-800">{t.auth.signupTitle}</h1>
        <p className="text-sm font-bold text-slate-500">
          {t.auth.signupDesc}
        </p>
      </div>

      {/* Name Field */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="text-sm font-black text-slate-700">
          {t.auth.name}
        </label>
        <input
          id="name"
          type="text"
          placeholder="John Doe"
          required
          value={formData.name}
          onChange={handleChange}
          className={`w-full h-12 px-4 rounded-2xl border-2 bg-white text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all font-bold ${
            errors.name
              ? "border-red-400 focus:border-red-500 shadow-[0_3px_0_#fecaca] focus:shadow-[0_3px_0_#fca5a5]"
              : "border-slate-200 focus:border-green-500 shadow-[0_3px_0_#e2e8f0] focus:shadow-[0_3px_0_#15803d]"
          }`}
        />
        {errors.name && (
          <span className="text-xs font-bold text-red-500 mt-1">
            ⚠️ {errors.name}
          </span>
        )}
      </div>

      {/* Email Field */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-sm font-black text-slate-700">
          {t.auth.email}
        </label>
        <input
          id="email"
          type="email"
          placeholder="m@example.com"
          required
          value={formData.email}
          onChange={handleChange}
          className={`w-full h-12 px-4 rounded-2xl border-2 bg-white text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all font-bold ${
            errors.email
              ? "border-red-400 focus:border-red-500 shadow-[0_3px_0_#fecaca] focus:shadow-[0_3px_0_#fca5a5]"
              : "border-slate-200 focus:border-green-500 shadow-[0_3px_0_#e2e8f0] focus:shadow-[0_3px_0_#15803d]"
          }`}
        />
        {errors.email && (
          <span className="text-xs font-bold text-red-500 mt-1">
            ⚠️ {errors.email}
          </span>
        )}
      </div>

      {/* Password Field */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="password" className="text-sm font-black text-slate-700">
          {t.auth.password}
        </label>
        <div className="relative w-full">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            required
            value={formData.password}
            onChange={handleChange}
            className={`w-full h-12 pl-4 pr-11 rounded-2xl border-2 bg-white text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all font-bold ${
              errors.password
                ? "border-red-400 focus:border-red-500 shadow-[0_3px_0_#fecaca] focus:shadow-[0_3px_0_#fca5a5]"
                : "border-slate-200 focus:border-green-500 shadow-[0_3px_0_#e2e8f0] focus:shadow-[0_3px_0_#15803d]"
            }`}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer focus:outline-hidden"
          >
            {showPassword ? <EyeOff className="size-4.5" /> : <Eye className="size-4.5" />}
          </button>
        </div>
        {!errors.password && (
          <p className="text-[11px] font-bold text-slate-400 mt-0.5">
            {t.auth.passwordHint}
          </p>
        )}
        {errors.password && (
          <span className="text-xs font-bold text-red-500 mt-1">
            ⚠️ {errors.password}
          </span>
        )}
      </div>

      {/* Confirm Password Field */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="confirmPassword" className="text-sm font-black text-slate-700">
          {t.auth.confirmPassword}
        </label>
        <div className="relative w-full">
          <input
            id="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            required
            value={formData.confirmPassword}
            onChange={handleChange}
            className={`w-full h-12 pl-4 pr-11 rounded-2xl border-2 bg-white text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all font-bold ${
              errors.confirmPassword
                ? "border-red-400 focus:border-red-500 shadow-[0_3px_0_#fecaca] focus:shadow-[0_3px_0_#fca5a5]"
                : "border-slate-200 focus:border-green-500 shadow-[0_3px_0_#e2e8f0] focus:shadow-[0_3px_0_#15803d]"
            }`}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-4.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer focus:outline-hidden"
          >
            {showConfirmPassword ? <EyeOff className="size-4.5" /> : <Eye className="size-4.5" />}
          </button>
        </div>
        {errors.confirmPassword && (
          <span className="text-xs font-bold text-red-500 mt-1">
            ⚠️ {errors.confirmPassword}
          </span>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full bg-green-500 hover:bg-green-600 text-white font-black py-3 rounded-2xl border-b-4 border-green-700 active:border-b-0 active:translate-y-[4px] shadow-[0_4px_0_#15803d] transition-all cursor-pointer text-center select-none flex items-center justify-center mt-2"
      >
        {t.nav.signup}
      </button>

      {/* Separator */}
      <div className="relative flex py-2 items-center">
        <div className="flex-grow border-t-2 border-slate-100"></div>
        <span className="flex-shrink mx-4 text-[10px] font-black text-slate-400 uppercase tracking-widest bg-white px-2">
          {t.auth.or}
        </span>
        <div className="flex-grow border-t-2 border-slate-100"></div>
      </div>

      {/* Google Auth Button */}
      <div className="flex flex-col gap-2">
        <button
          type="button"
          onClick={handleGoogleSignUp}
          disabled={isGoogleLoading}
          className="w-full flex items-center justify-center gap-2.5 bg-white hover:bg-slate-50 disabled:opacity-60 disabled:cursor-not-allowed text-slate-600 font-black py-2.5 rounded-2xl border-2 border-slate-200 border-b-4 border-slate-300 active:border-b-2 active:translate-y-[2px] transition-all cursor-pointer shadow-[0_3px_0_#e2e8f0]"
        >
          {isGoogleLoading ? (
            <Loader2 className="size-4.5 animate-spin shrink-0 text-slate-500" />
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="size-4.5 shrink-0" aria-hidden="true">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
          )}
          <span>{isGoogleLoading ? t.auth.googleLoading : t.auth.googleSignup}</span>
        </button>
        {displayGoogleError && (
          <span className="text-xs font-bold text-red-500 text-center leading-relaxed">
            ⚠️ {displayGoogleError}
          </span>
        )}
      </div>

      {/* Login Link */}
      <p className="text-center text-sm font-bold text-slate-500 mt-2">
        {t.auth.hasAccount}{" "}
        <Link to="/login" className="text-green-600 hover:text-green-700 underline underline-offset-4 font-black">
          {t.nav.login}
        </Link>
      </p>
    </form>
  )
}
