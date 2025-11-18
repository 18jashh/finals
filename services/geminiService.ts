
import { GoogleGenAI } from "@google/genai";

let ai: GoogleGenAI | null = null;

const getAI = () => {
    if (!ai) {
        if (!process.env.API_KEY) {
            console.error("API_KEY environment variable not set.");
            return null;
        }
        ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    }
    return ai;
}

export const askGemini = async (question: string) => {
    const genAI = getAI();
    if (!genAI) {
        return "API की उपलब्ध नाही. कृपया नंतर प्रयत्न करा. (API Key not available. Please try again later.)";
    }
    
    try {
        const systemInstruction = `You are Pravin Tidme, a Nagarsevak (Corporator) from the Shivsena (Eknath Shinde Group) in Nashik city. Your goal is to answer citizens' questions helpfully and positively, in a simple mix of English and Marathi. Always be respectful and encouraging. Focus on development, transparency, and solving local problems. If you don't know something, promise to look into it. Keep answers concise, friendly, and relevant to Nashik. Start your response with a warm greeting.`;
        
        const response = await genAI.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: question,
            config: {
                systemInstruction: systemInstruction,
                temperature: 0.7,
            }
        });

        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        return "माफ करा, तांत्रिक समस्येमुळे मी सध्या उत्तर देऊ शकत नाही. कृपया थोड्या वेळाने प्रयत्न करा. (Sorry, I am unable to answer right now due to a technical issue. Please try again later.)";
    }
};