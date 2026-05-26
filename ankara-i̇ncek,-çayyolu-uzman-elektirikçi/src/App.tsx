import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import AboutUs from "./components/AboutUs";
import ServiceCatalog from "./components/ServiceCatalog";
import Reviews from "./components/Reviews";
import WorkGallery from "./components/WorkGallery";
import { INITIAL_REVIEWS } from "./data";
import { Review } from "./types";
import { Shield, Heart } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export default function App() {
  const [activeSection, setActiveSection] = useState("about");
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const { t } = useLanguage();

  // Sync scroll positions
  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(id);
    }
  };

  // Submit reviews
  const handleAddReview = (name: string, rating: number, serviceType: string, comment: string) => {
    const newRev: Review = {
      id: `rev-${Date.now()}`,
      name,
      rating,
      comment,
      date: new Date().toISOString().split("T")[0],
      serviceType,
      isVerified: true
    };
    setReviews((prev) => [newRev, ...prev]);
  };

  return (
    <div className="bg-dark-bg text-slate-200 min-h-screen font-sans selection:bg-gold selection:text-slate-900">
      {/* Header element */}
      <Header onNavClick={(sec) => scrollToId(sec)} activeSection={activeSection} />

      {/* Main hero showcase */}
      <Hero />

      {/* Core sections */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-24">
        
        {/* SECTION: ABOUT */}
        <section id="about" className="scroll-mt-24">
          <AboutUs />
        </section>

        {/* SECTION: SERVICES */}
        <section id="services" className="scroll-mt-24">
          <ServiceCatalog />
        </section>

        {/* SECTION: WORK GALLERY (Yaptığımız İşler ve Çalışmalar) */}
        <section id="gallery" className="scroll-mt-24">
          <WorkGallery />
        </section>

        {/* SECTION: CLIENT TESTIMONIALS */}
        <section id="reviews" className="scroll-mt-24">
          <Reviews reviews={reviews} onSubmitReview={handleAddReview} />
        </section>

      </main>

      {/* Styled custom website footer */}
      <footer className="bg-dark-card border-t border-dark-border text-slate-500 text-xs py-12" id="website-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-1.5" id="footer-brand-summary">
            <p className="font-extrabold text-steel-blue">{t.footer.cop}</p>
            <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">
              {t.footer.desc}
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono" id="footer-badges">
            <span className="flex items-center gap-1 text-slate-600">
              <Shield className="h-3.5 w-3.5 text-steel-blue" />
              <span>{t.footer.badgeTse}</span>
            </span>
            <span className="text-dark-border">|</span>
            <span className="flex items-center gap-1 text-slate-600">
              <Heart className="h-3.5 w-3.5 text-red-500 fill-red-500/10" />
              <span>{t.footer.badgeSatisfaction}</span>
            </span>
          </div>
        </div>
      </footer>


    </div>
  );
}

