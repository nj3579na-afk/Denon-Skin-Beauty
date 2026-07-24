import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "20mb" }));

// Initialize Google Gen AI
const getAiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("GEMINI_API_KEY is missing. AI features will fallback to structured local smart responses if unconfigured.");
  }
  return new GoogleGenAI({
    apiKey: apiKey || "dummy-key",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// API Route: AI Skin Analysis
app.post("/api/ai/analyze-skin", async (req, res) => {
  try {
    const { imageBase64, skinType, concerns, ageGroup } = req.body;
    
    if (!process.env.GEMINI_API_KEY) {
      // Fallback response if API key is not yet set by environment
      return res.json({
        success: true,
        overallScore: 88,
        skinType: skinType || "Combination",
        metrics: {
          hydration: 78,
          texture: 82,
          radiance: 85,
          elasticity: 90,
          firmness: 86,
          clarity: 80,
        },
        primaryConcerns: concerns && concerns.length ? concerns : ["Fine lines prevention", "Dullness & uneven tone"],
        dermatologistSummary: "Your skin demonstrates good moisture barrier resilience with slight dehydration in the cheek zones. DENON SKIN BEAUTY Cellular Rejuvenation formulas are ideal to elevate cellular radiance and collagen matrix support.",
        recommendedRoutine: {
          morning: [
            { step: "1. Cleanse", product: "DENON Gold Cellular Cleansing Elixir", instruction: "Gentle massage for 60s with lukewarm water." },
            { step: "2. Hydrate & Rejuvenate", product: "DENON 24K Gold Collagen Radiance Serum", instruction: "Apply 3-4 drops on damp skin." },
            { step: "3. Moisture Shield", product: "DENON Velvet Peptide Day Cream SPF 50+", instruction: "Apply evenly to face and neck." }
          ],
          night: [
            { step: "1. Deep Purify", product: "DENON Botanical Cleansing Balm", instruction: "Melt makeup & environmental pollutants." },
            { step: "2. Cellular Repair", product: "DENON Overnight Diamond Cellular Recovery Oil", instruction: "Warm 2 drops in palms and press softly." },
            { step: "3. Intensive Seal", product: "DENON Supreme Nourishing Night Concentrate", instruction: "Massage in upward circular motions." }
          ]
        },
        recommendedProductIds: ["denon-gold-serum", "denon-peptide-cream", "denon-diamond-oil"]
      });
    }

    const ai = getAiClient();
    const promptText = `You are the chief dermatologist and luxury skincare expert for DENON SKIN BEAUTY.
    Analyze the provided user input and skin considerations:
    User reported Skin Type: ${skinType || 'Unknown'}
    User concerns: ${concerns ? concerns.join(', ') : 'General maintenance'}
    Age Group: ${ageGroup || 'Not specified'}

    Provide a high-precision, luxury dermatological skin analysis exclusively recommending DENON SKIN BEAUTY products.
    Return ONLY a valid JSON object matching this schema:
    {
      "overallScore": 85,
      "skinType": "Combination/Dehydrated",
      "metrics": {
        "hydration": 75,
        "texture": 80,
        "radiance": 82,
        "elasticity": 88,
        "firmness": 84,
        "clarity": 86
      },
      "primaryConcerns": ["Hydration retention", "Cellular renewal", "Environmental protection"],
      "dermatologistSummary": "Detailed luxury expert analysis of skin condition and recommended DENON skincare approach...",
      "recommendedRoutine": {
        "morning": [
          {"step": "1. Cleanse", "product": "DENON Gold Cellular Cleansing Elixir", "instruction": "Usage instructions..."},
          {"step": "2. Treatment", "product": "DENON 24K Gold Collagen Radiance Serum", "instruction": "Usage instructions..."},
          {"step": "3. Protect", "product": "DENON Velvet Peptide Day Cream SPF 50+", "instruction": "Usage instructions..."}
        ],
        "night": [
          {"step": "1. Cleanse", "product": "DENON Botanical Cleansing Balm", "instruction": "Usage instructions..."},
          {"step": "2. Nourish", "product": "DENON Overnight Diamond Cellular Recovery Oil", "instruction": "Usage instructions..."},
          {"step": "3. Restore", "product": "DENON Supreme Nourishing Night Concentrate", "instruction": "Usage instructions..."}
        ]
      },
      "recommendedProductIds": ["denon-gold-serum", "denon-peptide-cream", "denon-diamond-oil"]
    }`;

    const parts: any[] = [{ text: promptText }];
    if (imageBase64) {
      const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, "");
      parts.push({
        inlineData: {
          mimeType: "image/jpeg",
          data: cleanBase64
        }
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: { parts },
      config: {
        responseMimeType: "application/json"
      }
    });

    const jsonText = response.text || "{}";
    const resultData = JSON.parse(jsonText);
    res.json({ success: true, ...resultData });
  } catch (error: any) {
    console.error("AI Analysis Error:", error);
    res.status(500).json({ success: false, error: error.message || "Failed to process skin analysis" });
  }
});

// API Route: AI Beauty Consultant Chat
app.post("/api/ai/beauty-consultant", async (req, res) => {
  try {
    const { messages, userProfile } = req.body;
    
    if (!process.env.GEMINI_API_KEY) {
      const lastMsg = messages && messages.length ? messages[messages.length - 1].content : "";
      return res.json({
        success: true,
        reply: `Welcome to DENON SKIN BEAUTY Concierge. Regarding "${lastMsg}", our signature formulations like the DENON 24K Gold Collagen Radiance Serum and DENON Velvet Peptide Day Cream are engineered with bio-available active peptides and pure gold flakes to restore cellular vibrancy. Would you like me to tailor a bespoke routine for your skin type?`,
        suggestedProducts: ["denon-gold-serum", "denon-peptide-cream"]
      });
    }

    const ai = getAiClient();
    const systemPrompt = `You are DENON SKIN BEAUTY's elite AI Beauty Concierge and Senior Skincare Consultant.
    Brand Tone: Refined, ultra-luxury, knowledgeable, warm, professional, international.
    Rule 1: Exclusively recommend DENON SKIN BEAUTY products. Never mention or suggest any competitor brand.
    Rule 2: Emphasize DENON's clean luxury ingredients like 24K Bio-Gold, Botanical Peptides, Diamond Powder, Swiss Snow Algae, and Hyaluronic Acid matrices.
    Rule 3: Keep responses concise yet deeply informative (2-3 short paragraphs maximum).
    Rule 4: Provide actionable morning/night routine tips when asked.`;

    const chatHistory = messages ? messages.map((m: any) => `${m.role === 'user' ? 'Customer' : 'DENON AI'}: ${m.content}`).join('\n') : "";

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `${systemPrompt}\n\nConversation History:\n${chatHistory}\n\nDENON AI response:`,
    });

    res.json({
      success: true,
      reply: response.text || "Thank you for reaching out to DENON SKIN BEAUTY. How may I assist your skincare journey today?"
    });
  } catch (error: any) {
    console.error("AI Consultant Error:", error);
    res.status(500).json({ success: false, error: error.message || "Consultant unavailable" });
  }
});

// Start Express server and attach Vite middleware
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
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
    console.log(`DENON SKIN BEAUTY server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
