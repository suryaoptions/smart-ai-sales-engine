import { GoogleGenAI, Type } from "@google/genai";
import { Lead, AuditPoint, OptimizationPlan } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const modelId = "gemini-2.5-flash";

export const generateAuditPoints = async (lead: Lead): Promise<AuditPoint[]> => {
  const prompt = `
    You are a high-stakes legal compliance sales expert.
    Analyze the following lead scenario and generate a "5-Point Compliance Audit" that exposes legal risks.
    
    Business Name: ${lead.businessName}
    Niche: ${lead.niche}
    Country: ${lead.country}
    Known Issues: ${lead.missingHttps ? "Missing HTTPS Security. " : ""}${lead.missingPrivacyPolicy ? "Missing Privacy Policy (GDPR/APPI violation). " : ""}
    
    The audit points must be scary but professional, emphasizing the risk of fines and lost leads.
    Target Language: English (regardless of country, the user (salesperson) needs to read it first, we will translate later if needed).

    Return ONLY JSON.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              severity: { type: Type.STRING, enum: ["High", "Medium", "Low"] }
            },
            required: ["title", "description", "severity"]
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AuditPoint[];
    }
    return [];
  } catch (error) {
    console.error("Gemini Audit Gen Error:", error);
    return [{ title: "Error", description: "Could not generate audit.", severity: "High" }];
  }
};

export const personalizeEmail = async (templateBody: string, lead: Lead, language: string): Promise<string> => {
  const prompt = `
    You are a professional copywriter.
    Personalize the following cold email template for a specific business.
    Keep the tone professional and urgent.
    Maintain the target language exactly (${language}).

    Business Name: ${lead.businessName}
    Niche: ${lead.niche}
    Template:
    "${templateBody}"

    Just return the personalized email body text. Do not add markdown code blocks.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
    });
    return response.text || templateBody;
  } catch (error) {
    console.error("Gemini Email Pers Error:", error);
    return templateBody;
  }
};

export const generateOptimizationPlan = async (lead: Lead): Promise<OptimizationPlan> => {
  const prompt = `
    You are a Google AdSense and Web Optimization expert.
    Analyze the following client to provide a "QA & AdSense Monetization Plan".
    
    Business Name: ${lead.businessName}
    Niche: ${lead.niche}
    
    Generate 3 distinct arrays in JSON:
    1. 'technicalSteps': 3 specific QA checks for Chatbot visibility and Legal Footer Links for this specific niche site.
    2. 'adSenseStrategy': 3 specific design/content tips to maximize AdSense revenue (attractiveness) for this niche (e.g. high CPC keywords to target in articles).
    3. 'estimatedCPC': A short string estimating the CPC potential for this niche (e.g., "$5 - $15 per click").
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            technicalSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
            adSenseStrategy: { type: Type.ARRAY, items: { type: Type.STRING } },
            estimatedCPC: { type: Type.STRING }
          },
          required: ["technicalSteps", "adSenseStrategy", "estimatedCPC"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as OptimizationPlan;
    }
    throw new Error("Empty response");
  } catch (error) {
    console.error("Gemini Optimization Error:", error);
    return {
      technicalSteps: ["Verify Chatbot Code", "Check Legal Links", "Test Contact Form"],
      adSenseStrategy: ["Use clean template", "Write long-form content", "Improve page speed"],
      estimatedCPC: "Unknown"
    };
  }
};