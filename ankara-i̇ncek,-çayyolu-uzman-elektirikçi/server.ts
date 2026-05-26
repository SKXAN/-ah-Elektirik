import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with User-Agent set according to instructions
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "dummy-key",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// API Route: Diagnose electrical issues
app.post("/api/diagnose", async (req, res) => {
  const { description } = req.body;

  if (!description || typeof description !== "string") {
    return res.status(400).json({ error: "Lütfen bir arıza tanımı yazın." });
  }

  if (!process.env.GEMINI_API_KEY) {
    // If API key is missing, mock a fallback response to keep the UI fully functional with demo data
    return res.json({
      severity: "MEDIUM",
      safetyWarning: "Lütfen sigorta panelinden ilgili sigortayı kapatın ve cihazların fişini çekin.",
      safetyInstructions: [
        "Arızalı bölgeden çocukları ve evcil hayvanları uzak tutun.",
        "Şüpheli prize veya kabloya kesinlikle ıslak ellerle ya da metal aletlerle dokunmayın.",
        "Eğer duman veya koku varsa hemen ana şarteli tamamen kapatın."
      ],
      diagnosis: "Girdiğiniz arıza tanımına göre ('" + description + "'), devrede aşırı yüklenme, gevşek bir klemens bağlantısı veya kısa devre olabilir.",
      ustaAction: "Şah Elektrik ekibi adrese ulaştığında ölçü aletiyle (multimetre) voltaj kontrolü yapacak, klemensleri sıkılaştıracak veya hasarlı parçaları (priz, kablo, sigorta) yenisiyle değiştirecektir.",
      estimatedCostRange: "450 - 750 TL"
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Kullanıcının bildirdiği elektrik sorunu: "${description}"`,
      config: {
        systemInstruction: `Sen acil elektrik servisi veren tecrübeli bir elektrik ekibinin (Şah Elektrik) yapay zeka asistanısın. Kullancılar sana evlerinde veya iş yerlerinde yaşadıkları elektrik problemlerini bildirmektedir. Senin öncelikli görevin can ve mal güvenliğini sağlamak için anında güvenlik talimatları üretmek ve arızayı Türkçe olarak teşhis etmektir.
Gerçekçi fiyat tahminleri ver (Örn: Basit priz değişimi: 400-600 TL, Sigorta panosu yenileme: 1500-3000 TL, Avize montajı: 500-900 TL gibi makul Ankara piyasası fiyatları).
Yalnızca sana tanımlanan JSON formatında cevap ver.`,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["severity", "safetyWarning", "safetyInstructions", "diagnosis", "ustaAction", "estimatedCostRange"],
          properties: {
            severity: {
              type: Type.STRING,
              description: "Arızanın aciliyet seviyesi: 'LOW' (Düşük - Bekleyebilir), 'MEDIUM' (Orta - Gün içinde çözülmeli), 'HIGH' (Yüksek - Tehlikeli veya enerjisiz), 'CRITICAL' (Kritik - Hemen müdahale edilmeli ve elektrik kesilmeli)",
            },
            safetyWarning: {
              type: Type.STRING,
              description: "Kullanıcının ilk saniyede okuması gereken kalın harfli acil tehlike uyarısı.",
            },
            safetyInstructions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Kullanıcının usta gelene kadar can ve mal güvenliği için adım adım uyması gereken kurallar listesi.",
            },
            diagnosis: {
              type: Type.STRING,
              description: "Elektrik dilinde arızanın olası nedenlerinin açıklaması.",
            },
            ustaAction: {
              type: Type.STRING,
              description: "Şah Elektrik ekibinin olay yerine geldiğinde uygulayacağı tespit ve tamir süreci.",
            },
            estimatedCostRange: {
              type: Type.STRING,
              description: "Tahmini Türk Lirası fiyat aralığı (örn: '500 - 850 TL')",
            },
          },
        },
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("Boş yanıt alındı.");
    }

    const data = JSON.parse(text.trim());
    res.json(data);
  } catch (error) {
    console.error("Gemini API Error:", error);
    res.status(500).json({
      error: "Arıza teşhisi yapılırken bir hata oluştu, lütfen manuel form ile usta çağırın.",
    });
  }
});

// Mock service request log route (stored in memory - frontend preserves history in localStorage as well)
const serviceRequests: any[] = [];
app.post("/api/service-request", (req, res) => {
  const { name, phone, address, description, diagnosedSeverity, estimatedCost } = req.body;
  
  if (!name || !phone || !address) {
    return res.status(400).json({ error: "Lütfen Ad-Soyad, Telefon ve Adres bilgilerini girin." });
  }

  const newRequest = {
    id: `REQ-${Math.floor(100000 + Math.random() * 900000)}`,
    name,
    phone,
    address,
    description: description || "Belirtilmedi",
    severity: diagnosedSeverity || "MEDIUM",
    estimatedCost: estimatedCost || "Belirlenecek",
    status: "YOLDA", // YOLDA (ON THE WAY)
    createdAt: new Date().toISOString(),
    etaMinutes: Math.floor(15 + Math.random() * 20), // 15-35 minutes ETA
    masterName: "Şah Elektrik",
  };

  serviceRequests.push(newRequest);
  res.status(201).json(newRequest);
});

// Serve frontend assets and hook Vite middleware
const isProduction = process.env.NODE_ENV === "production";

async function setupAppServer() {
  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running at http://0.0.0.0:${PORT} in ${isProduction ? 'production' : 'development'} mode`);
  });
}

setupAppServer();
