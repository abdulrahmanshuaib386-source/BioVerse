import { supabase } from "../lib/supabase.js";

export const RESEARCH_STATUS = {
  PLANNING: "planning",
  IN_PROGRESS: "in-progress",
  UNDER_REVIEW: "under-review",
  COMPLETED: "completed",
  ARCHIVED: "archived",
};

export const RESEARCH_TYPES = {
  LITERATURE_REVIEW: "literature-review",
  EXPERIMENTAL: "experimental",
  CASE_STUDY: "case-study",
  SYSTEMATIC_REVIEW: "systematic-review",
  RESEARCH_PROPOSAL: "research-proposal",
  GENERAL: "general",
};

export const RESEARCH_PRIORITIES = {
  LOW: "low",
  MEDIUM: "medium",
  HIGH: "high",
  URGENT: "urgent",
};

const RESEARCH_TABLE = "research_activities";

function validateResearchProject(project) {
  const errors = [];

  if (!project.title?.trim()) {
    errors.push("Research project title is required.");
  }

  if (project.title?.length > 200) {
    errors.push("Title cannot exceed 200 characters.");
  }

  if (
    project.type &&
    !Object.values(RESEARCH_TYPES).includes(project.type)
  ) {
    errors.push("Invalid research project type.");
  }

  if (
    project.priority &&
    !Object.values(RESEARCH_PRIORITIES).includes(project.priority)
  ) {
    errors.push("Invalid research priority.");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function createResearchProject({
  title,
  description = "",
  type = RESEARCH_TYPES.GENERAL,
  discipline = "",
  priority = RESEARCH_PRIORITIES.MEDIUM,
  tags = [],
}) {
  const project = {
    title: String(title || "").trim(),
    description: String(description).trim().slice(0, 5000),
    type,
    discipline,
    priority,
    tags: Array.isArray(tags)
      ? tags.map((tag) => String(tag).trim()).filter(Boolean)
      : [],
    status: RESEARCH_STATUS.PLANNING,
    progress: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  const validation = validateResearchProject(project);

  if (!validation.valid) {
    throw new Error(validation.errors.join(" "));
  }

  return project;
}

export async function saveResearchProject(userId, project) {
  if (!userId) {
    throw new Error("Sign in to save your research project.");
  }

  const validation = validateResearchProject(project);

  if (!validation.valid) {
    throw new Error(validation.errors.join(" "));
  }

  const record = {
    user_id: userId,
    title: project.title,
    description: project.description || "",
    activity_type: project.type || RESEARCH_TYPES.GENERAL,
    discipline: project.discipline || "",
    priority: project.priority || RESEARCH_PRIORITIES.MEDIUM,
    tags: project.tags || [],
    status: project.status || RESEARCH_STATUS.PLANNING,
    progress: project.progress || 0,
    updated_at: new Date().toISOString(),
  };

  const { data, error } = await supabase
    .from(RESEARCH_TABLE)
    .insert(record)
    .select()
    .single();

  if (error) {
    throw new Error(`Could not save research project: ${error.message}`);
  }

  return data;
}

export async function getResearchProjects({
  userId,
  status,
  discipline,
  limit = 50,
} = {}) {
  if (!userId) {
    throw new Error("Sign in to access your research workspace.");
  }

  let query = supabase
    .from(RESEARCH_TABLE)
    .select("*")
    .eq("user_id", userId)
    .order("updated_at", { ascending: false })
    .limit(Math.min(Math.max(Number(limit) || 50, 1), 100));

  if (status) {
    query = query.eq("status", status);
  }

  if (discipline) {
    query = query.eq("discipline", discipline);
  }

  const { data, error } = await query;

  if (error) {
    throw new Error(`Could not load research projects: ${error.message}`);
  }

  return data || [];
}

export async function updateResearchProject(
  projectId,
  userId,
  updates = {}
) {
  if (!projectId || !userId) {
    throw new Error("Project ID and user ID are required.");
  }

  const allowedFields = [
    "title",
    "description",
    "activity_type",
    "discipline",
    "priority",
    "tags",
    "status",
    "progress",
  ];

  const safeUpdates = {};

  Object.entries(updates).forEach(([key, value]) => {
    if (allowedFields.includes(key)) {
      safeUpdates[key] = value;
    }
  });

  if (Object.keys(safeUpdates).length === 0) {
    throw new Error("No valid project updates were provided.");
  }

  if (
    safeUpdates.progress !== undefined &&
    (!Number.isFinite(Number(safeUpdates.progress)) ||
      Number(safeUpdates.progress) < 0 ||
      Number(safeUpdates.progress) > 100)
  ) {
    throw new Error("Progress must be between 0 and 100.");
  }

  if (
    safeUpdates.status &&
    !Object.values(RESEARCH_STATUS).includes(safeUpdates.status)
  ) {
    throw new Error("Invalid research status.");
  }

  safeUpdates.updated_at = new Date().toISOString();

  const { data, error } = await supabase
    .from(RESEARCH_TABLE)
    .update(safeUpdates)
    .eq("id", projectId)
    .eq("user_id", userId)
    .select()
    .single();

  if (error) {
    throw new Error(`Could not update research project: ${error.message}`);
  }

  return data;
}

export async function deleteResearchProject(projectId, userId) {
  if (!projectId || !userId) {
    throw new Error("Project ID and user ID are required.");
  }

  const { error } = await supabase
    .from(RESEARCH_TABLE)
    .delete()
    .eq("id", projectId)
    .eq("user_id", userId);

  if (error) {
    throw new Error(`Could not delete research project: ${error.message}`);
  }

  return {
    success: true,
    deletedId: projectId,
  };
}

export function calculateResearchProgress({
  completedTasks = 0,
  totalTasks = 0,
}) {
  const completed = Number(completedTasks);
  const total = Number(totalTasks);

  if (
    !Number.isFinite(completed) ||
    !Number.isFinite(total) ||
    completed < 0 ||
    total < 0 ||
    completed > total
  ) {
    throw new Error("Invalid research task values.");
  }

  if (total === 0) return 0;

  return Number(((completed / total) * 100).toFixed(2));
}

export function getResearchWorkspaceSummary(projects = []) {
  const summary = {
    total: projects.length,
    planning: 0,
    inProgress: 0,
    underReview: 0,
    completed: 0,
    archived: 0,
    averageProgress: 0,
  };

  projects.forEach((project) => {
    switch (project.status) {
      case RESEARCH_STATUS.PLANNING:
        summary.planning += 1;
        break;
      case RESEARCH_STATUS.IN_PROGRESS:
        summary.inProgress += 1;
        break;
      case RESEARCH_STATUS.UNDER_REVIEW:
        summary.underReview += 1;
        break;
      case RESEARCH_STATUS.COMPLETED:
        summary.completed += 1;
        break;
      case RESEARCH_STATUS.ARCHIVED:
        summary.archived += 1;
        break;
      default:
        break;
    }
  });

  if (projects.length > 0) {
    const totalProgress = projects.reduce(
      (sum, project) => sum + (Number(project.progress) || 0),
      0
    );

    summary.averageProgress = Number(
      (totalProgress / projects.length).toFixed(2)
    );
  }

  return summary;
}

export default {
  RESEARCH_STATUS,
  RESEARCH_TYPES,
  RESEARCH_PRIORITIES,
  createResearchProject,
  saveResearchProject,
  getResearchProjects,
  updateResearchProject,
  deleteResearchProject,
  calculateResearchProgress,
  getResearchWorkspaceSummary,
};