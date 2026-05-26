import React, { createContext, useContext, useState, useEffect } from "react";

export type Language = "tr" | "en";

export interface TranslationType {
  header: {
    title: string;
    subtitle: string;
    about: string;
    services: string;
    gallery: string;
    reviews: string;
    callNow: string;
  };
  hero: {
    badge: string;
    titleStart: string;
    titleBold: string;
    titleEnd: string;
    desc: string;
    btnCall: string;
    btnWhatsapp: string;
  };
  about: {
    badge: string;
    title: string;
    desc: string;
    cardTitle: string;
    cardDesc: string;
    badgeTse: string;
    badgeSatisfaction: string;
    missionTitle: string;
    missionDesc: string;
    visionTitle: string;
    visionDesc: string;
  };
  services: {
    badge: string;
    title: string;
    desc: string;
    scope: string;
    btnDetails: string;
    btnClose: string;
  };
  gallery: {
    badge: string;
    title: string;
    desc: string;
    btnAdd: string;
    btnShow: string;
    formTitle: string;
    formSub: string;
    photoRequired: string;
    boxTitle1: string;
    boxTitle2: string;
    specs: string;
    identityLabel: string;
    identityUs: string;
    identityCustomer: string;
    nameLabel: string;
    namePlaceholder: string;
    titleLabel: string;
    titlePlaceholder: string;
    catLabel: string;
    badgeLabel: string;
    badgePlaceholder: string;
    summaryLabel: string;
    summaryPlaceholder: string;
    errorFields: string;
    errorPhoto: string;
    confirmDelete: string;
    btnCancel: string;
    btnSubmit: string;
    filterSender: string;
    filterAll: string;
    filterMaster: string;
    filterCustomer: string;
    filterCategory: string;
    emptyTitle: string;
    emptySub: string;
    lightboxPrompt: string;
    lightboxButton: string;
    tabAll: string;
  };
  reviews: {
    title: string;
    totalBadge: string;
    verified: string;
    helpful: string;
    formTitle: string;
    formSub: string;
    nameLabel: string;
    namePlaceholder: string;
    ratingLabel: string;
    serviceLabel: string;
    commentLabel: string;
    commentPlaceholder: string;
    btnSubmit: string;
    success: string;
  };
  safety: {
    title: string;
  };
  footer: {
    cop: string;
    desc: string;
    badgeTse: string;
    badgeSatisfaction: string;
  };
}

const translations: Record<Language, TranslationType> = {
  tr: {
    header: {
      title: "ŞAH ELEKTRİK",
      subtitle: "7/24 ACİL SERVİS",
      about: "Hakkımızda",
      services: "Hizmetlerimiz",
      gallery: "Yaptığımız İşler",
      reviews: "Yorumlar",
      callNow: "ŞİMDİ ARA:",
    },
    hero: {
      badge: "7/24 MOBİL ACİL SERVİS",
      titleStart: "Elektrikte",
      titleBold: "Kesintisiz",
      titleEnd: "Çözüm.",
      desc: "Ankara İncek ve Çayyolu genelinde acil elektrik arızaları ve her türlü elektrik işlemleri için Şah Elektrik 7/24 hizmetinizde. En hızlı teknik destek!",
      btnCall: "ŞİMDİ ELEKTRİKÇİ ÇAĞIR",
      btnWhatsapp: "WhatsApp'tan Konum At",
    },
    about: {
      badge: "BİZ KİMİZ?",
      title: "35 Yıllık Tecrübe, Değişmeyen Hizmet Anlayışı",
      desc: "1990 yılında adım attığımız meslek hayatımızda; kendi girişimlerimizden özel sektöre, uluslararası şirketlerden kamu kurumlarına kadar uzanan geniş bir yelpazede derin bir tecrübe edindik. Bugün, 35 yılı aşan bu eşsiz bilgi birikimi ve vizyonla, kendi markamızın çatısı altında sizlerle yeniden buluşmanın gururunu yaşıyoruz.",
      cardTitle: "USTALIK VE GÜVEN",
      cardDesc: "Şah Elektrik markası, kaliteli işçilik ve dürüst esnaflık prensipleri üzerine kurulmuştur. Profesyonel ekibimiz, İncek, Çayyolu ve çevre bölgelerdeki acil müdahaleleri zamanında tamamlar. TSE onaylı yanmaz korumalı malzemelerle kalıcı ve garantili çözümler sunuyoruz.",
      badgeTse: "TSE Belgeli",
      badgeSatisfaction: "%100 Memnuniyet",
      missionTitle: "MİSYONUMUZ",
      missionDesc: "Can ve mal güvenliğini en üst planda tutarak, elektrik arızalarına en inovatif ve süratli yollarla müdahale etmek; dürüst, şeffaf fiyatlandırma politikasıyla komşularımızın güvenini her onarımda yeniden kazanmaktır.",
      visionTitle: "VİZYONUMUZ",
      visionDesc: "Ankara İncek ve Çayyolu genelinde acil elektrik denince ilk akla gelen güven limanı olmak; kaliteli müşteri memnuniyetini sürdürülebilir bir şekilde sağlayarak sektörün lider teknik kuruluşu haline gelmektir.",
    },
    services: {
      badge: "GENİŞ HİZMET KATALOĞU",
      title: "NİTELİKLİ ELEKTRİK HİZMETLERİMİZ",
      desc: "Şah Elektrik, her türlü acil arıza ve planlı kurulum servisini TSE standartlarına uygun dayanıklı parçalarla garantili gerçekleştirir.",
      scope: "İŞLEM KAPSAMI:",
      btnDetails: "HİZMET DETAYI",
      btnClose: "KAPAT",
    },
    gallery: {
      badge: "ÇALIŞMA GALERİMİZ",
      title: "YAPTIDIĞIMIZ İŞLER & KANITLAR",
      desc: "Şah Elektrik ve ekibinin Çayyolu'nda gerçekleştirdiği güncel montaj, pano yenileme ve arıza giderme çalışmalarının canlı galerisi. Hem bizlerin hem de memnun müşterilerimizin paylaştığı fotoğraflarla güveni yerinde görün.",
      btnAdd: "Fotoğraf / Çalışma Ekle",
      btnShow: "Galeriyi Göster",
      formTitle: "Fotoğraflı Çalışma Ekle",
      formSub: "Dosyayı Sürükleyin veya Seçin",
      photoRequired: "Çalışma Fotoğrafı (Zorunlu):",
      boxTitle1: "Resmi buraya sürükleyip bırakın",
      boxTitle2: "veya tıklayarak dosya seçin",
      specs: "PNG, JPG, WEBP (Maks 4MB)",
      identityLabel: "Fotoğrafı Paylaşan Kimliği:",
      identityUs: "Biz (Usta)",
      identityCustomer: "Müşteri",
      nameLabel: "Paylaşan Kişi / Başlık:",
      namePlaceholder: "Örn: Caner K. (Konutkent)",
      titleLabel: "Çalışma / Proje Adı:",
      titlePlaceholder: "Örn: Mutfak Ankastre Sıcak Hat Kurulumu",
      catLabel: "Hizmet Kategorisi:",
      badgeLabel: "İş Ölçütü / Durum Rozeti (İsteğe Bağlı):",
      badgePlaceholder: "Örn: 💡 %100 Yanmaz Kablo veya ⚡ Hızlı Acil Müdahale",
      summaryLabel: "Yapılan İşlemin Özeti:",
      summaryPlaceholder: "Yapılan elektrik çalışmasını, hangi malzemeleri kullandığınızı veya ustanın müdahalesini buraya yazın...",
      errorFields: "Lütfen tüm zorunlu alanları eksiksiz doldurun.",
      errorPhoto: "Lütfen bir çalışma fotoğrafı yükleyin (Sürükleyip bırakarak veya tıklayarak).",
      confirmDelete: "Bu çalışma fotoğrafını galeriden silmek istediğinize emin misiniz?",
      btnCancel: "Vazgeç",
      btnSubmit: "Yükle & Yayınla",
      filterSender: "GÖNDEREN:",
      filterAll: "TÜMÜ",
      filterCategory: "KATEGORİ:",
      filterMaster: "HAMZA USTA",
      emptyTitle: "Seçilen Filtreye Uygun İş Bulunamadı",
      emptySub: "Bu kategoride veya gönderen tipinde henüz bir çalışma eklenmemiş.",
      lightboxPrompt: "💡 \"Benim de evimde/villamda böyle bir elektrik uygulamasına ihtiyacım var\" diyorsanız hemen ustayla iletişime geçin:",
      lightboxButton: "WhatsApp İle Bu İşi Sor / Fiyat Al",
      filterCustomer: "MÜŞTERİ",
      tabAll: "Tüm Hizmetler",
    },
    reviews: {
      title: "MÜHENDİS REFERANSLARI & YORUMLAR",
      totalBadge: "Toplam {count} Gerçek Geri Bildirim",
      verified: "ONAYLI MÜŞTERİ",
      helpful: "Faydalı",
      formTitle: "Tecrübenizi Paylaşın",
      formSub: "Şah Elektrik ekibi adresten ayrıldıktan sonra aldığınız hizmet kalitesini değerlendirerek diğer komşularımıza rehberlik edin.",
      nameLabel: "Adınız Soyadınız:",
      namePlaceholder: "Örn: Ahmet K.",
      ratingLabel: "Yıldız Puanınız:",
      serviceLabel: "Aldığınız Hizmet Türü:",
      commentLabel: "Değerlendirmeniz / Yorumunuz:",
      commentPlaceholder: "Ustanın hızından, temizliğinden, malzeme kalitesinden veya genel tavrından bahsedebilirsiniz...",
      btnSubmit: "Yorumu Gönder",
      success: "Değerlendirmeniz hemen onaylandı ve listede yayınlandı!",
    },
    safety: {
      title: "Acil Durum Elektrik Kılavuzu & SSS",
    },
    footer: {
      cop: "© 2026 Şah Elektrik & Acil Servis",
      desc: "Şah Group bünyesinde tüm Ankara İncek ve Çayyolu bölgesinde 7/24 hizmet sağlamaktadır.",
      badgeTse: "TSE Belgeli Bağlantılar",
      badgeSatisfaction: "Güvenli & Hızlı Çözüm",
    },
  },
  en: {
    header: {
      title: "SAH ELECTRIC",
      subtitle: "24/7 EMERGENCY SERVICE",
      about: "About Us",
      services: "Our Services",
      gallery: "Our Works",
      reviews: "Reviews",
      callNow: "CALL NOW:",
    },
    hero: {
      badge: "24/7 MOBILE EMERGENCY SERVICE",
      titleStart: "Uninterrupted",
      titleBold: "Solutions",
      titleEnd: "in Electricity.",
      desc: "For emergency electrical failures and all electrical configurations across Ankara İncek and Çayyolu, Şah Elektrik is at your service 24/7. Speediest technical support!",
      btnCall: "CALL AN ELECTRICIAN NOW",
      btnWhatsapp: "Send Location via WhatsApp",
    },
    about: {
      badge: "WHO ARE WE?",
      title: "35 Years of Experience, Unchanging Service Quality",
      desc: "In our professional career which started in 1990, we accumulated deep experience in a wide spectrum, from our own initiatives to the private sector, and from international corporations to public entities. Today, with this unique expertise and vision spanning over 35 years, we are proud to welcome you under our own brand.",
      cardTitle: "CRAFTSMANSHIP & TRUST",
      cardDesc: "The Şah Elektrik brand is established upon principles of premier craftsmanship and honest commercial etiquette. Our professional expert team completes emergency interventions on time across İncek, Çayyolu, and neighboring regions. We offer permanent and guaranteed solutions with TSE-certified fireproof shielded components.",
      badgeTse: "TSE Certified",
      badgeSatisfaction: "100% Satisfaction",
      missionTitle: "OUR MISSION",
      missionDesc: "To prioritize physical safety of life and properties above all and respond to electrical faults in the most innovative and swiftest ways; continuously reclaiming our neighbors' trust through our direct, transparent pricing policy in every repair.",
      visionTitle: "OUR VISION",
      visionDesc: "To remain the absolute first safe haven for emergency electricity across Ankara İncek and Çayyolu districts; growing into the pioneering technical installation entity of the industry by sustainably upholding flawless customer care.",
    },
    services: {
      badge: "WIDE SERVICES DIRECTORY",
      title: "QUALIFIED ELECTRICAL DISPATCH SERVICES",
      desc: "Şah Elektrik guarantees all varieties of emergency failure diagnostics and planned structural installations using robust materials compliant with TSE directives.",
      scope: "OPERATIONAL SCOPE:",
      btnDetails: "SERVICE DETAILS",
      btnClose: "CLOSE",
    },
    gallery: {
      badge: "OUR WORK SHOWCASE",
      title: "COMPLETED WORKS & VERIFIED PROOFS",
      desc: "Live stream of current wiring installations, breaker renewals, and electrical problem-solving projects completed by Şah Elektrik in Çayyolu. Witness our quality of work with photos uploaded directly by us and our satisfied local patrons.",
      btnAdd: "Add Photo / Project",
      btnShow: "Show Gallery",
      formTitle: "Add Project with Photo",
      formSub: "Drag & Drop or Select Your File",
      photoRequired: "Work Photo (Required):",
      boxTitle1: "Drag the picture file and drop here",
      boxTitle2: "or click to select manually",
      specs: "PNG, JPG, WEBP (Max 4MB)",
      identityLabel: "Uploader Identity:",
      identityUs: "Us (Master)",
      identityCustomer: "Customer",
      nameLabel: "Your Name / Title:",
      namePlaceholder: "e.g., Caner K. (Konutkent)",
      titleLabel: "Work / Project Title:",
      titlePlaceholder: "e.g., Warm Counter COB LED Installation",
      catLabel: "Service Category:",
      badgeLabel: "Work Metric / Status Badge (Optional):",
      badgePlaceholder: "e.g., 💡 100% Flame-Retardant Cabling or ⚡ Speedy Support",
      summaryLabel: "Summary of Completed Work:",
      summaryPlaceholder: "Describe the electrical work, materials utilized, or the repair processes executed by the technician...",
      errorFields: "Please print all required input fields completely.",
      errorPhoto: "Please select/drop a work photo before submitting.",
      confirmDelete: "Are you certain you want to remove this project photo from the gallery archive?",
      btnCancel: "Cancel",
      btnSubmit: "Upload & Publish",
      filterSender: "SENDER:",
      filterAll: "ALL",
      filterCategory: "CATEGORY:",
      filterMaster: "HAMZA USTA",
      emptyTitle: "No Projects Found Matching Selected Filter",
      emptySub: "No showcase elements have been registered under this category or sender filter yet.",
      lightboxPrompt: "💡 If you are also in need of a similar premium electrical implementation in your own home/apartment, connect immediately:",
      lightboxButton: "Ask About This Work / Get Quote on WhatsApp",
      filterCustomer: "CUSTOMER",
      tabAll: "All Services",
    },
    reviews: {
      title: "ENGINEER ENDORSEMENTS & REVIEWS",
      totalBadge: "Total {count} Genuine Feedbacks",
      verified: "VERIFIED CUSTOMER",
      helpful: "Helpful",
      formTitle: "Share Your Experience",
      formSub: "Rate the performance of physical service after the Şah Elektrik group leaves to guide other neighbors.",
      nameLabel: "Your Full Name:",
      namePlaceholder: "e.g., Alex J.",
      ratingLabel: "Your Star Score:",
      serviceLabel: "Acquired Service Type:",
      commentLabel: "Your Analysis / Review Comment:",
      commentPlaceholder: "Tell us about the electrician's promptness, cleanliness, material quality, or friendly customer support conduct...",
      btnSubmit: "Submit Review",
      success: "Your input has been automatically approved and is live on our ratings board!",
    },
    safety: {
      title: "Emergency Electrical Manual & FAQ",
    },
    footer: {
      cop: "© 2026 Şah Electric & Emergency Care",
      desc: "Providing 7/24 premium service and technical backup under the umbrella of Sah Group in İncek & Çayyolu.",
      badgeTse: "TSE Certified Connections",
      badgeSatisfaction: "Safe & Quick Installations",
    },
  },
};

// CATEGORIES TRANSLATION MAP
const CATEGORY_TRANSLATIONS: Record<Language, Record<string, string>> = {
  tr: {
    "Priz & Anahtar Arızaları": "Priz & Anahtar Arızaları",
    "Sigorta Panosu & Şafter": "Sigorta Panosu & Şafter",
    "Avize & Aydınlatma": "Avize & Aydınlatma",
    "İnternet & Telefon Zayıf Akım": "İnternet & Telefon Zayıf Akım",
    "Hayat Kurtaran Koruma Rölesi": "Hayat Kurtaran Koruma Rölesi",
    "Kablo Yenileme & Kanal Çekimi": "Kablo Yenileme & Kanal Çekimi",
    "Diğer / Genel": "Diğer / Genel",
    "Bilinmiyor / Diğer": "Bilinmiyor / Diğer",
  },
  en: {
    "Priz & Anahtar Arızaları": "Socket & Switch Faults",
    "Sigorta Panosu & Şafter": "Fuse Box & Circuit Breaker",
    "Avize & Aydınlatma": "Chandelier & Lighting",
    "İnternet & Telefon Zayıf Akım": "Internet & Telephone Low Voltage",
    "Hayat Kurtaran Koruma Rölesi": "Life-Saving RCD (Safe Relay)",
    "Kablo Yenileme & Kanal Çekimi": "Rewiring & Cable Trunking",
    "Diğer / Genel": "Other / General",
    "Bilinmiyor / Diğer": "Unknown / Other",
  },
};

// SERVICES TRANSLATION DATA
export const LOCALIZED_SERVICES: Record<Language, any[]> = {
  tr: [
    {
      id: "priz-anahtar",
      name: "Priz & Anahtar Arızaları",
      icon: "Plug",
      description: "Kıvılcım çıkartan prizler, yerinden oynayan anahtarlar, erimiş klemensler ve bölgesel hat kesintileri.",
      basePrice: "400 TL - 750 TL",
      typicalTasks: ["Hasarlı priz değişimi", "Gevşek buat bağlantılarının sıkılması", "Yanmış klemens yenileme", "Sıva üstü priz montajı"]
    },
    {
      id: "sigorta-salter",
      name: "Sigorta Panosu & Şafter",
      icon: "ShieldAlert",
      description: "Sürekli atan sigortalar, bozulan kaçak akım röleleri ve aşırı yüklenme kaynaklı şalter kaynaklı elektrik kesintileri.",
      basePrice: "600 TL - 1200 TL",
      typicalTasks: ["Kaçak akım rölesi (30mA) değişimi", "Atan ana sigorta değişimi", "Pano içi kabloların düzenlenmesi", "Yüksek amperajlı şalter montajı"]
    },
    {
      id: "avize-aydinlatma",
      name: "Avize, Led & Spot Aydınlatma",
      icon: "Lightbulb",
      description: "Modern kristal ve salkım avize montajları, dekoratif asma tavan şerit LED ve COB LED uygulamaları, gömme spot aydınlatma armatür değişimi ile bahçe armatür kurulumları.",
      basePrice: "500 TL - 900 TL",
      typicalTasks: ["Ağır avize çelik askı tespiti/montajı", "LED trafo yenileme ve şerit LED çekimi", "Gömme asma tavan spot lambası montajı", "Sensörlü koridor lambası ve dimmer kurulumu"]
    },
    {
      id: "internet-telefon",
      name: "İnternet & Telefon Zayıf Akım",
      icon: "Wifi",
      description: "Hız düşüklüğü yaratan eski kabloların Cat6 ile değiştirilmesi, telefon kutusu (krone) çakımı, modem bağlantı sorunları.",
      basePrice: "600 TL - 1500 TL",
      typicalTasks: ["Ankastre kutusundan eve Cat6 kablo çekilmesi", "RJ45/RJ11 jak çakılması ve priz montajı", "Krone reglet bağlantı yenileme", "Kablosuz sinyal güçlendirici montajı"]
    },
    {
      id: "kacak-akim",
      name: "Hayat Kurtaran Koruma Rölesi",
      icon: "Zap",
      description: "Elektrik çarpmalarına karşı insan hayatını koruyan, kaçak elektrikte enerjiyi kesen röle testleri ve acil değişimleri.",
      basePrice: "650 TL - 1100 TL",
      typicalTasks: ["Kaçak akım kaçak test cihazı ile miliamper ölçümü", "Topraklama prizi nötr hat kontrolü", "Hatalı sıfırlama işlemlerinin düzeltilmesi"]
    },
    {
      id: "kablo-tesisat",
      name: "Kablo Yenileme & Kanal Çekimi",
      icon: "Wrench",
      description: "Yıpranmış veya aşırı ısınmış iç tesisat kablolarının susta ile borulardan çekilerek yanmaz kablolarla değişimi.",
      basePrice: "1200 TL+",
      typicalTasks: ["Sıva altı yanmış priz hatlarının çekilmesi", "Klima ve kombi için sigortalı ek hat çekimi", "Duvar üstü dekoratif kablo kanalı döşenmesi"]
    },
    {
      id: "kamera-uydu",
      name: "Kamera & Uydu Sistemleri",
      icon: "Video",
      description: "IP ve AHD güvenlik kamerası montajı ve arızaları, bina içi merkezi uydu (multiswitch) dağıtım sistemleri kurulumu, hassas LNB değişimleri ve sinyal yön ayarlarının yapılması.",
      basePrice: "500 TL - 1200 TL",
      typicalTasks: ["Merkezi uydu santrali (multiswitch) arıza kontrolü", "IP / AHD kamera montajı ve açısı odaklama ayarı", "LNB değişimi ve çanak anten yön hassas frekans ayarı", "Kayıt cihazı (DVR/NVR) ve internet mobil izleme kurulumu"]
    },
    {
      id: "motor-ariza",
      name: "AC & DC Motor Arızaları",
      icon: "Cpu",
      description: "Sanayi ve ev tipi monofaze/trifaze AC motor, DC motor sargı ve mil kontrolü, kalkış kondansatörü arızaları, rulman değişimi ve motor klemens kutusu bağlantılarının yenilenmesi.",
      basePrice: "800 TL - 2500 TL",
      typicalTasks: ["Motor kalkış/daimi kutu kondansatör değişimi", "Trifaze motorlarda faz sırası tespiti ve yön değişimi", "Klemens kutusu erimiş köprü ve yanık kabloların yenilenmesi", "Rulman sıkışma kontrolü ve sargı izolasyon testleri"]
    },
    {
      id: "kontrol-koruma",
      name: "Elektrik Koruma & Kontrol Sistemleri (Kontaktör, Termik)",
      icon: "Sliders",
      description: "Kontaktör yapışması, termik röle akım sınır ayarsızlıkları, zaman rölesi devresi aksaklıkları, kumanda panosu elemanlarının teşhisi, bakımı ve acil eleman değişimleri.",
      basePrice: "750 TL - 1800 TL",
      typicalTasks: ["Kontaktör bobin değişimi ve kontak yüzeylerinin yenilenmesi", "Termik röle akım ayarı ve aşırı yük koruma testi", "Kumanda devresi acil stop butonu ve sinyal lambası montajı", "Otomatik transfer şalteri (ATS) kumanda arıza giderme servisi"]
    },
    {
      id: "elektrikli-isiticilar",
      name: "Elektrikli Isıtıcılar",
      icon: "Flame",
      description: "Ev tipi konvektörler, sanayi tipi elektrikli radyatörler, ani su ısıtıcıları, termosifon ve şofben rezistans arızaları ile termostat ayar ve güvenlik limit switch değişimleri.",
      basePrice: "600 TL - 1300 TL",
      typicalTasks: ["Şofben ve termosifon içi delik/yanık rezistans sökümü ve değişimi", "Emniyet termostatı ve aşırı ısınma koruyucu emniyet değişimi", "Yüksek akım çeken enerji kabloları ve sigorta ek ekipman değişimi", "Termostat kalibrasyon testi ve sıcaklık kontrol doğrulaması"]
    },
    {
      id: "ups-regulator",
      name: "UPS & Regülatör Kurulum Montajı",
      icon: "Activity",
      description: "UPS (Kesintisiz Güç Kaynağı) akü değişimi ve devreye alma, voltaj dalgalanmalarına karşı koruyucu regülatör montajı, bypass şalteri entegrasyonu ve kararlı yük tespiti.",
      basePrice: "900 TL - 2800 TL",
      typicalTasks: ["Kesintisiz güç kaynağı (UPS) akü grubu değişimi ve şarj testi", "Kombi ve hassas cihazlar için voltaj regülatörü bağlantısı", "Manuel bypass şalteri ve güç aktarım panosu montajı", "Giriş/çıkış gerilim dalgalanması ölçümü ve şebeke senkronizasyon kontrolü"]
    },
    {
      id: "redresor-inverter",
      name: "Redresör & İnverter Kurulum Montajı",
      icon: "BatteryCharging",
      description: "Endüstriyel redresör doğrultucu kurulumu, DC güç kaynakları montaj arıza tespiti, solar ve akü destekli şebeke dışı/şebeke içi inverter montajı, şarj regülatörü ve transfer entegrasyonu.",
      basePrice: "1100 TL - 3500 TL",
      typicalTasks: [
        "Redresör doğrultucu ünitelerinin montajı, faz kontrolü ve akım ayarları",
        "İnverter (evirici) DC/AC dönüşüm testi ve devreye alma işlemleri",
        "Akü şarj regülatörleri ve akü bankası balans kablolama işlemleri",
        "Şebeke izolasyonu, otomatik transfer pano (ATS) inverter bağlantıları"
      ]
    },
    {
      id: "solar-dalgic-pompa",
      name: "Su Kuyuları İçin Solar Dalgıç Pompa Kurulumu",
      icon: "Droplets",
      description: "Güneş enerjili (solar) dalgıç pompa sistemlerinin su kuyularına kurulumu, güneş paneli montaj profil montajı, solar pompa sürücüsü (drive) ayarları, kablolama ve su debisi kontrolleri.",
      basePrice: "1500 TL - 4500 TL",
      typicalTasks: [
        "Kuyu derinliğine uygun solar panel güç tespiti ve profil sehpa montajı",
        "Güneş enerjili dalgıç pompa (solar drive) sürücüsü devreye alma",
        "Kuyu içi zırhlı enerji kablosu çekimi ve sıvı seviye elektrodu montajı",
        "Yüksek koruma sınıfı, DC parafudr ve sigortalı solar kontrol panosu bağlantısı"
      ]
    }
  ],
  en: [
    {
      id: "priz-anahtar",
      name: "Socket & Switch Faults",
      icon: "Plug",
      description: "Sparking outlets, loose-fitting switches, melted connectors, and localized electrical circuit failures.",
      basePrice: "400 TL - 750 TL",
      typicalTasks: ["Damaged socket replacement", "Tightening of loose junction box cable terminals", "Renewing melted connector blocks", "Surface-mount appliance outlet installation"]
    },
    {
      id: "sigorta-salter",
      name: "Fuse Box & Circuit Breaker",
      icon: "ShieldAlert",
      description: "Frequently tripping fuses, malfunctioning Residual Current Devices (RCD), and power cuts due to excessive operational loads.",
      basePrice: "600 TL - 1200 TL",
      typicalTasks: ["RCD safety breaker (30mA) replacement", "Replacement of burnt-out main switches", "Internal distribution box wiring organizing", "High-amperage backup breaker installation"]
    },
    {
      id: "avize-aydinlatma",
      name: "Chandelier, LED & Spot Lighting",
      icon: "Lightbulb",
      description: "Sleek crystal list & heavy pendant ceiling installations, custom false-ceiling linear LED strips, architectural COB LED setups, and garden area lighting configurations.",
      basePrice: "500 TL - 900 TL",
      typicalTasks: ["Heavy chandelier ceiling anchors anchoring", "LED driver replacement and flexible grid linear layout", "Recessed drywall spot fitting", "Motion-sensitive sensor lights and electronic dimer setups"]
    },
    {
      id: "internet-telefon",
      name: "Internet & Telephone Low Voltage",
      icon: "Wifi",
      description: "Upgrading poor-condition copper cables dragging data transfer speeds down to modern Cat6 lines; resolving DSL junction and modem signaling failures.",
      basePrice: "600 TL - 1500 TL",
      typicalTasks: ["Running high-quality Cat6 cables from riser boxes to rooms", "Fast jack profiling (RJ45 / RJ11) and modern modular plate setup", "Krone reglette block renewal", "Wireless router extension and signals booster scaling"]
    },
    {
      id: "kacak-akim",
      name: "Life-Saving Protective RCD Relay",
      icon: "Zap",
      description: "Professional diagnostics, timing tests, and rapid replacement of safety RCDs that actively guard inhabitants against shocks by shutting off instantly.",
      basePrice: "650 TL - 1100 TL",
      typicalTasks: ["Measuring trip current limits using professional RCD checkers", "Safety earthing and neutral circuit wiring inspection", "Fixing bad wiring setups where neutral is erroneously grounded"]
    },
    {
      id: "kablo-tesisat",
      name: "Rewiring & Surface Ducting",
      icon: "Wrench",
      description: "Replacing compromised and overheated indoor branch wires with supreme flame-retardant silicone cabling pulled through internal pipes.",
      basePrice: "1200 TL+",
      typicalTasks: ["Replacing charred lines under wall plasterings", "Laying independent fused power supplies for heating boilers or heavy ACs", "Fixing high-durability surface decoration conduits"]
    },
    {
      id: "kamera-uydu",
      name: "Camera & Satellite Systems",
      icon: "Video",
      description: "Designing, mounting, and correcting structural problems with central multiswitch satellite systems, IP & Analog surveillance cameras, and high-gain LNBs.",
      basePrice: "500 TL - 1200 TL",
      typicalTasks: ["Central satellite multi-tap block troubleshooting", "Secure mounting and precise focus adjustment of modern cameras", "LNB swaps and dish antenna frequency tuning", "DVR/NVR recorder setup and remote mobile monitoring configuration"]
    },
    {
      id: "motor-ariza",
      name: "AC & DC Motor Troubles",
      icon: "Cpu",
      description: "Winding checks, dynamic balancing, stator coils testing, and repair of single-phase or three-phase electric induction motors and bearing swaps.",
      basePrice: "800 TL - 2500 TL",
      typicalTasks: ["Capacitor changes in single-phase motor control cabinets", "Phase sequence identification and rotation correction in 3-phase circuits", "Rebuilding oxidized wire grids in junction headers", "Insulation testing and mechanical bearing friction audits"]
    },
    {
      id: "kontrol-koruma",
      name: "Control & Automation Hardware (Contactors, Relays)",
      icon: "Sliders",
      description: "Resolving issues like stuck contacts, incorrect thermal relay threshold setups, timing inaccuracies, control panel repairs, and emergency replacements.",
      basePrice: "750 TL - 1800 TL",
      typicalTasks: ["Contactor coils replacement and silver contact cleanup", "Thermal overload setting adjustments and overcurrent trip simulation", "Emergency push-buttons and indicator signal arrays mounting", "Automatic Transfer Switches (ATS) logic diagnostics"]
    },
    {
      id: "elektrikli-isiticilar",
      name: "Electric Heaters",
      icon: "Flame",
      description: "Residential convector units, heavy radiant space heaters, under-floor system wiring, combi element burnouts, calibrations, and cutoff limits troubleshooting.",
      basePrice: "600 TL - 1300 TL",
      typicalTasks: ["Water heater and heavy boilers element changeout and testing", "Installing safety thermostats and hot-limit thermal links", "Upgrading power delivery cabling to prevent cord meltings", "Thermostat calibration verifying and continuous temperature measurement"]
    },
    {
      id: "ups-regulator",
      name: "UPS & Stabilizers Installation",
      icon: "Activity",
      description: "UPS (Uninterruptible Power Supply) internal battery pack retrofitting and commissioning; central voltage stabilizer mounting to shield electronics.",
      basePrice: "900 TL - 2800 TL",
      typicalTasks: ["UPS deep-cycle battery replacement and load discharge auditing", "Connecting active stabilizers to safeguard delicate combination boilers", "Mounting manual bypass control switches and generator transfer box layouts", "Grid signal harmonic testing and stabilizer synchronization verification"]
    },
    {
      id: "redresor-inverter",
      name: "Rectifiers & Inverters Setup",
      icon: "BatteryCharging",
      description: "Industrial DC battery-charging rectifier system mountings, solar and multi-input hybrid inverter mounting, smart charge regulators, and transfer automation.",
      basePrice: "1100 TL - 3500 TL",
      typicalTasks: [
        "Setting up rectifier cabinets, phase synchronization, and current profiling",
        "Testing DC-to-AC inverting efficiency and commissioning inverter grids",
        "wiring solar charge controllers and battery bank balanced wiring chains",
        "Line isolation settings and ATS module configurations to off-grid switches"
      ]
    },
    {
      id: "solar-dalgic-pompa",
      name: "Solar Deep Well Water Pumps",
      icon: "Droplets",
      description: "Offshore photovoltaic array mounting, dedicated DC pump driver setup, kinking cable preventions, water output metrics check, and automation.",
      basePrice: "1500 TL - 4500 TL",
      typicalTasks: [
        "Solar array power calculation and mounting structure assembly according to well depth",
        "Dedicated solar-drive water pump speed and frequency controller tuning",
        "Submerged drop cable installation and level controller probe wiring",
        "DC spike protection arrays and fused combiner boxes connections"
      ]
    }
  ]
};

// INITIAL GALLERY ITEMS TRANSLATION
export const LOCALIZED_GALLERY: Record<Language, any[]> = {
  tr: [
    {
      id: "gal-1",
      title: "Çayyolu Villa Akıllı Sigorta Kutusu Yenileme",
      description: "Konutkent villalarında eskiyen ve yangın riski oluşturan sigorta panosunu söküp, sıfırdan Siemens marka şalt malzemeleri ve hassas kaçak akım koruma rölesiyle baştan güvenli hale getirdik.",
      imageUrl: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80",
      category: "Sigorta Panosu & Şafter",
      uploadedBy: "usta",
      uploaderName: "Şah Elektrik",
      date: "2026-05-12",
      badge: "⚡ Güvenli & TSE Belgeli"
    },
    {
      id: "gal-2",
      title: "Salon Modern Kristal Avize Montajı",
      description: "Alacaatli mahallesinde bir dubleks dairenin yüksek tavanına, İtalyan taşlı ağır avizeyi tavan matkabı ile delerek çelik dubellerle sabitledik. Depreme son derece dayanıklı tavan askısıyla teslim ettik.",
      imageUrl: "https://images.unsplash.com/photo-1543248939-ff40856f65d4?auto=format&fit=crop&w=800&q=80",
      category: "Avize & Aydınlatma",
      uploadedBy: "usta",
      uploaderName: "Şah Elektrik",
      date: "2026-05-15",
      badge: "💡 Çelik Askı Ankrajı"
    },
    {
      id: "gal-3",
      title: "Mutfak Tezgah Üstü Profil COB LED Uygulaması",
      description: "Ümitköy'de bir müşterimizin mutfağı için alüminyum gömme profil içerisine gizli gün ışığı COB LED şerit döşedik. Trafoyu suya uzak güvenli ve havadar bir dolap içi buatta sakladık.",
      imageUrl: "https://images.unsplash.com/photo-1565538810844-1e1194ac0966?auto=format&fit=crop&w=800&q=80",
      category: "Avize & Aydınlatma",
      uploadedBy: "usta",
      uploaderName: "Şah Elektrik",
      date: "2026-05-20",
      badge: "🌟 Premium COB LED"
    },
    {
      id: "gal-4",
      title: "Priz Kıvılcım Arızası & Kablo Değişimi",
      description: "Çamaşır makinesi çalışırken banyodaki prizden kıvılcım çıkıyor ve kablo yanık kokusu geliyordu. Şah Elektrik hızlıca ulaşıp borudan sıva üstü yanmış tesisatı sıfırladı ve yanmaz priz koydu.",
      imageUrl: "https://images.unsplash.com/photo-1621905252507-b354bc25edac?auto=format&fit=crop&w=800&q=80",
      category: "Priz & Anahtar Arızaları",
      uploadedBy: "customer",
      uploaderName: "Sema T. (Yaşamkent)",
      date: "2026-05-24",
      badge: "🔒 Yangın Korumalı Kablo"
    }
  ],
  en: [
    {
      id: "gal-1",
      title: "Çayyolu Villa Smart Fuse Panel Retrofit",
      description: "Dismantled aged and hazardous panel installations in Konutkent villa residences, replacing completely in premium Siemens circuit breakers, safe and precise RCD lines.",
      imageUrl: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80",
      category: "Fuse Box & Circuit Breaker",
      uploadedBy: "usta",
      uploaderName: "Sah Electric",
      date: "2026-05-12",
      badge: "⚡ Safe & TSE Certified"
    },
    {
      id: "gal-2",
      title: "Living Room Crystal Pendant Mounting",
      description: "In a high-ceiling duplex flat of Alacaatli, we drilled high-tensile cement structures to hang solid Italian chandelier panels securely using heavy steel anchor fasteners.",
      imageUrl: "https://images.unsplash.com/photo-1543248939-ff40856f65d4?auto=format&fit=crop&w=800&q=80",
      category: "Chandelier & Lighting",
      uploadedBy: "usta",
      uploaderName: "Sah Electric",
      date: "2026-05-15",
      badge: "💡 Heavy Duty Steel Anchor"
    },
    {
      id: "gal-3",
      title: "Under-Cabinet Profile COB LED Strip",
      description: "Fitted a high-brightness interior linear profiles warm-white COB strip in a kitchen in Ümitköy. Positioned standard driver modules in a dry, ventilated cabinet header box.",
      imageUrl: "https://images.unsplash.com/photo-1565538810844-1e1194ac0966?auto=format&fit=crop&w=800&q=80",
      category: "Chandelier & Lighting",
      uploadedBy: "usta",
      uploaderName: "Sah Electric",
      date: "2026-05-20",
      badge: "🌟 Premium COB LED"
    },
    {
      id: "gal-4",
      title: "Outlet Sparks Failures & Cable Replacement",
      description: "Bathroom socket was discharging electrical arcs with dense burning smells while laundering. Our team mobilized instantly to run fresh thermal-isolated flame-retardant wiring.",
      imageUrl: "https://images.unsplash.com/photo-1621905252507-b354bc25edac?auto=format&fit=crop&w=800&q=80",
      category: "Socket & Switch Faults",
      uploadedBy: "customer",
      uploaderName: "Sema T. (Yasamkent)",
      date: "2026-05-24",
      badge: "🔒 Flame-Retardant Wiring"
    }
  ]
};

// INITIAL SAFETY TIPS TRANSLATION
export const LOCALIZED_TIPS: Record<Language, any[]> = {
  tr: [
    {
      title: "Elektrik Çarpması Durumunda İlk Yardım",
      desc: "Asla çarpılan kişiye doğrudan dokunmayın! Hemen ana şarteli kapatın. Eğer şarteli kapatamıyorsanız yalıtkan (tahta, plastik, kuru kumaş) bir cisimle kişiyi akımdan uzaklaştırın ve hemen 112'yi arayın."
    },
    {
      title: "Sürekli Atan Sigortalarla Mücadele",
      desc: "Eğer sigorta sürekli atıyorsa, o hatta bağlı son takılan cihazı (ütü, fırın vb.) prizden çekip sigortayı tekrar kaldırın. Eğer hala atıyorsa prizde kısa devre veya tesisat hasarı vardır, usta çağırmalısınız."
    },
    {
      title: "Prizden Isınma ve Yanık Kokusu Gelmesi",
      desc: "Bu durum ciddi kablo erimesinin habercisidir. Gevşek klemens bağlantıları yüksek direnç yaratır ve ısınır. Hemen o prize ait sigortayı kapatın ve usta gelene kadar kesinlikle hiçbir cihaz takmayın."
    },
    {
      title: "Kaçak Akım Rölesini (KAR) Test Edin",
      desc: "Güvenlik için her ay sigorta kutunuzdaki 'T' (Test) butonuna basın. KAR otomatik olarak atmalı ve elektriği kesmelidir. Tuşa bastığınızda atmıyorsa, röleniz bozuktur ve can güvenliğiniz tehlikede demektir."
    }
  ],
  en: [
    {
      title: "First Aid for Sudden Electrical Shock",
      desc: "Never physically capture or grab a shocked individual directly! Disengage electrical isolator panels immediately. If disconnected panels are unreachable, utilize dry non-conductive pieces (wood posts, fiberglass rods, thick dry towels) to remove the person, and call emergency care fast (112)."
    },
    {
      title: "How to Deal with Constantly Tripping Breakout Fuses",
      desc: "If a breaker continuously cuts supply lines, disengage the most recently attached appliance from that specific room, and reset the switch unit. If it trips repeatedly anyway, a short circuit or major hardware wire damage is present. Schedule service urgently."
    },
    {
      title: "Burning Smell or Excessive Outlet Heat Hazards",
      desc: "This indicates active cable line meltdowns. Gaps or loose terminals cause high resistance and localized heating. Immediately switch the circuit breaker off from the panel and avoid using this outlet under any conditions until a tech inspects."
    },
    {
      title: "Testing the Residual Current Device (RCD)",
      desc: "For protection, push the 'T' (Test) test trigger inside the fuse box month-by-month. The RCD safety unit must automatically trip off to completely seal off electricity. If click inputs fail to trip it off, the device is damaged and physical safety is lost."
    }
  ]
};

// INITIAL REVIEWS TRANSLATION
export const LOCALIZED_REVIEWS: Record<Language, any[]> = {
  tr: [
    {
      id: "rev-1",
      name: "Ahmet Yılmaz",
      rating: 5,
      comment: "Gece saat 03:00 civarı sigortalarımız yandı. Buzdolabı bozulmasın diye acil aradık. Tam 25 dakikada Çayyolu'ndaki evimize geldi. Hasarlı kaçak akım rölesini değiştirip sistemi güvenle açtı. İşinin ehli, dürüst bir usta.",
      date: "2026-05-18",
      serviceType: "Sigorta Panosu & Şafter",
      isVerified: true
    },
    {
      id: "rev-2",
      name: "Elif Demir",
      rating: 5,
      comment: "Yeni taşındığım ev için avize montajları ve mutfaktaki temassızlık yapan prizler için geldiler. İşlerini tertemiz yaptılar, her aşamada şeffaf şekilde fiyat bilgisini paylaştılar. Güvenle çağırabilirsiniz.",
      date: "2026-05-22",
      serviceType: "Avize & Aydınlatma",
      isVerified: true
    },
    {
      id: "rev-3",
      name: "Murat Kaya",
      rating: 4,
      comment: "DSL internet hızım yarı yarıya düşüyordu. Ankastreden daireme kadar Cat6 kabloyu duvarları delmeden, çok temiz bir şekilde süpürgelik arkasından çektiler. İnternet hızım tavan yaptı, teşekkürler.",
      date: "2026-05-24",
      serviceType: "İnternet & Telefon Zayıf Akım",
      isVerified: true
    },
    {
      id: "rev-4",
      name: "Ayşe Şen",
      rating: 5,
      comment: "Banyodaki çamaşır makinesi prizinden kıvılcım çıkınca panikle aradım. Sitedeki AI asistan yönlendirmesiyle şarteli kendim kapattım. Usta da yarım saate ulaşıp eriyen kabloları yanmaz olanlarla değiştirdi. Kesinlikle 5 yıldız!",
      date: "2026-05-25",
      serviceType: "Priz & Anahtar Arızaları",
      isVerified: true
    }
  ],
  en: [
    {
      id: "rev-1",
      name: "Ahmet Yilmaz",
      rating: 5,
      comment: "Our household fuses tripped around 03:00 AM. We phoned Sah Electric immediately to prevent refrigerator items from decaying. He arrived at our Çayyolu address in only 25 minutes, resolved the critical RCD breaker issue, and successfully reactivated our power. Highly capable and trustworthy professional.",
      date: "2026-05-18",
      serviceType: "Fuse Box & Circuit Breaker",
      isVerified: true
    },
    {
      id: "rev-2",
      name: "Elif Demir",
      rating: 5,
      comment: "Called for chandelier rigging and resolving loose socket plates in the kitchen for my new apartment. They performed immaculate, orderly mounting, clarifying material values and pricing thoroughly at each stage.",
      date: "2026-05-22",
      serviceType: "Chandelier & Lighting",
      isVerified: true
    },
    {
      id: "rev-3",
      name: "Murat Kaya",
      rating: 4,
      comment: "My domestic DSL internet rates were falling constantly. The technician wired a fresh premium Cat6 line from the staircase routing box directly inside without leaving holes, safely routed behind baseboard slats. Speed is completely restored.",
      date: "2026-05-24",
      serviceType: "Internet & Telephone Low Voltage",
      isVerified: true
    },
    {
      id: "rev-4",
      name: "Ayse Sen",
      rating: 5,
      comment: "Sparks were discharging from our laundry socket in the bathroom, causing heavy stress. Under guidance, I switched the distribution panel off myself immediately. Master technician drove over under 30 minutes, replacing structural channels with thermal-shield cables. Exceptional service!",
      date: "2026-05-25",
      serviceType: "Socket & Switch Faults",
      isVerified: true
    }
  ]
};

interface LanguageContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationType;
  getLocalizedCategory: (category: string) => string;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>("tr");

  // Load language from storage if exists
  useEffect(() => {
    const saved = localStorage.getItem("sah_electric_lang");
    if (saved === "tr" || saved === "en") {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("sah_electric_lang", lang);
  };

  const getLocalizedCategory = (category: string): string => {
    const map = CATEGORY_TRANSLATIONS[language];
    if (map && map[category]) {
      return map[category];
    }
    return category;
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, getLocalizedCategory }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
