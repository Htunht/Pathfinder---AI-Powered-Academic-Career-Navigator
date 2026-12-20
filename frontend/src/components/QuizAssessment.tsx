import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { quizQuestions, type QuizCategory } from "./quizQuestions";
import { usePreferences } from "@/contexts/PreferencesContext";

export type QuizScoresMap = Record<QuizCategory, number>;

interface QuizAssessmentProps {
  onComplete: (scores: QuizScoresMap) => void;
  onBack: () => void;
}

export default function QuizAssessment({ onComplete, onBack }: QuizAssessmentProps) {
  const { t } = usePreferences();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [history, setHistory] = useState<QuizCategory[]>([]);
  const [scores, setScores] = useState<QuizScoresMap>({
    INFRASTRUCTURE: 0,
    ARCHITECTURE: 0,
    TECH: 0,
    ENERGY: 0,
  });

  const handleOptionClick = (category: QuizCategory) => {
    const newScores: QuizScoresMap = { ...scores, [category]: scores[category] + 1 };
    setScores(newScores);
    setHistory((prev) => [...prev, category]);

    if (currentIndex < quizQuestions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      onComplete(newScores);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      const prevCategory = history[history.length - 1];
      setHistory((prev) => prev.slice(0, -1));
      if (prevCategory) {
        setScores((prev) => ({
          ...prev,
          [prevCategory]: Math.max(0, prev[prevCategory] - 1),
        }));
      }
      setCurrentIndex((prev) => prev - 1);
    } else {
      onBack();
    }
  };

  const currentQuestion = quizQuestions[currentIndex];
  const progressPercentage = ((currentIndex + 1) / quizQuestions.length) * 100;

  return (
    <div className="w-full bg-white text-slate-800 flex flex-col items-center justify-center p-6 md:p-10 font-sans select-none animate-in fade-in duration-500">
      {/* Quiz Container */}
      <div className="w-full max-w-2xl">
        {/* Progress Bar */}
        <div className="mb-7">
          <div className="flex justify-between items-center text-xs text-slate-500 font-bold mb-3">
            <button
              onClick={handleBack}
              className="flex items-center gap-1.5 hover:text-slate-800 transition-colors group cursor-pointer text-xs font-black uppercase tracking-wider"
            >
              <ArrowLeft className="size-3.5 group-hover:-translate-x-0.5 transition-transform" />
              <span>{t.test.back}</span>
            </button>
            <span className="font-mono">
              {t.test.quizQuestion} {currentIndex + 1} / {quizQuestions.length}
            </span>
            <span className="font-mono">{Math.round(progressPercentage)}%</span>
          </div>
          <div className="w-full h-4 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200/80">
            <div
              className="h-full bg-green-500 rounded-full transition-all duration-300 ease-out shadow-[inset_0_-2px_0_#15803d]"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Question Text */}
        <div className="mb-7 min-h-[84px] flex items-center animate-fade-in" key={currentIndex}>
          <h2 className="text-lg md:text-2xl font-black leading-snug tracking-tight text-slate-800">
            {currentQuestion.question}
          </h2>
        </div>

        {/* 4 Answer Options */}
        <div className="flex flex-col gap-3.5">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleOptionClick(option.category)}
              className="w-full text-left p-4 rounded-2xl border-2 border-slate-200 bg-white hover:border-green-400 hover:bg-green-50/30 hover:-translate-y-0.5 active:translate-y-[4px] active:shadow-none transition-all duration-150 shadow-[0_4px_0_#cbd5e1] group relative cursor-pointer flex items-center gap-4"
            >
              <div className="size-8 shrink-0 rounded-xl bg-slate-50 border-2 border-slate-200 flex items-center justify-center font-black text-sm text-slate-400 group-hover:bg-green-500 group-hover:border-green-600 group-hover:text-white transition-colors">
                {String.fromCharCode(65 + index)}
              </div>

              <span className="text-sm md:text-base font-bold text-slate-700 group-hover:text-slate-900 transition-colors leading-relaxed">
                {option.text}
              </span>
            </button>
          ))}
        </div>

        {/* Neutral subconscious guidance footer (hides live scores to prevent biased picking) */}
        <div className="text-[11px] text-slate-400 font-bold flex flex-col sm:flex-row justify-between items-start sm:items-center border-t-2 border-slate-100 pt-5 mt-7 gap-2">
          <span>{t.test.quizHint}</span>
          <span className="font-mono text-[10px] uppercase tracking-wider bg-slate-50 border border-slate-200 text-slate-500 px-2.5 py-1 rounded-full shrink-0">
            {t.test.quizAnswered} {history.length} / {quizQuestions.length}
          </span>
        </div>
      </div>
    </div>
  );
}
