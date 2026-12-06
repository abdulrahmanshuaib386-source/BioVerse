import { supabase } from "../lib/supabase.js";

const NOTES_TABLE = "research_notes";

export const RESEARCH_NOTE_TYPES = {
  GENERAL: "general",
  LITERATURE: "literature",
  OBSERVATION: "observation",
  HYPOTHESIS: "hypothesis",
  METHODOLOGY: "methodology",
  FINDINGS: "findings",
  CONCLUSION: "conclusion",
  IDEA: "idea",
};

export const RESEARCH_NOTE_STATUS = {
  DRAFT: "draft",
  REVIEWED: "reviewed",
  FINAL: "final",
};

export function createResearchNote({
  title,
  content = "",
  type = RESEARCH_NOTE_TYPES.GENERAL,
  projectId = null,
  tags = [],
}) {
  const cleanTitle = String(title || "").trim();

  if (!cleanTitle) {
    throw new Error("Note title is required.");
  }

  if (cleanTitle.length > 200) {
    throw new Error("Note title cannot exceed 200 characters.");
  }

  if (!Object.values(RESEARCH_NOTE_TYPES).includes(type)) {
    throw new Error("Invalid research note type.");
  }

  return {
    title: cleanTitle,
    content: String(content).trim(),
    type,
    projectId,
    tags: Array.isArray(tags)
      ? tags.map((tag) => String(tag).trim()).filter(Boolean)
      : [],
    status: RESEARCH_NOTE_STATUS.DRAFT,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export async function saveResearchNote(userId, note) {
  if (!userId) {
    throw new Error("Sign in to save your research notes.");
  }

  if (!note?.title?.trim()) {
    throw new Error("A note title is required.");
  }

  const record = {
    user_id: userId,
    project_id: note.projectId || null,
    title: note.title.trim(),
    content: note.content || "",
    note_type: note.type || RESEARCH_NOTE_TYPES.GENERAL,
    tags: note.tags || [],
    status: note.status || RESEARCH_NOTE_STATUS.DRAFT,
    updated_at: new Date().toISOString(),
  };

  const { data, error } = await supabase
    .from(NOTES_TABLE)
    .insert(record)
    .select()
    .single();

  if (error) {
    throw new Error(`Could not save research note: ${error.message}`);
  }

  return data;
}

export async function getResearchNotes({
  userId,
  projectId,
  type,
  status,
  limit = 50,
} = {}) {
  if (!userId) {
    throw new Error("Sign in to access your research notes.");
  }

  let query = supabase
    .from(NOTES_TABLE)
    .select("*")
    .eq("user_id", userId)
    .order("updated_at", { ascending: false })
    .limit(Math.min(Math.max(Number(limit) || 50, 1), 100));

  if (projectId) {
    query = query.eq("project_id", projectId);
  }

  if (type) {
    query = query.eq("note_type", type);
  }

  if (status) {
    query = query.eq("status", status);
  }

  const { data, error } = await query;

  if (error) {
    throw new Error(`Could not load research notes: ${error.message}`);
  }

  return data || [];
}

export async function updateResearchNote(noteId, userId, updates = {}) {
  if (!noteId || !userId) {
    throw new Error("Note ID and user ID are required.");
  }

  const allowedFields = {
    title: "title",
    content: "content",
    type: "note_type",
    projectId: "project_id",
    tags: "tags",
    status: "status",
  };

  const safeUpdates = {};

  Object.entries(updates).forEach(([key, value]) => {
    const databaseField = allowedFields[key];

    if (databaseField) {
      safeUpdates[databaseField] = value;
    }
  });

  if (Object.keys(safeUpdates).length === 0) {
    throw new Error("No valid note updates were provided.");
  }

  if (
    safeUpdates.title !== undefined &&
    !String(safeUpdates.title).trim()
  ) {
    throw new Error("Note title cannot be empty.");
  }

  if (
    safeUpdates.note_type &&
    !Object.values(RESEARCH_NOTE_TYPES).includes(safeUpdates.note_type)
  ) {
    throw new Error("Invalid note type.");
  }

  if (
    safeUpdates.status &&
    !Object.values(RESEARCH_NOTE_STATUS).includes(safeUpdates.status)
  ) {
    throw new Error("Invalid note status.");
  }

  safeUpdates.updated_at = new Date().toISOString();

  const { data, error } = await supabase
    .from(NOTES_TABLE)
    .update(safeUpdates)
    .eq("id", noteId)
    .eq("user_id", userId)
    .select()
    .single();

  if (error) {
    throw new Error(`Could not update research note: ${error.message}`);
  }

  return data;
}

export async function deleteResearchNote(noteId, userId) {
  if (!noteId || !userId) {
    throw new Error("Note ID and user ID are required.");
  }

  const { error } = await supabase
    .from(NOTES_TABLE)
    .delete()
    .eq("id", noteId)
    .eq("user_id", userId);

  if (error) {
    throw new Error(`Could not delete research note: ${error.message}`);
  }

  return {
    success: true,
    deletedId: noteId,
  };
}

export function searchResearchNotes(notes = [], searchTerm = "") {
  const query = String(searchTerm).trim().toLowerCase();

  if (!query) return notes;

  return notes.filter((note) => {
    const searchableText = [
      note.title,
      note.content,
      note.note_type,
      ...(Array.isArray(note.tags) ? note.tags : []),
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(query);
  });
}

export function getResearchNoteStatistics(notes = []) {
  const byType = {};
  const byStatus = {};

  notes.forEach((note) => {
    const type = note.note_type || RESEARCH_NOTE_TYPES.GENERAL;
    const status = note.status || RESEARCH_NOTE_STATUS.DRAFT;

    byType[type] = (byType[type] || 0) + 1;
    byStatus[status] = (byStatus[status] || 0) + 1;
  });

  return {
    total: notes.length,
    byType,
    byStatus,
    recentlyUpdated: [...notes]
      .sort(
        (a, b) =>
          new Date(b.updated_at || 0) - new Date(a.updated_at || 0)
      )
      .slice(0, 5),
  };
}

export default {
  RESEARCH_NOTE_TYPES,
  RESEARCH_NOTE_STATUS,
  createResearchNote,
  saveResearchNote,
  getResearchNotes,
  updateResearchNote,
  deleteResearchNote,
  searchResearchNotes,
  getResearchNoteStatistics,
};