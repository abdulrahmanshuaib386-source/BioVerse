import { supabase } from "../lib/supabase.js";
import { calculateScientificTool } from "./scientificToolsService.js";

const CALCULATION_TABLE = "calculation_attempts";

export async function saveCalculationAttempt({
  userId,
  toolId,
  inputs,
  courseId = null,
}) {
  if (!userId) {
    throw new Error("Sign in to save your calculation.");
  }

  if (!toolId || !inputs) {
    throw new Error("Tool and calculation inputs are required.");
  }

  let result;

  try {
    result = calculateScientificTool(toolId, inputs);
  } catch (error) {
    throw new Error(error.message || "Calculation failed.");
  }

  const record = {
    user_id: userId,
    tool_id: toolId,
    course_id: courseId,
    inputs,
    result: {
      value: result.value,
      rawValue: result.rawValue,
      unit: result.unit,
      formula: result.formula,
      working: result.working,
      explanation: result.explanation,
    },
    created_at: new Date().toISOString(),
  };

  const { data, error } = await supabase
    .from(CALCULATION_TABLE)
    .insert(record)
    .select()
    .single();

  if (error) {
    throw new Error(`Could not save calculation: ${error.message}`);
  }

  return {
    ...data,
    calculation: result,
  };
}

export async function getCalculationHistory({
  userId,
  toolId,
  courseId,
  limit = 30,
} = {}) {
  if (!userId) {
    throw new Error("Sign in to view your calculation history.");
  }

  let query = supabase
    .from(CALCULATION_TABLE)
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(Math.min(Math.max(Number(limit) || 30, 1), 100));

  if (toolId) {
    query = query.eq("tool_id", toolId);
  }

  if (courseId) {
    query = query.eq("course_id", courseId);
  }

  const { data, error } = await query;

  if (error) {
    throw new Error(`Could not retrieve calculation history: ${error.message}`);
  }

  return data || [];
}

export async function getCalculationAttempt(attemptId, userId) {
  if (!attemptId || !userId) {
    throw new Error("Attempt ID and user ID are required.");
  }

  const { data, error } = await supabase
    .from(CALCULATION_TABLE)
    .select("*")
    .eq("id", attemptId)
    .eq("user_id", userId)
    .single();

  if (error) {
    throw new Error(`Could not retrieve calculation: ${error.message}`);
  }

  return data;
}

export async function deleteCalculationAttempt(attemptId, userId) {
  if (!attemptId || !userId) {
    throw new Error("Attempt ID and user ID are required.");
  }

  const { error } = await supabase
    .from(CALCULATION_TABLE)
    .delete()
    .eq("id", attemptId)
    .eq("user_id", userId);

  if (error) {
    throw new Error(`Could not delete calculation: ${error.message}`);
  }

  return {
    success: true,
    deletedId: attemptId,
  };
}

export async function getCalculationStatistics(userId) {
  if (!userId) {
    throw new Error("Sign in to view calculation statistics.");
  }

  const { data, error } = await supabase
    .from(CALCULATION_TABLE)
    .select("tool_id, course_id, created_at")
    .eq("user_id", userId);

  if (error) {
    throw new Error(`Could not load calculation statistics: ${error.message}`);
  }

  const records = data || [];
  const toolUsage = {};
  const courseUsage = {};

  records.forEach((record) => {
    toolUsage[record.tool_id] = (toolUsage[record.tool_id] || 0) + 1;

    if (record.course_id) {
      courseUsage[record.course_id] =
        (courseUsage[record.course_id] || 0) + 1;
    }
  });

  return {
    totalCalculations: records.length,
    uniqueToolsUsed: Object.keys(toolUsage).length,
    toolUsage,
    courseUsage,
    mostUsedTool:
      Object.entries(toolUsage).sort((a, b) => b[1] - a[1])[0]?.[0] || null,
  };
}

export default {
  saveCalculationAttempt,
  getCalculationHistory,
  getCalculationAttempt,
  deleteCalculationAttempt,
  getCalculationStatistics,
};