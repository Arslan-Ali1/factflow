
import { GoogleGenAI, Type } from "@google/genai";

export const getAISummary = async (content: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Summarize the following blog post in 3 bullet points: ${content.substring(0, 1000)}`,
    });
    // Use .text property directly
    return response.text || "Summary unavailable.";
  } catch (error) {
    console.error("AI Summary failed:", error);
    return "Could not generate AI summary at this time.";
  }
};

export const generateBlockContent = async (prompt: string, type: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a professional blog writer. Generate a high-quality ${type} about: ${prompt}. Keep it engaging and professional. Do not use markdown for headings, just provide the text content.`,
    });
    // Use .text property directly
    return response.text || "";
  } catch (error) {
    console.error("AI Generation failed:", error);
    return "AI was unable to generate content at this moment.";
  }
};

export const getSEOInsights = async (title: string, content: string): Promise<{score: number, suggestions: string[]}> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      config: { 
        responseMimeType: "application/json",
        // Using responseSchema for robust JSON extraction as recommended
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: {
              type: Type.NUMBER,
              description: 'The SEO score from 0 to 100.'
            },
            suggestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Exactly 3 suggestions for improvement.'
            }
          },
          required: ["score", "suggestions"]
        }
      },
      contents: `Analyze the SEO quality of this blog post. 
      Title: ${title}
      Content: ${content.substring(0, 500)}
      Return a JSON object with 'score' (0-100) and an array of 3 'suggestions' for improvement.`,
    });
    
    try {
      // Use .text property directly and trim
      const jsonStr = response.text?.trim();
      return JSON.parse(jsonStr || '{"score": 50, "suggestions": ["Add more content"]}');
    } catch {
      return { score: 75, suggestions: ["Ensure keywords are in the first paragraph", "Use more descriptive headings", "Increase title length"] };
    }
  } catch (error) {
    console.error("SEO Analysis failed:", error);
    return { score: 0, suggestions: ["SEO Engine Offline"] };
  }
};
