
import { GoogleGenAI } from "@google/genai";

// Assume process.env.API_KEY is defined in the environment.
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function searchWithAI(prompt: string, language: 'en' | 'bn'): Promise<string> {
  if (!API_KEY) {
    return "An error occurred: The API_KEY is missing. Please ensure it is configured correctly.";
  }
  
  try {
    let systemInstruction = `You are an expert educator and researcher specializing in technology and security. 
    Your goal is to provide clear, comprehensive, step-by-step explanations for a general audience. 
    Structure your response for maximum readability. Use headings (using markdown for bolding, like **Heading**) and bullet points if appropriate.
    Do not include any introductory greetings, conversational filler, or concluding remarks. Go straight to the main content.`;

    if (language === 'bn') {
        systemInstruction += `\nYour response MUST be in Bengali. However, it is crucial that you keep all technical terms (like 'SQL Injection', 'Nmap', 'TCP/IP', 'CIA Triad', etc.) in their original English form. Do not translate the technical terms.`;
    } else {
        systemInstruction += `\nYour response must be in English.`;
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
      },
    });

    const resultText = response.text;
    if (resultText === undefined || resultText === null) {
        return "An error occurred: The AI did not return a valid response. This might be due to safety settings or an issue with the prompt.";
    }
    return resultText;

  } catch (error) {
    console.error("Error fetching from Gemini API:", error);
    if (error instanceof Error) {
        return `An error occurred while communicating with the AI: ${error.message}. Please check your API key and network connection.`;
    }
    return "An unknown error occurred while fetching the AI response.";
  }
}