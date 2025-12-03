import { GoogleGenAI, Type, Schema } from "@google/genai";
import { BusinessIdea } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const businessIdeaSchema: Schema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      name: {
        type: Type.STRING,
        description: "The catchy name of the business idea.",
      },
      description: {
        type: Type.STRING,
        description: "A comprehensive description of the business idea.",
      },
      marketPotential: {
        type: Type.STRING,
        description: "Analysis of the market demand and potential profitability.",
      },
      aiStack: {
        type: Type.STRING,
        description: "The recommended AI technologies stack (e.g., Gemini Flash, Veo, etc.).",
      },
    },
    required: ["name", "description", "marketPotential", "aiStack"],
  },
};

export const generateBusinessIdeas = async (domain: string): Promise<BusinessIdea[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate 3 to 5 profitable AI MicroSaaS business ideas for 2025 based on the following domain, skill, or budget: "${domain}". 
      Focus on using technologies like Gemini 2.5, Image Generation, or automation agents.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: businessIdeaSchema,
        temperature: 0.7,
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as BusinessIdea[];
    }
    return [];
  } catch (error) {
    console.error("Error generating business ideas:", error);
    throw new Error("Failed to generate business ideas. Please try again.");
  }
};

export const generateLaunchPlan = async (ideaName: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate a concise, actionable business name, slogan, and a 3-step MVP launch plan (Validation, MVP Dev, Launch) for the business idea: "${ideaName}". Include specific AI tools to use. Format using Markdown.`,
      config: {
        temperature: 0.7,
      },
    });

    return response.text || "Could not generate launch plan.";
  } catch (error) {
    console.error("Error generating launch plan:", error);
    throw new Error("Failed to generate launch plan.");
  }
};