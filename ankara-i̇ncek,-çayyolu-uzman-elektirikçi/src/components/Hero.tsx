import { Phone, MessageSquare } from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "../LanguageContext";

export default function Hero() {
  const { t, language } = useLanguage();

  const whatsappText = language === "en" 
    ? "Hello Sah Electric, I have an emergency electrical issue. Sharing my location..."
    : "Merhaba Şah Elektrik, acil elektrik arızam var. Konum gönderiyorum...";

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-dark-bg to-gold/10 text-slate-750 min-h-[70vh] flex items-center pt-20 pb-24 border-b border-b-white/5" id="hero-section">
      {/* Background Decorative Gold Accent */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-gold/10 rounded-full blur-[150px] pointer-events-none animate-pulse-slow"></div>

      {/* Embedded Elegant Gold lightning bolt icon shape in the background */}
      <div className="absolute right-10 top-12 w-48 h-48 opacity-[0.08] pointer-events-none hidden lg:block">
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <path d="M20,10 L80,10 L50,40 L70,40 L30,90 L40,50 L20,50 Z" fill="#7BA4C1" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-block px-4 py-2 border border-gold/45 text-white text-[10px] font-black tracking-[0.3em] uppercase bg-gold/15 mb-6 animate-pulse-slow"
        >
          {t.hero.badge}
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter uppercase leading-[0.95] max-w-3xl text-white"
        >
          {t.hero.titleStart} <br />
          <span className="bg-gold text-slate-950 px-3.5 pt-1.5 pb-1 inline-block font-black">{t.hero.titleBold}</span> {t.hero.titleEnd}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-slate-200 text-lg sm:text-xl max-w-2xl leading-relaxed mt-6"
        >
          {t.hero.desc}
        </motion.p>

        {/* Emergency Action Buttons in square premium layout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10 w-full max-w-lg"
          id="hero-callout-buttons"
        >
          <a
            href="tel:05357771555"
            id="hero-call-now"
            className="flex items-center justify-center gap-4 bg-gold hover:bg-white text-slate-950 hover:text-slate-950 font-black uppercase tracking-widest py-5 px-6 rounded-none transition-all duration-300 shadow-xl text-xs text-center border border-gold hover:border-white cursor-pointer"
          >
            <Phone className="h-4 w-4 fill-current shrink-0" />
            <span>{t.hero.btnCall}</span>
          </a>

          <a
            href={`https://wa.me/905357771555?text=${encodeURIComponent(whatsappText)}`}
            target="_blank"
            rel="noreferrer referrer"
            id="hero-whatsapp-now"
            className="flex items-center justify-center gap-3 bg-white border border-dark-border hover:bg-gold/25 hover:border-gold text-slate-900 font-bold uppercase tracking-widest py-5 px-6 rounded-none transition-all duration-300 shadow-sm text-xs text-center cursor-pointer"
          >
            <MessageSquare className="h-4 w-4 text-emerald-600 fill-emerald-600/15" />
            <span>{t.hero.btnWhatsapp}</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

