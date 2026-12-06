import { supabase } from "../lib/supabase.js";

const AI_FUNCTION = "bioverse-ai";

export const AI_FEATURES = {
  TUTOR: "tutor",
  RESEARCH: "research",
  QUIZ: "quiz",
  EXPLANATION: "explanation",
  CALCULATION: "calculation",
  PRACTICAL: "practical",
  IDENTIFICATION: "identification",
};

export async function askBIOVERSEAI({
  message,
  feature = AI_FEATURES.TUTOR,
  history = [],
  context = {},
}) {
  if (!message || !String(message).trim()) {
    throw new Error("Enter a message first.");
  }

  const { data, error } = await supabase.functions.invoke(
    AI_FUNCTION,
    {
      body: {
        message: String(message).trim(),
        feature,
        history,
        context,
      },
    }
  );

  if (error) {
    throw new Error(error.message || "AI request failed.");
  }

  if (!data) {
    throw new Error("The AI service returned an empty response.");
  }

  if (data.error) {
    throw new Error(data.error);
  }

  return data;
}

export async function askScienceTutor(message, context = {}) {
  return askBIOVERSEAI({
    message,
    feature: AI_FEATURES.TUTOR,
    context,
  });
}

export async function askResearchAssistant(message, context = {}) {
  return askBIOVERSEAI({
    message,
    feature: AI_FEATURES.RESEARCH,
    context,
  });
}

export async function generateScienceQuiz(topic, context = {}) {
  return askBIOVERSEAI({
    message: `Generate a science practice quiz about: ${topic}`,
    feature: AI_FEATURES.QUIZ,
    context,
  });
}

export async function explainScienceConcept(concept, level = "beginner") {
  return askBIOVERSEAI({
    message: `Explain ${concept} at ${level} level. Include examples and important scientific principles.`,
    feature: AI_FEATURES.EXPLANATION,
  });
}

export async function getCalculationGuidance(problem, context = {}) {
  return askBIOVERSEAI({
    message: problem,
    feature: AI_FEATURES.CALCULATION,
    context,
  });
}

export default {
  AI_FEATURES,
  askBIOVERSEAI,
  askScienceTutor,
  askResearchAssistant,
  generateScienceQuiz,
  explainScienceConcept,
  getCalculationGuidance,
};