import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeXRay = async (base64Image: string): Promise<AnalysisResult> => {
  try {
    const model = "gemini-2.5-flash";
    
    // Schema definition for structured output
    const responseSchema = {
      type: Type.OBJECT,
      properties: {
        riskScore: {
          type: Type.NUMBER,
          description: "A risk score from 0 to 100 indicating the likelihood of abnormalities.",
        },
        diagnosis: {
          type: Type.STRING,
          description: "A short medical summary of the analysis (e.g., 'Possible Nodule Detected', 'Clear').",
        },
        findings: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "List of specific visual findings (e.g., 'Opacity in upper right lobe').",
        },
        recommendations: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "Recommended next steps for the healthcare provider.",
        },
      },
      required: ["riskScore", "diagnosis", "findings", "recommendations"],
    };

    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: base64Image,
            },
          },
          {
            text: `Analyze this chest X-ray image for a medical screening Hackathon project called LungScan AI. 
            Identify potential signs of lung cancer, nodules, or masses. 
            Provide a simulated risk score, specific findings, and medical recommendations. 
            IMPORTANT: This is a demo. If the image is not an X-ray, return a risk score of 0 and state that it is invalid input.`,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.2, // Lower temperature for more consistent medical-style responses
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from AI");
    }

    return JSON.parse(text) as AnalysisResult;

  } catch (error) {
    console.error("Analysis failed:", error);
    // Fallback for demo purposes if API fails or quota exceeded
    return {
      riskScore: 0,
      diagnosis: "Analysis Error",
      findings: ["Could not process image at this time."],
      recommendations: ["Please try again."],
    };
  }
};