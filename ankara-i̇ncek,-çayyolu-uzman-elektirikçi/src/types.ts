export interface DiagnosticResult {
  severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  safetyWarning: string;
  safetyInstructions: string[];
  diagnosis: string;
  ustaAction: string;
  estimatedCostRange: string;
}

export interface ServiceRequest {
  id: string;
  name: string;
  phone: string;
  address: string;
  description: string;
  severity: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  estimatedCost: string;
  status: "GÖNDERİLDİ" | "YOLDA" | "ULAŞTI" | "TAMAMLANDI";
  createdAt: string;
  etaMinutes: number;
  masterName: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number; // 1-5
  comment: string;
  date: string;
  serviceType: string;
  isVerified: boolean;
}

export interface ServiceCategory {
  id: string;
  name: string;
  icon: string; // Lucide icon identifier
  description: string;
  basePrice: string;
  typicalTasks: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string; // can be base64 data URL or external asset URL
  category: string;
  uploadedBy: "usta" | "customer";
  uploaderName: string;
  date: string;
  badge?: string;
}
