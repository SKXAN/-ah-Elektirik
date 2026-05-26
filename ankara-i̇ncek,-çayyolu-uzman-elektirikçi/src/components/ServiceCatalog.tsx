import { useState } from "react";
import * as Icons from "lucide-react";
import { ChevronDown, ChevronUp, CheckCircle2 } from "lucide-react";
import { useLanguage, LOCALIZED_SERVICES } from "../LanguageContext";

export default function ServiceCatalog() {
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const { t, language } = useLanguage();

  const services = LOCALIZED_SERVICES[language] || [];

  // Helper to resolve Lucide-react components dynamically from string declarations
  const renderIcon = (iconName: string) => {
    const IconComponent = (Icons as any)[iconName];
    if (IconComponent) {
      return <IconComponent className="h-5 w-5 stroke-[2] text-steel-blue" />;
    }
    return <Icons.Zap className="h-5 w-5 stroke-[2] text-steel-blue" />;
  };

  const toggleExpand = (id: string) => {
    if (expandedCard === id) {
      setExpandedCard(null);
    } else {
      setExpandedCard(id);
    }
  };

  return (
    <div className="space-y-10" id="services-catalog">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="inline-block px-3 py-1 border border-gold/45 text-white text-[10px] font-black tracking-[0.3em] uppercase bg-gold/15">
          {t.services.badge}
        </span>
        <h3 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-wide">{t.services.title}</h3>
        <p className="text-slate-300 text-sm leading-relaxed font-semibold">
          {t.services.desc}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="services-grid">
        {services.map((service) => {
          const isExpanded = expandedCard === service.id;
          return (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className={`bg-dark-card border transition-all duration-300 flex flex-col justify-between rounded-none p-6 shadow-sm ${
                isExpanded
                  ? "border-gold shadow-md bg-dark-card"
                  : "border-dark-border hover:border-gold hover:shadow-md hover:bg-gold/10"
              }`}
            >
              <div className="space-y-4">
                {/* Card Header */}
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 bg-gold/20 text-steel-blue flex items-center justify-center border border-gold/30 rounded-none animate-pulse-slow">
                    {renderIcon(service.icon)}
                  </div>
                </div>

                {/* Title and description */}
                <div>
                  <h4 className="text-base font-black text-steel-blue uppercase tracking-wider">{service.name}</h4>
                  <p className="text-xs text-slate-605 mt-2.5 leading-relaxed font-semibold">
                    {service.description}
                  </p>
                </div>

                {/* Expanded Tasks list */}
                {isExpanded && (
                  <div className="pt-4 border-t border-dark-border space-y-3 animate-fadeIn">
                    <p className="text-[9px] font-mono font-black text-steel-blue uppercase tracking-widest">
                      {t.services.scope}
                    </p>
                    <ul className="space-y-2">
                      {service.typicalTasks.map((task: string, i: number) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-slate-600">
                          <CheckCircle2 className="h-3.5 w-3.5 text-steel-blue shrink-0 mt-0.5" />
                          <span className="font-semibold">{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Card Actions Footer */}
              <div className="flex items-center gap-2 mt-6 pt-4 border-t border-dark-border">
                <button
                  type="button"
                  id={`service-expand-btn-${service.id}`}
                  onClick={() => toggleExpand(service.id)}
                  className="w-full flex items-center justify-center gap-1 bg-slate-50 border border-dark-border hover:border-gold text-slate-800 hover:text-steel-blue font-extrabold py-2.5 rounded-none text-[10px] uppercase tracking-wider transition-all cursor-pointer"
                >
                  <span>{isExpanded ? t.services.btnClose : t.services.btnDetails}</span>
                  {isExpanded ? <ChevronUp className="h-3.5 w-3.5 text-steel-blue" /> : <ChevronDown className="h-3.5 w-3.5 text-steel-blue" />}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

