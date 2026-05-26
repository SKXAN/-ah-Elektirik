import React, { useState, useEffect, useRef } from "react";
import { 
  Camera, 
  UploadCloud, 
  Trash2, 
  Filter, 
  Calendar, 
  User, 
  CheckCircle, 
  HardHat, 
  Tag, 
  Plus, 
  X, 
  MessageSquare, 
  AlertCircle,
  Maximize2
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { GalleryItem } from "../types";
import { useLanguage, LOCALIZED_GALLERY } from "../LanguageContext";

export default function WorkGallery() {
  const { t, language, getLocalizedCategory } = useLanguage();
  
  const categoryOptions = language === "en" ? [
    "Socket & Switch Faults",
    "Fuse Box & Circuit Breaker",
    "Chandelier & Lighting",
    "Internet & Telephone Low Voltage",
    "Life-Saving RCD (Safe Relay)",
    "Rewiring & Cable Trunking",
    "Other / General"
  ] : [
    "Priz & Anahtar Arızaları",
    "Sigorta Panosu & Şafter",
    "Avize & Aydınlatma",
    "İnternet & Telefon Zayıf Akım",
    "Hayat Kurtaran Koruma Rölesi",
    "Kablo Yenileme & Kanal Çekimi",
    "Diğer / Genel"
  ];

  const [items, setItems] = useState<GalleryItem[]>([]);
  const [filterType, setFilterType] = useState<"all" | "usta" | "customer">("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("Tümü");
  
  // Lighthouse Lightbox state
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  // Upload Form State
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: categoryOptions[0],
    uploadedBy: "customer" as "usta" | "customer",
    uploaderName: "",
    badge: ""
  });
  
  // Image Drag 'n Drop / File Pick states
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync category selection with translated category list on language change
  useEffect(() => {
    setFormData((prev) => ({ ...prev, category: categoryOptions[0] }));
    setSelectedCategory("Tümü");
  }, [language]);

  // Load items from local storage on mount (or fall back to localized defaults)
  useEffect(() => {
    const saved = localStorage.getItem("hamza_usta_gallery");
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch (e) {
        setItems(LOCALIZED_GALLERY[language] || []);
      }
    } else {
      setItems(LOCALIZED_GALLERY[language] || []);
    }
  }, [language]);

  // Save items to local storage
  const saveItems = (updatedItems: GalleryItem[]) => {
    setItems(updatedItems);
    localStorage.setItem("hamza_usta_gallery", JSON.stringify(updatedItems));
  };

  // Handle drag events
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(false);
  };

  // Convert File to Base64 String
  const processImageFile = (file: File) => {
    if (!file) return;
    
    // Check if it is an image
    if (!file.type.startsWith("image/")) {
      const msg = language === "en" 
        ? "Only image files (*.png, *.jpg, *.jpeg, *.webp) are supported." 
        : "Yalnızca resim dosyaları (*.png, *.jpg, *.jpeg, *.webp) yükleyebilirsiniz.";
      setUploadError(msg);
      return;
    }

    // Limit size to 4MB for localStorage comfort
    if (file.size > 4 * 1024 * 1024) {
      const msg = language === "en"
        ? "File size exceeds the limit (Max 4MB). Please select a smaller file."
        : "Resim boyutu çok büyük (Maksimum 4MB). Lütfen daha küçük bir dosya seçin.";
      setUploadError(msg);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(reader.result as string);
      setUploadError(null);
    };
    reader.onerror = () => {
      const msg = language === "en" ? "Failed to parse the picture file." : "Resim okunurken bir hata oluştu.";
      setUploadError(msg);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processImageFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processImageFile(e.target.files[0]);
    }
  };

  // Submit Upload Form
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title.trim() || !formData.description.trim() || !formData.uploaderName.trim()) {
      setUploadError(t.gallery.errorFields);
      return;
    }

    if (!imagePreview) {
      setUploadError(t.gallery.errorPhoto);
      return;
    }

    const defaultBadge = formData.uploadedBy === "usta" 
      ? (language === "en" ? "⚡ Master's Touch" : "⚡ Sertifikalı İşçilik") 
      : (language === "en" ? "🙋 Client Post" : "🙋 Müşteri Paylaşımı");

    const newItem: GalleryItem = {
      id: `item-${Date.now()}`,
      title: formData.title.trim(),
      description: formData.description.trim(),
      imageUrl: imagePreview,
      category: formData.category,
      uploadedBy: formData.uploadedBy,
      uploaderName: formData.uploaderName.trim(),
      date: new Date().toISOString().split("T")[0],
      badge: formData.badge.trim() || defaultBadge
    };

    const updated = [newItem, ...items];
    saveItems(updated);

    // Reset Form
    setFormData({
      title: "",
      description: "",
      category: categoryOptions[0],
      uploadedBy: "customer",
      uploaderName: "",
      badge: ""
    });
    setImagePreview(null);
    setShowUploadForm(false);
    setUploadError(null);
  };

  // Delete item 
  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm(t.gallery.confirmDelete)) {
      const updated = items.filter(item => item.id !== id);
      saveItems(updated);
      if (activeItem?.id === id) {
        setActiveItem(null);
      }
    }
  };

  // Filter items based on selected criteria
  const filteredItems = items.filter(item => {
    const matchesType = 
      filterType === "all" || 
      (filterType === "usta" && item.uploadedBy === "usta") || 
      (filterType === "customer" && item.uploadedBy === "customer");
    
    // Check categorization fallback if category values of existing item matches across languages
    const normalizedSelectedCat = selectedCategory === "Tümü" || selectedCategory === "All" ? "Tümü" : selectedCategory;
    const itemCategoryTR = getLocalizedCategory(item.category);
    
    const matchesCategory = 
      normalizedSelectedCat === "Tümü" || 
      item.category === selectedCategory ||
      itemCategoryTR === selectedCategory;

    return matchesType && matchesCategory;
  });

  const whatsappPromptText = (titleValue: string) => {
    if (language === "en") {
      return `Hello Sah Electric, I would like to get more information and a price quote regarding your "${titleValue}" work showcased in your portfolio...`;
    }
    return `Merhaba Şah Elektrik, galerinizde gördüğüm "${titleValue}" çalışmanız hakkında bilgi ve fiyat almak istiyorum...`;
  };

  return (
    <div className="space-y-12" id="work-gallery-section">
      {/* SECTION HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
        <div className="space-y-3 text-left">
          <span className="inline-block px-3 py-1 border border-gold/45 text-white text-[10px] font-black tracking-[0.3em] uppercase bg-gold/15">
            {t.gallery.badge}
          </span>
          <h3 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tighter">
            {t.gallery.title}
          </h3>
          <p className="text-slate-300 text-sm max-w-2xl leading-relaxed font-semibold">
            {t.gallery.desc}
          </p>
        </div>

        {/* Action Button: Add Photo */}
        <button
          onClick={() => setShowUploadForm(!showUploadForm)}
          id="toggle-upload-btn"
          className="flex items-center justify-center gap-2 bg-gold hover:bg-white text-slate-950 font-extrabold px-6 py-4 text-xs uppercase tracking-widest transition-all duration-300 shadow-md cursor-pointer shrink-0 self-start md:self-end"
        >
          {showUploadForm ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
          <span>{showUploadForm ? t.gallery.btnShow : t.gallery.btnAdd}</span>
        </button>
      </div>

      {/* DYNAMIC UPLOAD FORM WRAPPER */}
      <AnimatePresence>
        {showUploadForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
            id="upload-form-container"
          >
            <div className="bg-dark-card border border-dark-border p-6 md:p-8 space-y-6 shadow-sm mb-6">
              <div className="flex items-center justify-between border-b border-dark-border pb-4">
                <div className="flex items-center gap-2.5">
                  <Camera className="h-5 w-5 text-steel-blue" />
                  <h4 className="text-base font-black text-steel-blue uppercase tracking-wider">{t.gallery.formTitle}</h4>
                </div>
                <span className="text-[10px] font-mono text-slate-500 font-semibold uppercase">💡 {t.gallery.formSub}</span>
              </div>

              <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Image upload left column */}
                <div className="lg:col-span-5 space-y-4">
                  <span className="block text-[10px] font-mono font-bold uppercase text-slate-500 tracking-wider">
                    {t.gallery.photoRequired}
                  </span>
                  
                  {/* Drag and drop interactive area */}
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`relative border-2 border-dashed rounded-none h-64 flex flex-col items-center justify-center p-6 text-center cursor-pointer transition-all ${
                      imagePreview 
                        ? "border-emerald-400 bg-emerald-50/10" 
                        : isDragActive 
                        ? "border-gold bg-gold/5" 
                        : "border-dark-border hover:border-gold bg-slate-50/50"
                    }`}
                  >
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      className="hidden"
                      accept="image/*"
                    />

                    {imagePreview ? (
                      <div className="absolute inset-0 w-full h-full p-2">
                        <img 
                          src={imagePreview} 
                          alt="Önizleme" 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setImagePreview(null);
                          }}
                          className="absolute top-4 right-4 bg-red-600 hover:bg-red-800 text-white p-1.5 rounded-none shadow-md cursor-pointer"
                          title="Fotoğrafı Kaldır"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-3 pointer-events-none">
                        <div className="w-12 h-12 rounded-full bg-slate-150 mx-auto flex items-center justify-center text-slate-400">
                          <UploadCloud className="h-6 w-6 text-slate-550" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-steel-blue">{t.gallery.boxTitle1}</p>
                          <p className="text-[10px] text-slate-500 font-semibold mt-1">{t.gallery.boxTitle2}</p>
                        </div>
                        <span className="inline-block text-[9px] font-mono bg-slate-100 px-2 py-0.5 text-slate-500 rounded-none uppercase">{t.gallery.specs}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Form metadata fields right column */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Role selector */}
                    <div>
                      <label className="block text-[10px] font-mono font-bold uppercase text-slate-500 tracking-wider mb-1.5 font-semibold">
                        {t.gallery.identityLabel}
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, uploadedBy: "usta", uploaderName: (language === "en" ? "Sah Electric" : "Şah Elektrik") }))}
                          className={`py-2 px-3 border text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                            formData.uploadedBy === "usta"
                              ? "bg-steel-blue border-steel-blue text-white"
                              : "bg-white border-dark-border text-slate-600 hover:text-steel-blue"
                          }`}
                        >
                          <HardHat className="h-3.5 w-3.5" />
                          <span>{t.gallery.identityUs}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, uploadedBy: "customer", uploaderName: "" }))}
                          className={`py-2 px-3 border text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                            formData.uploadedBy === "customer"
                              ? "bg-steel-blue border-steel-blue text-white"
                              : "bg-white border-dark-border text-slate-600 hover:text-steel-blue"
                          }`}
                        >
                          <User className="h-3.5 w-3.5" />
                          <span>{t.gallery.identityCustomer}</span>
                        </button>
                      </div>
                    </div>

                    {/* Paylaşan Adı */}
                    <div>
                      <label htmlFor="uploader-name-input" className="block text-[10px] font-mono font-bold uppercase text-slate-500 tracking-wider mb-1.5 font-semibold">
                        {t.gallery.nameLabel}
                      </label>
                      <input
                        id="uploader-name-input"
                        type="text"
                        required
                        className="w-full bg-white border border-dark-border focus:border-steel-blue rounded-none px-3.5 py-2 text-slate-800 placeholder-slate-400 outline-none text-xs sm:text-sm focus:ring-1 focus:ring-steel-blue/20 shadow-inner font-semibold"
                        placeholder={formData.uploadedBy === "usta" ? (language === "en" ? "e.g., Sah Electric" : "Örn: Şah Elektrik") : t.gallery.namePlaceholder}
                        value={formData.uploaderName}
                        onChange={(e) => setFormData(prev => ({ ...prev, uploaderName: e.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Proje Başlığı */}
                    <div>
                      <label htmlFor="project-title-input" className="block text-[10px] font-mono font-bold uppercase text-slate-500 tracking-wider mb-1.5 font-semibold">
                        {t.gallery.titleLabel}
                      </label>
                      <input
                        id="project-title-input"
                        type="text"
                        required
                        className="w-full bg-white border border-dark-border focus:border-steel-blue rounded-none px-3.5 py-2 text-slate-800 placeholder-slate-400 outline-none text-xs sm:text-sm focus:ring-1 focus:ring-steel-blue/20 shadow-inner font-semibold"
                        placeholder={t.gallery.titlePlaceholder}
                        value={formData.title}
                        onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                      />
                    </div>

                    {/* Kategori Seçimi */}
                    <div>
                      <label htmlFor="project-category-select" className="block text-[10px] font-mono font-bold uppercase text-slate-500 tracking-wider mb-1.5 font-semibold">
                        {t.gallery.catLabel}
                      </label>
                      <select
                        id="project-category-select"
                        className="w-full bg-white border border-dark-border focus:border-steel-blue rounded-none px-2.5 py-2 text-slate-700 outline-none text-xs sm:text-sm cursor-pointer shadow-inner font-semibold"
                        value={formData.category}
                        onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                      >
                        {categoryOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {/* Özel Rozet / Badge */}
                    <div>
                      <label htmlFor="project-badge-input" className="block text-[10px] font-mono font-bold uppercase text-slate-500 tracking-wider mb-1.5 font-semibold">
                        {t.gallery.badgeLabel}
                      </label>
                      <input
                        id="project-badge-input"
                        type="text"
                        className="w-full bg-white border border-dark-border focus:border-steel-blue rounded-none px-3.5 py-2 text-slate-800 placeholder-slate-400 outline-none text-xs sm:text-sm focus:ring-1 focus:ring-steel-blue/20 shadow-inner font-semibold"
                        placeholder={t.gallery.badgePlaceholder}
                        value={formData.badge}
                        onChange={(e) => setFormData(prev => ({ ...prev, badge: e.target.value }))}
                      />
                    </div>

                    {/* Detaylar Açıklama */}
                    <div>
                      <label htmlFor="project-desc-textarea" className="block text-[10px] font-mono font-bold uppercase text-slate-500 tracking-wider mb-1.5 font-semibold">
                        {t.gallery.summaryLabel}
                      </label>
                      <textarea
                        id="project-desc-textarea"
                        required
                        rows={3}
                        className="w-full bg-white border border-dark-border focus:border-steel-blue rounded-none p-3.5 text-slate-800 placeholder-slate-400 outline-none text-xs sm:text-sm focus:ring-1 focus:ring-steel-blue/20 shadow-inner font-semibold"
                        placeholder={t.gallery.summaryPlaceholder}
                        value={formData.description}
                        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                      ></textarea>
                    </div>
                  </div>

                  {uploadError && (
                    <div className="bg-red-50 border border-red-200 p-3 text-xs text-red-800 flex items-center gap-1.5 font-mono uppercase text-[9px] font-semibold">
                      <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
                      <span>{uploadError}</span>
                    </div>
                  )}

                  {/* Submit Buttons */}
                  <div className="flex items-center justify-end gap-3 pt-4 border-t border-dark-border font-semibold">
                    <button
                      type="button"
                      onClick={() => {
                        setShowUploadForm(false);
                        setImagePreview(null);
                        setUploadError(null);
                      }}
                      className="px-5 py-3 border border-dark-border text-xs font-bold uppercase tracking-wider text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                    >
                      {t.gallery.btnCancel}
                    </button>
                    <button
                      type="submit"
                      className="flex items-center gap-2 bg-gold hover:bg-steel-blue text-slate-900 hover:text-white font-extrabold px-6 py-3 text-xs uppercase tracking-widest transition-colors duration-250 cursor-pointer"
                    >
                      <CheckCircle className="h-4 w-4" />
                      {t.gallery.btnSubmit}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FILTER BUTTONS ROW */}
      <div className="bg-dark-card border border-dark-border p-4 flex flex-col sm:flex-row items-center justify-between gap-4" id="gallery-controls">
        {/* Source filter selectors */}
        <div className="flex flex-wrap items-center gap-1" id="author-filters">
          <span className="text-[10px] font-mono font-extrabold text-slate-500 uppercase tracking-widest mr-2 flex items-center gap-1">
            <Filter className="h-3 w-3 text-gold" /> {t.gallery.filterSender}
          </span>
          <button
            onClick={() => setFilterType("all")}
            className={`px-3 py-1.5 text-xs font-bold uppercase transition-all tracking-wider cursor-pointer ${
              filterType === "all"
                ? "bg-steel-blue text-white"
                : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-transparent"
            }`}
          >
            {t.gallery.filterAll} ({items.length})
          </button>
          
          <button
            onClick={() => setFilterType("usta")}
            className={`px-3 py-1.5 text-xs font-bold uppercase transition-all tracking-wider flex items-center gap-1 cursor-pointer ${
              filterType === "usta"
                ? "bg-steel-blue text-white"
                : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-transparent"
            }`}
          >
            <HardHat className="h-3.5 w-3.5 text-current" />
            <span>{t.gallery.filterMaster} ({items.filter(i => i.uploadedBy === "usta").length})</span>
          </button>

          <button
            onClick={() => setFilterType("customer")}
            className={`px-3 py-1.5 text-xs font-bold uppercase transition-all tracking-wider flex items-center gap-1 cursor-pointer ${
              filterType === "customer"
                ? "bg-steel-blue text-white"
                : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-transparent"
            }`}
          >
            <User className="h-3.5 w-3.5 text-current" />
            <span>{t.gallery.filterCustomer} ({items.filter(i => i.uploadedBy === "customer").length})</span>
          </button>
        </div>

        {/* Category Dropdown selector */}
        <div className="w-full sm:w-auto flex items-center justify-end gap-2" id="category-filters">
          <span className="text-[10px] font-mono font-extrabold text-slate-500 uppercase tracking-widest shrink-0">{t.gallery.filterCategory}</span>
          <select
            className="w-full sm:w-48 bg-white border border-dark-border text-slate-700 font-bold py-2 px-3 text-xs uppercase tracking-wide outline-none cursor-pointer"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="Tümü">{t.gallery.tabAll}</option>
            {categoryOptions.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* ITEMS GALLERY GRID */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" id="gallery-grid">
          {filteredItems.map((item) => {
            // Dynamic translation fallback for initial catalog items
            const localList = LOCALIZED_GALLERY[language] || [];
            const localizedItem = localList.find(i => i.id === item.id);

            const displayTitle = localizedItem ? localizedItem.title : item.title;
            const displayDescription = localizedItem ? localizedItem.description : item.description;
            const displayCategory = localizedItem ? localizedItem.category : getLocalizedCategory(item.category);
            const displayBadge = localizedItem ? localizedItem.badge : item.badge;
            const displayUploaderName = localizedItem ? localizedItem.uploaderName : item.uploaderName;

            return (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                onClick={() => setActiveItem(item)}
                id={`gallery-card-${item.id}`}
                className="group bg-dark-card border border-dark-border flex flex-col overflow-hidden shadow-sm hover:border-gold transition-colors duration-300 cursor-pointer h-full relative"
              >
                {/* Image box with visual badges */}
                <div className="relative h-48 overflow-hidden bg-slate-100 shrink-0">
                  <img
                    src={item.imageUrl}
                    alt={displayTitle}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Visual indicator badge in front */}
                  {displayBadge && (
                    <span className="absolute top-3 left-3 bg-steel-blue text-white text-[9px] font-mono font-black uppercase tracking-wider px-2 py-1 select-none">
                      {displayBadge}
                    </span>
                  )}

                  {/* Uploaded By badge on bottom right represent state */}
                  <span className={`absolute bottom-3 right-3 text-[9px] font-mono uppercase font-black px-2 py-0.5 border flex items-center gap-1 shadow-sm ${
                    item.uploadedBy === "usta" 
                      ? "bg-amber-100 border-amber-300 text-amber-900" 
                      : "bg-cyan-50 border-cyan-250 text-cyan-900"
                  }`}>
                    {item.uploadedBy === "usta" ? <HardHat className="h-3 w-3 shrink-0" /> : <User className="h-3 w-3 shrink-0" />}
                    <span>{item.uploadedBy === "usta" ? t.gallery.filterMaster : t.gallery.filterCustomer}</span>
                  </span>

                  <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-white/90 text-steel-blue flex items-center justify-center shadow-md transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      <Maximize2 className="h-4 w-4" />
                    </div>
                  </div>
                </div>

                {/* CARD CONTENTS Column layout */}
                <div className="p-4 flex flex-col justify-between flex-grow space-y-3">
                  <div className="space-y-1.5">
                    <span className="text-[9px] font-mono font-semibold uppercase text-slate-500 tracking-wider flex items-center gap-1">
                      <Tag className="h-2.5 w-2.5 text-gold" /> {displayCategory}
                    </span>
                    <h4 className="text-sm font-black text-steel-blue uppercase tracking-tight line-clamp-1 group-hover:text-gold transition-colors duration-200">
                      {displayTitle}
                    </h4>
                    <p className="text-xs text-slate-600 font-semibold leading-relaxed line-clamp-2">
                      {displayDescription}
                    </p>
                  </div>

                  {/* Card footer date and author details */}
                  <div className="flex items-center justify-between pt-2.5 border-t border-dark-border text-[10px] text-slate-500">
                    <span className="font-extrabold flex items-center gap-1 text-steel-blue leading-none">
                      <User className="h-3 w-3 text-slate-400 shrink-0" /> {displayUploaderName}
                    </span>
                    <span className="flex items-center gap-0.5 font-mono text-slate-450">
                      <Calendar className="h-3 w-3 text-slate-400 shrink-0" /> {item.date}
                    </span>
                  </div>
                </div>

                {/* Delete button (only visible for user's added ones context locally for quick testing reset) */}
                {item.uploadedBy === "customer" && item.id.startsWith("item-") && (
                  <button
                    onClick={(e) => handleDelete(item.id, e)}
                    className="absolute top-3 right-3 bg-red-600 hover:bg-red-800 text-white p-1 rounded-none shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    title="Sil"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                )}
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div className="border border-white/10 p-12 text-center" id="empty-gallery">
          <Camera className="h-10 w-10 text-slate-500 mx-auto opacity-40 mb-3" />
          <h5 className="text-sm font-extrabold text-white uppercase tracking-wider mb-1">{t.gallery.emptyTitle}</h5>
          <p className="text-xs text-slate-400 font-semibold">{t.gallery.emptySub}</p>
        </div>
      )}

      {/* DETAILED LIGHTBOX MODAL */}
      <AnimatePresence>
        {activeItem && (() => {
          const localList = LOCALIZED_GALLERY[language] || [];
          const localizedItem = localList.find(i => i.id === activeItem.id);

          const displayTitle = localizedItem ? localizedItem.title : activeItem.title;
          const displayDescription = localizedItem ? localizedItem.description : activeItem.description;
          const displayCategory = localizedItem ? localizedItem.category : getLocalizedCategory(activeItem.category);
          const displayBadge = localizedItem ? localizedItem.badge : activeItem.badge;
          const displayUploaderName = localizedItem ? localizedItem.uploaderName : activeItem.uploaderName;

          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveItem(null)}
              className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
              id="lightbox-scaffold"
            >
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white text-slate-800 rounded-none w-full max-w-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row border border-white/20"
                id="lightbox-card-panel"
              >
                {/* Image side */}
                <div className="md:w-1/2 relative h-64 md:h-auto bg-slate-950 flex items-center">
                  <img
                    src={activeItem.imageUrl}
                    alt={displayTitle}
                    className="w-full h-full object-cover max-h-[80vh]"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Badges on top of lightroom image */}
                  {displayBadge && (
                    <span className="absolute top-4 left-4 bg-steel-blue text-white text-[9px] font-mono font-black uppercase tracking-wider px-2.5 py-1">
                      {displayBadge}
                    </span>
                  )}
                </div>

                {/* Contents side */}
                <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold bg-slate-100 border border-dark-border text-slate-600 px-2 py-1 uppercase rounded-none tracking-wide">
                        {displayCategory}
                      </span>
                      <button
                        onClick={() => setActiveItem(null)}
                        className="text-slate-400 hover:text-slate-800 transition-colors p-1 cursor-pointer"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xl font-black text-steel-blue uppercase tracking-tight">
                        {displayTitle}
                      </h3>
                      <div className="flex items-center gap-4 text-xs text-slate-500 font-semibold">
                        <span className="flex items-center gap-1">
                          <User className="h-3.5 w-3.5 text-gold shrink-0" />
                          <span className="font-extrabold text-slate-755 font-sans leading-none">{displayUploaderName}</span>
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-0.5 font-mono">
                          <Calendar className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                          {activeItem.date}
                        </span>
                      </div>
                    </div>

                    <div className="border-t border-dark-border pt-4">
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-semibold">
                        {displayDescription}
                      </p>
                    </div>
                  </div>

                  {/* CTA Hook: Ask about this project on WhatsApp */}
                  <div className="pt-4 border-t border-dark-border space-y-3">
                    <p className="text-[11px] text-slate-500 font-semibold italic">
                      {t.gallery.lightboxPrompt}
                    </p>
                    <a
                      href={`https://wa.me/905357771555?text=${encodeURIComponent(whatsappPromptText(displayTitle))}`}
                      target="_blank"
                      rel="noreferrer referrer"
                      className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 px-4 rounded-none text-xs uppercase tracking-wider transition-colors shadow-sm cursor-pointer"
                    >
                      <MessageSquare className="h-4 w-4 fill-white/10" />
                      <span>{t.gallery.lightboxButton}</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
    </div>
  );
}
