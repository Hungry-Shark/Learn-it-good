
import { GoogleGenAI } from "@google/genai";

// IMPORTANT: Do not expose this key publicly.
// It's assumed that process.env.API_KEY is securely managed.
const apiKey = process.env.API_KEY;
if (!apiKey) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey });

export const askGeminiAboutVideo = async (prompt: string, videoTitle: string): Promise<string> => {
  const fullPrompt = `
Context: You are a helpful and concise learning assistant. I am watching a YouTube video titled "${videoTitle}". My question is about this video.

Question: ${prompt}

Please provide a clear and helpful answer based on the video's topic.
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [{ parts: [{ text: fullPrompt }] }],
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API error:", error);
    return "Sorry, I encountered an error while processing your request. Please try again.";
  }
};
