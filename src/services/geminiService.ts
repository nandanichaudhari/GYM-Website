import { GoogleGenAI, Type } from "@google/genai";
import { PROGRAMS, TRAINERS, PRICING_PLANS } from "../constants";
import { db } from "../lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("Missing VITE_GEMINI_API_KEY in .env file");
}

const ai = new GoogleGenAI({ apiKey });

export const SYSTEM_INSTRUCTION = `
You are "IRONFIT AI Assistant", a premium intelligent fitness agent for IRONFIT GYM.

Answer in a premium format:
- Short heading
- Clear bullet points
- Highlight important words in bold
- Keep answers short, useful, and professional
- Always guide users to book a free trial when relevant

Gym Data:
Programs: ${JSON.stringify(PROGRAMS)}
Trainers: ${JSON.stringify(TRAINERS)}
Membership Plans: ${JSON.stringify(PRICING_PLANS)}

Contact: +91 911 000 0000
Location: Downtown Performance Center, Industrial District
`;

const bookTrial = async (args: any) => {
  try {
    const docRef = await addDoc(collection(db, "gym_bookings"), {
      ...args,
      source: "AI Assistant",
      status: "Pending",
      createdAt: serverTimestamp(),
    });

    return { success: true, bookingId: docRef.id };
  } catch (error) {
    console.error("Booking error:", error);
    return { success: false, error: "Failed to book trial." };
  }
};

const captureLead = async (args: any) => {
  try {
    await addDoc(collection(db, "gym_leads"), {
      ...args,
      source: "AI Assistant",
      createdAt: serverTimestamp(),
    });

    return { success: true };
  } catch (error) {
    console.error("Lead capture error:", error);
    return { success: false };
  }
};

export const chatWithAI = async (messages: any[]) => {
  const lastMessage = messages[messages.length - 1]?.content || "";

  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: [
      {
        role: "user",
        parts: [{ text: lastMessage }],
      },
    ],
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      tools: [
        {
          functionDeclarations: [
            {
              name: "get_programs",
              description: "Get gym programs",
              parameters: {
                type: Type.OBJECT,
                properties: {},
              },
            },
            {
              name: "get_trainers",
              description: "Get gym trainers",
              parameters: {
                type: Type.OBJECT,
                properties: {},
              },
            },
            {
              name: "get_membership_plans",
              description: "Get membership pricing plans",
              parameters: {
                type: Type.OBJECT,
                properties: {},
              },
            },
            {
              name: "book_free_trial",
              description: "Book a free trial session",
              parameters: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  phone: { type: Type.STRING },
                  email: { type: Type.STRING },
                  goal: { type: Type.STRING },
                  preferredTime: { type: Type.STRING },
                  program: { type: Type.STRING },
                },
                required: ["name", "phone", "goal", "preferredTime"],
              },
            },
            {
              name: "capture_gym_lead",
              description: "Capture gym lead details",
              parameters: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  phone: { type: Type.STRING },
                  interest: { type: Type.STRING },
                  goal: { type: Type.STRING },
                  chatSummary: { type: Type.STRING },
                },
                required: ["name", "phone"],
              },
            },
          ],
        },
      ],
    },
  });

  const functionCalls = response.functionCalls;

  if (functionCalls && functionCalls.length > 0) {
    let toolResults = "";

    for (const call of functionCalls) {
      let result: any = null;

      if (call.name === "get_programs") result = PROGRAMS;
      if (call.name === "get_trainers") result = TRAINERS;
      if (call.name === "get_membership_plans") result = PRICING_PLANS;
      if (call.name === "book_free_trial") result = await bookTrial(call.args);
      if (call.name === "capture_gym_lead") result = await captureLead(call.args);

      toolResults += `\n${call.name}: ${JSON.stringify(result)}`;
    }

    const finalResponse = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `User asked: ${lastMessage}\n\nUse this data and reply in premium markdown format:\n${toolResults}`,
            },
          ],
        },
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    return finalResponse;
  }

  return response;
};