
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAIGreeting = async (name: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a short, friendly, and motivational one-sentence attendance greeting for a student named "${name}" in Korean. Make it warm and encouraging for their studies today.`,
      config: {
        temperature: 0.8,
        maxOutputTokens: 100,
      },
    });

    return response.text || `반갑습니다, ${name} 학생! 오늘도 화이팅하세요!`;
  } catch (error) {
    console.error("Gemini Greeting Error:", error);
    return `반갑습니다, ${name} 학생! 출석이 확인되었습니다.`;
  }
};
