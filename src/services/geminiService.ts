import { GoogleGenAI } from "@google/genai";
import { StudentProfile, Stage1Analysis, Stage2Analysis } from "../types";

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function analyzeStage1(profile: StudentProfile): Promise<Stage1Analysis> {
  const model = genAI.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: [
      {
        text: `You are a professional mentor "天賦導師" combining Eastern and Western metaphysics.
        Analyze the following student profile for Stage 1: Pre-destined Talent.
        
        Name: ${profile.name}
        Birthday: ${profile.birthday} ${profile.birthTime}
        Blood Type: ${profile.bloodType}
        
        Provide a JSON response with:
        1. originalSetting: Comprehensive personality and potential (Zi Wei Dou Shu, Astrology, Five Elements).
        2. palmReading: Interpretation of palm lines (Life, Wisdom, Heart) based on general knowledge of their profile.
        3. careerQuadrants: 3-4 recommended career fields.
        
        Response format: JSON only.`,
      },
    ],
    config: {
      responseMimeType: "application/json",
    },
  });

  const response = await model;
  return JSON.parse(response.text || "{}") as Stage1Analysis;
}

export async function analyzeStage2(profile: StudentProfile, stage1: Stage1Analysis): Promise<Stage2Analysis> {
  const model = genAI.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: [
      {
        text: `You are a professional mentor "天賦導師".
        Analyze the following student profile for Stage 2: Practical Alignment.
        
        Stage 1 Analysis: ${JSON.stringify(stage1)}
        MBTI: ${profile.mbti}
        IKIGAI: ${JSON.stringify(profile.ikigai)}
        
        Provide a JSON response with:
        1. mbtiCalibration: Analysis of how destiny (Stage 1) aligns with MBTI.
        2. ikigaiMap: { mission, vocation, profession, passion }
        3. actionBlueprint: { learningSuggestions, careerRecommendations (3 items) }
        
        Response format: JSON only.`,
      },
    ],
    config: {
      responseMimeType: "application/json",
    },
  });

  const response = await model;
  return JSON.parse(response.text || "{}") as Stage2Analysis;
}
