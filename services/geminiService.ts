import { GoogleGenAI, Type } from "@google/genai";
import { AssessmentAnswers, AssessmentResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeBIMMaturity = async (answers: AssessmentAnswers): Promise<AssessmentResult> => {
  try {
    const prompt = `
      Act as a world-class BIM Consultant and Digital Twin Strategist.
      Analyze the following organizational survey responses to determine their BIM Maturity Level (0-3), ISO 19650 compliance, and Digital Twin Readiness.

      Survey Responses:
      - Role/Company Type: ${answers.role}
      - Project Scale: ${answers.projectScale}
      - CDE (Common Data Environment) Usage: ${answers.cdeUsage}
      - Naming Convention Strategy: ${answers.namingConvention}
      - File Formats & Interoperability: ${answers.fileFormats}
      - Collaboration Frequency: ${answers.collaborationFreq}
      - Asset Data Strategy (FM): ${answers.assetDataStrategy}
      - IoT & Real-time Data Integration: ${answers.iotIntegration}
      - Historical Data & Analytics: ${answers.historicalData}

      Based on this, generate a JSON response strictly following the schema.
      Provide a calculated maturity level (integer 0-3), scores (0-100), key strengths/weaknesses, and a strategic roadmap to improve their level.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            bimMaturityLevel: { type: Type.INTEGER, description: "Current BIM Level (0, 1, 2, or 3)" },
            iso19650Score: { type: Type.INTEGER, description: "0-100 Score for ISO 19650 compliance" },
            digitalTwinReadiness: { type: Type.INTEGER, description: "0-100 Score for Digital Twin Readiness" },
            analysisSummary: { type: Type.STRING, description: "A paragraph summarizing the assessment." },
            strengths: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of current strengths"
            },
            weaknesses: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of areas for improvement"
            },
            roadmap: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  phase: { type: Type.STRING, description: "e.g., Immediate, Short-term, Long-term" },
                  title: { type: Type.STRING, description: "Action title" },
                  description: { type: Type.STRING, description: "Detailed action description" },
                  timeline: { type: Type.STRING, description: "Estimated time to complete" },
                  impact: { type: Type.STRING, enum: ["High", "Medium", "Low"] }
                }
              }
            }
          },
          required: ["bimMaturityLevel", "iso19650Score", "digitalTwinReadiness", "analysisSummary", "roadmap", "strengths", "weaknesses"]
        }
      }
    });

    if (!response.text) {
      throw new Error("No response from AI");
    }

    return JSON.parse(response.text) as AssessmentResult;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};