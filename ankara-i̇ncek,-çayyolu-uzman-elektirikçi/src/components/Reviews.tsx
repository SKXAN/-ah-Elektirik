import React, { useState } from "react";
import { Star, ShieldCheck, ThumbsUp, Send, CheckCircle2, Award } from "lucide-react";
import { Review } from "../types";
import { useLanguage, LOCALIZED_REVIEWS } from "../LanguageContext";

interface ReviewsProps {
  reviews: Review[];
  onSubmitReview: (name: string, rating: number, serviceType: string, comment: string) => void;
}

const SERVICE_OPTIONS_TR = [
  "Priz & Anahtar Arızaları",
  "Sigorta Panosu & Şafter",
  "Avize & Aydınlatma",
  "İnternet & Telefon Zayıf Akım",
  "Hayat Kurtaran Koruma Rölesi",
  "Kablo Yenileme & Kanal Çekimi",
  "Bilinmiyor / Diğer"
];

const SERVICE_OPTIONS_EN = [
  "Socket & Switch Faults",
  "Fuse Box & Circuit Breaker",
  "Chandelier & Lighting",
  "Internet & Telephone Low Voltage",
  "Life-Saving RCD (Safe Relay)",
  "Rewiring & Cable Trunking",
  "Unknown / Other"
];

export default function Reviews({ reviews, onSubmitReview }: ReviewsProps) {
  const { t, language, getLocalizedCategory } = useLanguage();
  
  const serviceOptions = language === "en" ? SERVICE_OPTIONS_EN : SERVICE_OPTIONS_TR;
  
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [serviceType, setServiceType] = useState(serviceOptions[0]);
  const [comment, setComment] = useState("");
  const [helpfulVotes, setHelpfulVotes] = useState<Record<string, number>>({});
  const [userVoted, setUserVoted] = useState<Record<string, boolean>>({});
  const [successMsg, setSuccessMsg] = useState(false);

  // Sync state if language switches
  React.useEffect(() => {
    setServiceType(serviceOptions[0]);
  }, [language]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    onSubmitReview(name.trim(), rating, serviceType, comment.trim());

    // Reset Form
    setName("");
    setRating(5);
    setServiceType(serviceOptions[0]);
    setComment("");
    setSuccessMsg(true);

    setTimeout(() => setSuccessMsg(false), 4000);
  };

  const handleHelpful = (id: string) => {
    if (userVoted[id]) return; // Stop multiple self-voting

    setHelpfulVotes((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
    setUserVoted((prev) => ({
      ...prev,
      [id]: true,
    }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="reviews-board-panel">
      {/* Existing reviews list */}
      <div className="lg:col-span-8 space-y-5" id="testimonials-list-block">
        <div className="flex justify-between items-center pb-3 border-b border-white/10">
          <h4 className="text-sm font-black text-white uppercase tracking-wider">{t.reviews.title}</h4>
          <span className="text-[10px] text-white font-mono font-black uppercase tracking-widest bg-gold/15 px-2.5 py-1 border border-gold/45">
            {t.reviews.totalBadge.replace("{count}", String(reviews.length))}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {reviews.map((rev) => {
            const hasVoted = userVoted[rev.id];
            const helpfulCount = (helpfulVotes[rev.id] || 0) + (rev.id === "rev-1" ? 14 : rev.id === "rev-2" ? 8 : rev.id === "rev-3" ? 5 : 2);
            
            // Dynamic translation binding for initial reviews
            const localizedReviewsList = LOCALIZED_REVIEWS[language] || [];
            const localRev = localizedReviewsList.find((r) => r.id === rev.id);
            
            const renderComment = localRev ? localRev.comment : rev.comment;
            const renderService = localRev ? localRev.serviceType : getLocalizedCategory(rev.serviceType);
            const renderName = localRev ? localRev.name : rev.name;

            return (
              <div
                key={rev.id}
                id={`review-item-${rev.id}`}
                className="bg-dark-card border border-dark-border p-5 rounded-none flex flex-col justify-between space-y-4 shadow-sm hover:border-gold transition-colors duration-250"
              >
                <div className="space-y-3">
                  {/* Reviews rating block */}
                  <div className="flex items-center justify-between">
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`h-3.5 w-3.5 ${s <= rev.rating ? "text-gold fill-gold" : "text-slate-300"}`}
                        />
                      ))}
                    </div>

                    {rev.isVerified && (
                      <span className="text-[9px] font-mono uppercase bg-emerald-50 border border-emerald-200 text-emerald-800 px-2 py-0.5 rounded-none font-bold flex items-center gap-1">
                        <ShieldCheck className="h-3.5 w-3.5" /> {t.reviews.verified}
                      </span>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-semibold italic">
                    "{renderComment}"
                  </p>
                </div>

                {/* Voter client footer info */}
                <div className="flex items-center justify-between pt-3 border-t border-dark-border text-xs">
                  <div>
                    <h5 className="font-extrabold text-steel-blue leading-none uppercase tracking-wide">{renderName}</h5>
                    <span className="text-[10px] text-slate-550 font-mono font-bold block mt-1.5">{renderService}</span>
                  </div>

                  {/* Helpful voting widget */}
                  <button
                    type="button"
                    onClick={() => handleHelpful(rev.id)}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-none border font-mono text-[9px] uppercase font-bold transition-all duration-150 cursor-pointer ${
                      hasVoted
                        ? "bg-gold border-gold text-slate-800 font-extrabold"
                        : "bg-slate-50 hover:bg-slate-100 border-dark-border text-slate-600 hover:text-steel-blue"
                    }`}
                  >
                    <ThumbsUp className={`h-3 w-3 ${hasVoted ? "fill-slate-800" : ""}`} />
                    <span>{t.reviews.helpful} ({helpfulCount})</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Review writer panel */}
      <div className="lg:col-span-4" id="leave-feedback-card">
        <div className="bg-dark-card border border-dark-border p-6 rounded-none space-y-5 shadow-sm">
          <div className="space-y-1">
            <h4 className="text-sm font-black text-steel-blue flex items-center gap-1.5 uppercase tracking-wider">
              <Award className="h-5 w-5 text-steel-blue" /> {t.reviews.formTitle}
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed font-semibold">
              {t.reviews.formSub}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" id="feedback-form">
            <div>
              <label htmlFor="feedback-name-input" className="block text-[10px] font-mono font-bold uppercase text-slate-500 tracking-wider mb-1.5">
                {t.reviews.nameLabel}
              </label>
              <input
                id="feedback-name-input"
                type="text"
                className="w-full bg-white border border-dark-border focus:border-steel-blue rounded-none px-3.5 py-2 text-slate-800 placeholder-slate-400 outline-none text-xs sm:text-sm focus:ring-1 focus:ring-steel-blue/20 shadow-inner font-semibold"
                placeholder={t.reviews.namePlaceholder}
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            {/* Rating Star inputs */}
            <div>
              <span className="block text-[10px] font-mono font-bold uppercase text-slate-500 tracking-wider mb-1.5">
                {t.reviews.ratingLabel}
              </span>
              <div className="flex gap-1.5">
                {[1, 2, 3, 4, 5].map((starIdx) => (
                  <button
                    type="button"
                    key={starIdx}
                    id={`feedback-star-btn-${starIdx}`}
                    onClick={() => setRating(starIdx)}
                    className="p-1 hover:scale-110 transition-transform cursor-pointer"
                  >
                    <Star
                      className={`h-6 w-6 ${
                        starIdx <= rating ? "text-gold fill-gold" : "text-slate-300"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Category Select list */}
            <div>
              <label htmlFor="feedback-service-select" className="block text-[10px] font-mono font-bold uppercase text-slate-500 tracking-wider mb-1.5">
                {t.reviews.serviceLabel}
              </label>
              <select
                id="feedback-service-select"
                className="w-full bg-white border border-dark-border focus:border-steel-blue rounded-none px-2.5 py-2.5 text-slate-700 outline-none text-xs sm:text-sm cursor-pointer shadow-inner font-semibold"
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
              >
                {serviceOptions.map((opt) => (
                  <option key={opt} value={opt} className="bg-white text-slate-800">
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {/* Comment Body area */}
            <div>
              <label htmlFor="feedback-comment-input" className="block text-[10px] font-mono font-bold uppercase text-slate-500 tracking-wider mb-1.5">
                {t.reviews.commentLabel}
              </label>
              <textarea
                id="feedback-comment-input"
                rows={3}
                className="w-full bg-white border border-dark-border focus:border-steel-blue rounded-none p-3.5 text-slate-800 placeholder-slate-400 outline-none text-xs sm:text-sm focus:ring-1 focus:ring-steel-blue/20 shadow-inner font-semibold"
                placeholder={t.reviews.commentPlaceholder}
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              ></textarea>
            </div>

            <button
              type="submit"
              id="feedback-submit-btn"
              className="w-full flex items-center justify-center gap-2 bg-gold hover:bg-steel-blue text-slate-800 hover:text-white font-extrabold py-4 rounded-none text-xs uppercase tracking-widest transition-colors duration-250 cursor-pointer"
            >
              <Send className="h-3.5 w-3.5 text-current shrink-0" />
              <span>{t.reviews.btnSubmit}</span>
            </button>
          </form>

          {successMsg && (
            <div className="bg-emerald-50 border border-emerald-200 p-3.5 rounded-none text-xs text-emerald-800 flex items-center gap-1.5 font-mono uppercase text-[9px] font-bold">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>{t.reviews.success}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
