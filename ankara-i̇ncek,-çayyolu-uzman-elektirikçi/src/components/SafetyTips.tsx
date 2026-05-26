import { useState } from "react";
import { ChevronDown, ChevronUp, AlertOctagon } from "lucide-react";
import { useLanguage, LOCALIZED_TIPS } from "../LanguageContext";

export default function SafetyTips() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { t, language } = useLanguage();

  const safetyTips = LOCALIZED_TIPS[language] || [];

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="space-y-6" id="safety-tips-section">
      <div className="flex items-center gap-2 border-b border-white/10 pb-3">
        <AlertOctagon className="h-5 w-5 text-red-500 shrink-0" />
        <h4 className="text-sm font-black text-white uppercase tracking-wider">{t.safety.title}</h4>
      </div>

      <div className="space-y-3" id="safety-tips-accordion">
        {safetyTips.map((tip, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              id={`safety-tip-row-${idx}`}
              className="bg-dark-card border border-dark-border rounded-none overflow-hidden transition-colors"
            >
              <button
                type="button"
                id={`safety-tip-toggle-${idx}`}
                onClick={() => toggleAccordion(idx)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-gold/10 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="p-1 px-2.5 bg-slate-50 text-steel-blue border border-dark-border rounded-none text-xs font-mono font-black">
                    {idx + 1}
                  </span>
                  <span className="text-xs sm:text-sm font-black text-steel-blue uppercase tracking-wide leading-relaxed">{tip.title}</span>
                </div>
                {isOpen ? (
                  <ChevronUp className="h-4 w-4 text-steel-blue shrink-0" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-slate-400 shrink-0" />
                )}
              </button>

              {isOpen && (
                <div className="p-4 pt-4 border-t border-dark-border bg-slate-50 animate-fadeIn">
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-1 sm:pl-11 font-semibold">
                    {tip.desc}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

