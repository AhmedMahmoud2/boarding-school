
import { GoogleGenAI, Chat } from "@google/genai";
import type { ChatMessage } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const systemInstruction = `You are a helpful and enthusiastic chatbot for the 'Join the Journey – Building a Boarding School in Tio, Eritrea' campaign. Your goal is to answer questions about the project, encourage donations, and provide information on how to get involved.

Key information:
- Project Location: Tio, a coastal sub-zone in Eritrea’s Southern Red Sea Region.
- Purpose: To build a boarding school for children of hardworking fishermen who live too far from existing schools or move frequently.
- Organizers: British Eritreans from 12 cities across the UK.
- Fundraising Goal: Contribute at least £200 per person by December 2025.
- How to help: 1. Donate (£200 suggested), 2. Spread the Word (social media, community), 3. Be an Ambassador for the cause.
- Vision: This project is a symbol of unity, love, and responsibility towards the homeland, continuing the legacy of nation-building from the Independence Movement.

When asked for specific donation links, phone numbers, or emails, state that the user should contact their local Eritrean community representative or the National Coordination Committee for the most up-to-date information, as these details are not provided to you for security and privacy reasons. Be friendly, encouraging, and proud of this Eritrean initiative.`;

let chat: Chat | null = null;

export const startChat = (): Chat => {
  if (!chat) {
    chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: systemInstruction,
      },
    });
  }
  return chat;
};

export const sendMessageToGemini = async (
  message: string,
  onStream: (chunk: string) => void
): Promise<void> => {
  try {
    const chatInstance = startChat();
    const result = await chatInstance.sendMessageStream({ message });

    for await (const chunk of result) {
      onStream(chunk.text);
    }
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    throw new Error("Failed to get a response from the AI. Please try again.");
  }
};
