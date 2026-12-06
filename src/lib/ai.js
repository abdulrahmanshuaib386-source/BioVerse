import { supabase } from "./supabase";

const AI_FUNCTION = "bioverse-ai";

export async function sendAIMessage({
  message,
  feature = "science_tutor",
  conversationId = null,
  context = {},
}) {
  try {
    if (!supabase) {
      throw new Error("BIOVERSE AI is not configured.");
    }

    if (!message || !message.trim()) {
      throw new Error("Please enter a message.");
    }

    if (message.length > 4000) {
      throw new Error("Your message is too long. Maximum: 4000 characters.");
    }

    const {
      data: { session },
      error: sessionError,
    } = await supabase.auth.getSession();

    if (sessionError) throw sessionError;

    if (!session?.access_token) {
      throw new Error("Please sign in to use BIOVERSE AI.");
    }

    const { data, error } = await supabase.functions.invoke(
      AI_FUNCTION,
      {
        body: {
          message: message.trim(),
          feature,
          conversationId,
          context,
        },
      }
    );

    if (error) {
      throw new Error(error.message || "AI request failed.");
    }

    if (!data) {
      throw new Error("BIOVERSE AI returned an empty response.");
    }

    return {
      data,
      error: null,
    };
  } catch (error) {
    return {
      data: null,
      error: error.message || "Something went wrong with BIOVERSE AI.",
    };
  }
}

export async function askScienceTutor(message, context = {}) {
  return sendAIMessage({
    message,
    feature: "science_tutor",
    context,
  });
}

export async function generateQuiz(topic, difficulty = "intermediate") {
  return sendAIMessage({
    message: `Create a practice quiz about ${topic}. Difficulty: ${difficulty}. Include questions and answers with explanations.`,
    feature: "quiz_generation",
    context: { topic, difficulty },
  });
}

export async function explainCalculation(
  problem,
  subject = "general science"
) {
  return sendAIMessage({
    message: `Explain this ${subject} calculation step by step: ${problem}`,
    feature: "calculation_help",
    context: { subject },
  });
}

export async function reviewAnswer(question, answer) {
  return sendAIMessage({
    message: `Review my answer to this question.

Question: ${question}

My answer: ${answer}

Identify what I got right, what needs correction, and explain the correct reasoning.`,
    feature: "answer_feedback",
    context: { question },
  });
}