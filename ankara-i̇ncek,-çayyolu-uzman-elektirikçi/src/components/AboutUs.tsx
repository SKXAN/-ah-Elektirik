import { motion } from "motion/react";
import { Award, Target, Eye, ShieldCheck, Heart } from "lucide-react";
import { useLanguage } from "../LanguageContext";

export default function AboutUs() {
  const { t } = useLanguage();

  return (
    <section id="about" className="scroll-mt-24 space-y-12">
      {/* Header Panel */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="inline-block px-3 py-1 border border-gold/45 text-white text-[10px] font-black tracking-[0.3em] uppercase bg-gold/15">
          {t.about.badge}
        </span>
        <h3 className="text-lg sm:text-2xl md:text-3xl font-black text-white tracking-tight md:whitespace-nowrap">
          {t.about.title}
        </h3>
        <p className="text-slate-305 text-sm leading-relaxed font-semibold">
          {t.about.desc}
        </p>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Hakkımızda Text Card */}
        <div className="bg-dark-card border border-dark-border p-8 flex flex-col justify-between space-y-6 shadow-sm">
          <div className="space-y-4">
            <div className="w-12 h-12 bg-gold/20 border border-gold/30 text-steel-blue flex items-center justify-center">
              <Award className="h-6 w-6 stroke-[2]" />
            </div>
            <h4 className="text-xl font-black text-steel-blue uppercase tracking-wider">
              {t.about.cardTitle}
            </h4>
            <p className="text-slate-600 text-sm leading-relaxed font-semibold">
              {t.about.cardDesc}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-6 border-t border-dark-border">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-steel-blue shrink-0 animate-pulse" />
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">{t.about.badgeTse}</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="h-4 w-4 text-red-500 shrink-0" />
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">{t.about.badgeSatisfaction}</span>
            </div>
          </div>
        </div>

        {/* Vizyon & Misyon Row Stack */}
        <div className="space-y-6">
          {/* Misyon */}
          <div className="bg-dark-card border border-dark-border p-8 space-y-4 shadow-sm">
            <div className="flex items-center gap-3 border-b border-dark-border pb-3">
              <div className="w-10 h-10 bg-gold/20 border border-gold/30 text-steel-blue flex items-center justify-center">
                <Target className="h-5 w-5 stroke-[2]" />
              </div>
              <h4 className="text-base font-black text-steel-blue uppercase tracking-wider">
                {t.about.missionTitle}
              </h4>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed font-semibold">
              {t.about.missionDesc}
            </p>
          </div>

          {/* Vizyon */}
          <div className="bg-dark-card border border-dark-border p-8 space-y-4 shadow-sm">
            <div className="flex items-center gap-3 border-b border-dark-border pb-3">
              <div className="w-10 h-10 bg-gold/20 border border-gold/30 text-steel-blue flex items-center justify-center">
                <Eye className="h-5 w-5 stroke-[2]" />
              </div>
              <h4 className="text-base font-black text-steel-blue uppercase tracking-wider">
                {t.about.visionTitle}
              </h4>
            </div>
            <p className="text-slate-600 text-sm leading-relaxed font-semibold">
              {t.about.visionDesc}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

