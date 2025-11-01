
import { GoogleGenAI } from "@google/genai";
import { Symbiont } from '../types';

let ai: GoogleGenAI | null = null;

const getAI = () => {
  if (!ai) {
    if (!process.env.API_KEY) {
      throw new Error("API_KEY environment variable not set");
    }
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return ai;
}

export const getSymbiontResponse = async (prompt: string, symbiont: Symbiont): Promise<string> => {
  try {
    const genAI = getAI();
    const response = await genAI.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: symbiont.systemInstruction,
        temperature: 0.7,
        topP: 0.9,
        topK: 40,
      },
    });
    
    return response.text;
  } catch (error) {
    console.error("Error fetching response from Gemini API:", error);
    return "抱歉，我的思维电路好像出了点小问题... 请稍后再试。";
  }
};
