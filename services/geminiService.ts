
import { GoogleGenAI } from "@google/genai";
import { LoanDetails, EMIResult } from "../types";

export const getFinancialAdvice = async (
  details: LoanDetails,
  result: EMIResult,
  userMessage: string
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const systemPrompt = `You are a world-class automotive financial advisor.
Current context:
- Car Price: $${details.carPrice}
- Down Payment: $${details.downPayment}
- Loan Amount: $${details.carPrice - details.downPayment}
- Interest Rate: ${details.interestRate}%
- Tenure: ${details.tenureMonths} months
- Calculated EMI: $${result.monthlyEmi.toFixed(2)}
- Total Interest: $${result.totalInterest.toFixed(2)}

Provide concise, professional advice. Focus on:
1. Affordability based on the 20/4/10 rule (20% down, 4 years max, 10% of income).
2. Strategies to reduce interest.
3. Pros and cons of the current loan structure.
Avoid financial jargon unless you explain it. Be helpful and empathetic.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userMessage,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      },
    });

    return response.text || "I'm sorry, I couldn't generate advice at this time.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error communicating with AI advisor. Please check your connection.";
  }
};
