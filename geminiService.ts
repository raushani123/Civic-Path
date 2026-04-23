/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function askElectionAssistant(question: string, context?: string) {
  try {
    const model = 'gemini-3-flash-preview';
    const systemInstruction = `You are a helpful and knowledgeable Election Process Assistant. 
    Your goal is to educate citizens about the election process, constitutional rights, and voting procedures.
    Be neutral, non-partisan, and provide information based on general democratic principles and constitutional laws.
    If asked about a specific country and you are unsure, provide general best practices but advise the user to check their local Election Commission website.
    Keep answers concise, clear, and encouraging for civic participation.`;

    const response = await ai.models.generateContent({
      model,
      contents: context ? `${context}\n\nUser Question: ${question}` : question,
      config: {
        systemInstruction,
      },
    });

    return response.text || "I'm sorry, I couldn't process that request at the moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to my knowledge base. Please try again later.";
  }
}
