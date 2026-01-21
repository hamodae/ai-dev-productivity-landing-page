
import { GoogleGenAI } from "@google/genai";

// Advice generation service utilizing the Gemini 3 Flash model
export const getPromptAdvice = async (userPrompt: string) => {
  // Always initialize with process.env.API_KEY directly within the function
  // to ensure the most up-to-date key is used as per guidelines.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are an AI Coding Assistant expert. Help the user optimize this prompt for building a better website or app component: "${userPrompt}"`,
      config: {
        systemInstruction: "You are a concise, highly technical assistant. Provide structured feedback on how to make a developer's prompt more effective for LLMs. Include specific keywords to add (like 'responsive', 'semantic HTML', 'Tailwind utility classes'). Keep your response under 150 words.",
        temperature: 0.7,
      },
    });

    // Access the .text property directly from the response object
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I couldn't process your request right now. Please try again.";
  }
};