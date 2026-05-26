import { ServiceCategory, Review, GalleryItem } from "./types";

export const SERVICE_CATEGORIES: ServiceCategory[] = [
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
];

export const INITIAL_REVIEWS: Review[] = [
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
];

export const EMERGENCY_SAFETY_TIPS = [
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
];

export const SERVICE_AREAS = [
  { name: "Ataşehir", eta: "20-25 dk", zone: "Anadolu" },
  { name: "Kadıköy", eta: "15-20 dk", zone: "Anadolu" },
  { name: "Üsküdar", eta: "20-30 dk", zone: "Anadolu" },
  { name: "Ümraniye", eta: "20-25 dk", zone: "Anadolu" },
  { name: "Maltepe", eta: "25-30 dk", zone: "Anadolu" },
  { name: "Kartal", eta: "30-35 dk", zone: "Anadolu" },
  { name: "Sancaktepe", eta: "25-35 dk", zone: "Anadolu" },
  { name: "Beykoz", eta: "35-45 dk", zone: "Anadolu" },
  { name: "Beşiktaş", eta: "35-45 dk", zone: "Avrupa" },
  { name: "Şişli", eta: "35-50 dk", zone: "Avrupa" }
];

export const INITIAL_GALLERY_ITEMS: GalleryItem[] = [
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
];
