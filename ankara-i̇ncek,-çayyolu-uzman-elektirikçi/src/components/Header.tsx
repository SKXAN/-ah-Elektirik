import { Phone } from "lucide-react";
import { useLanguage } from "../LanguageContext";

interface HeaderProps {
  onNavClick: (sectionId: string) => void;
  activeSection: string;
}

export default function Header({ onNavClick, activeSection }: HeaderProps) {
  const { language, setLanguage, t } = useLanguage();

  const navItems = [
    { id: "about", label: t.header.about },
    { id: "services", label: t.header.services },
    { id: "gallery", label: t.header.gallery },
    { id: "reviews", label: t.header.reviews },
  ];

  return (
    <header className="sticky top-0 z-50 bg-dark-bg/95 backdrop-blur-md border-b border-white/10 text-slate-100 shadow-lg" id="app-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-3 cursor-pointer select-none group" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} id="header-brand">
          <div className="relative w-10 h-10 sm:w-11 sm:h-11">
            {/* Pulsing energy glow layer around card boundary */}
            <div className="absolute inset-0 rounded-[20px] animate-energy-glow pointer-events-none" />
            
            <svg className="w-full h-full relative z-10 overflow-visible transition-transform duration-300 group-hover:scale-105" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" id="custom-logo-svg">
              <rect width="80" height="80" rx="20" fill="#06B6D4" />
              <rect x="0.5" y="0.5" width="79" height="79" rx="19.5" stroke="rgba(255,255,255,0.15)" stroke-width="1" />
              
              {/* Crown backplate */}
              <path d="M14 54 L14 36 L24 44 L40 22 L56 44 L66 36 L66 54 Z" fill="white" opacity="0.95" />
              
              {/* Central high-voltage lightning bolt with electrical flicker animation */}
              <path 
                d="M43 30 L36 43 L41 43 L37 54 L48 38 L43 38 Z" 
                fill="#0F172A" 
                opacity="1" 
                className="animate-lightning origin-center"
              />
              
              <rect x="14" y="56" width="52" height="3" rx="1.5" fill="white" opacity="0.25" />

              {/* Electric spark energy discharges radiating outward */}
              <g className="pointer-events-none">
                {/* Top-Left Spark */}
                <path 
                  d="M25 25 L27 29 L31 30 L27 31 L25 35 L23 31 L19 30 L23 29 Z" 
                  fill="#FFFFFF" 
                  className="animate-arc-1 origin-[25px_30px]" 
                  opacity="0" 
                />
                {/* Top-Right Spark */}
                <path 
                  d="M55 25 L57 29 L61 30 L57 31 L55 35 L53 31 L49 30 L53 29 Z" 
                  fill="#FFF" 
                  className="animate-arc-2 origin-[55px_30px]" 
                  opacity="0" 
                />
                {/* Bottom-Center Spark */}
                <path 
                  d="M40 62 L41 65 L44 66 L41 67 L40 70 L39 67 L36 66 L39 65 Z" 
                  fill="#FFF" 
                  className="animate-arc-3 origin-[40px_66px]" 
                  opacity="0" 
                />
              </g>
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight uppercase text-white group-hover:text-cyan-400 transition-colors duration-300">
              {t.header.title}
            </h1>
            <p className="text-[10px] font-mono tracking-widest uppercase text-slate-450 font-extrabold flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-gold inline-block animate-ping"></span>
              {t.header.subtitle}
            </p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-3" id="header-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              id={`nav-btn-${item.id}`}
              onClick={() => onNavClick(item.id)}
              className={`px-3 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-200 border-b-2 cursor-pointer ${
                activeSection === item.id
                  ? "border-gold text-gold"
                  : "border-transparent text-slate-350 hover:text-gold"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Action Button & Language Switcher */}
        <div className="flex items-center gap-2 sm:gap-4" id="header-actions">
          {/* Language Toggle Button Group */}
          <div className="flex bg-slate-50 border border-dark-border p-1 rounded-none text-[10px] font-bold font-mono shadow-sm">
            <button
              onClick={() => setLanguage("tr")}
              className={`px-2 py-1.5 cursor-pointer transition-colors ${
                language === "tr" ? "bg-gold text-slate-950 font-black shadow-sm" : "text-slate-600 hover:text-gold"
              }`}
            >
              TR
            </button>
            <button
              onClick={() => setLanguage("en")}
              className={`px-2 py-1.5 cursor-pointer transition-colors ${
                language === "en" ? "bg-gold text-slate-950 font-black shadow-sm" : "text-slate-600 hover:text-gold"
              }`}
            >
              EN
            </button>
          </div>

          <a
            href="tel:05357771555"
            id="header-call-btn"
            className="flex items-center gap-2 bg-gold hover:bg-white hover:text-slate-950 text-slate-950 px-3 sm:px-5 py-3 rounded-none text-xs font-black uppercase tracking-widest shadow-lg transition-colors duration-300"
          >
            <Phone className="h-3.5 w-3.5 fill-current" />
            <span className="hidden sm:inline font-black">{t.header.callNow}</span>
            <span className="font-mono font-black">0535 777 15 55</span>
          </a>
        </div>
      </div>
    </header>
  );
}

