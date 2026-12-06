import { supabase } from "../lib/supabase.js";

const REFERENCES_TABLE = "research_references";

export const REFERENCE_TYPES = {
  JOURNAL: "journal_article",
  BOOK: "book",
  BOOK_CHAPTER: "book_chapter",
  WEBSITE: "website",
  THESIS: "thesis",
  CONFERENCE: "conference_paper",
  REPORT: "report",
  OTHER: "other",
};

export function createResearchReference({
  title,
  authors = [],
  year = null,
  type = REFERENCE_TYPES.JOURNAL,
  journal = "",
  publisher = "",
  volume = "",
  issue = "",
  pages = "",
  doi = "",
  url = "",
  abstract = "",
  discipline = "",
  projectId = null,
  tags = [],
} = {}) {
  const cleanTitle = String(title || "").trim();

  if (!cleanTitle) {
    throw new Error("Reference title is required.");
  }

  if (!Object.values(REFERENCE_TYPES).includes(type)) {
    throw new Error("Invalid reference type.");
  }

  const parsedYear = year === null || year === ""
    ? null
    : Number(year);

  if (
    parsedYear !== null &&
    (!Number.isInteger(parsedYear) || parsedYear < 1000 || parsedYear > 3000)
  ) {
    throw new Error("Enter a valid publication year.");
  }

  return {
    title: cleanTitle,
    authors: Array.isArray(authors)
      ? authors.map((author) => String(author).trim()).filter(Boolean)
      : [],
    year: parsedYear,
    type,
    journal: String(journal).trim(),
    publisher: String(publisher).trim(),
    volume: String(volume).trim(),
    issue: String(issue).trim(),
    pages: String(pages).trim(),
    doi: String(doi).trim(),
    url: String(url).trim(),
    abstract: String(abstract).trim(),
    discipline: String(discipline).trim(),
    projectId,
    tags: Array.isArray(tags)
      ? tags.map((tag) => String(tag).trim()).filter(Boolean)
      : [],
  };
}

export async function saveResearchReference(userId, reference) {
  if (!userId) {
    throw new Error("Sign in to save research references.");
  }

  if (!reference?.title?.trim()) {
    throw new Error("Reference title is required.");
  }

  const record = {
    user_id: userId,
    project_id: reference.projectId || null,
    title: reference.title.trim(),
    authors: reference.authors || [],
    publication_year: reference.year || null,
    reference_type: reference.type || REFERENCE_TYPES.JOURNAL,
    journal: reference.journal || "",
    publisher: reference.publisher || "",
    volume: reference.volume || "",
    issue: reference.issue || "",
    pages: reference.pages || "",
    doi: reference.doi || "",
    url: reference.url || "",
    abstract: reference.abstract || "",
    discipline: reference.discipline || "",
    tags: reference.tags || [],
    updated_at: new Date().toISOString(),
  };

  const { data, error } = await supabase
    .from(REFERENCES_TABLE)
    .insert(record)
    .select()
    .single();

  if (error) {
    throw new Error(`Could not save reference: ${error.message}`);
  }

  return data;
}

export async function getResearchReferences({
  userId,
  projectId,
  discipline,
  type,
  limit = 100,
} = {}) {
  if (!userId) {
    throw new Error("Sign in to access your reference library.");
  }

  let query = supabase
    .from(REFERENCES_TABLE)
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(Math.min(Math.max(Number(limit) || 100, 1), 200));

  if (projectId) query = query.eq("project_id", projectId);
  if (discipline) query = query.eq("discipline", discipline);
  if (type) query = query.eq("reference_type", type);

  const { data, error } = await query;

  if (error) {
    throw new Error(`Could not load references: ${error.message}`);
  }

  return data || [];
}

export async function updateResearchReference(
  referenceId,
  userId,
  updates = {}
) {
  if (!referenceId || !userId) {
    throw new Error("Reference ID and user ID are required.");
  }

  const fieldMap = {
    title: "title",
    authors: "authors",
    year: "publication_year",
    type: "reference_type",
    journal: "journal",
    publisher: "publisher",
    volume: "volume",
    issue: "issue",
    pages: "pages",
    doi: "doi",
    url: "url",
    abstract: "abstract",
    discipline: "discipline",
    projectId: "project_id",
    tags: "tags",
  };

  const safeUpdates = {};

  Object.entries(updates).forEach(([key, value]) => {
    if (fieldMap[key]) {
      safeUpdates[fieldMap[key]] = value;
    }
  });

  if (!Object.keys(safeUpdates).length) {
    throw new Error("No valid reference updates were provided.");
  }

  if (
    safeUpdates.title !== undefined &&
    !String(safeUpdates.title).trim()
  ) {
    throw new Error("Reference title cannot be empty.");
  }

  if (
    safeUpdates.reference_type &&
    !Object.values(REFERENCE_TYPES).includes(safeUpdates.reference_type)
  ) {
    throw new Error("Invalid reference type.");
  }

  if (safeUpdates.publication_year !== undefined) {
    const year = safeUpdates.publication_year;

    if (
      year !== null &&
      (!Number.isInteger(Number(year)) ||
        Number(year) < 1000 ||
        Number(year) > 3000)
    ) {
      throw new Error("Invalid publication year.");
    }

    safeUpdates.publication_year =
      year === null ? null : Number(year);
  }

  safeUpdates.updated_at = new Date().toISOString();

  const { data, error } = await supabase
    .from(REFERENCES_TABLE)
    .update(safeUpdates)
    .eq("id", referenceId)
    .eq("user_id", userId)
    .select()
    .single();

  if (error) {
    throw new Error(`Could not update reference: ${error.message}`);
  }

  return data;
}

export async function deleteResearchReference(referenceId, userId) {
  if (!referenceId || !userId) {
    throw new Error("Reference ID and user ID are required.");
  }

  const { error } = await supabase
    .from(REFERENCES_TABLE)
    .delete()
    .eq("id", referenceId)
    .eq("user_id", userId);

  if (error) {
    throw new Error(`Could not delete reference: ${error.message}`);
  }

  return {
    success: true,
    deletedId: referenceId,
  };
}

export function searchResearchReferences(
  references = [],
  searchTerm = ""
) {
  const query = String(searchTerm).trim().toLowerCase();

  if (!query) return references;

  return references.filter((reference) => {
    const searchable = [
      reference.title,
      reference.abstract,
      reference.journal,
      reference.publisher,
      reference.discipline,
      reference.doi,
      reference.url,
      reference.publication_year,
      ...(Array.isArray(reference.authors) ? reference.authors : []),
      ...(Array.isArray(reference.tags) ? reference.tags : []),
    ]
      .join(" ")
      .toLowerCase();

    return searchable.includes(query);
  });
}

function formatAuthorsAPA(authors = []) {
  if (!authors.length) return "";

  const formatted = authors.map((author) => {
    const parts = String(author).trim().split(/\s+/);
    const surname = parts.pop();
    const initials = parts
      .map((part) => `${part.charAt(0).toUpperCase()}.`)
      .join(" ");

    return `${surname}, ${initials}`.trim();
  });

  if (formatted.length === 1) return formatted[0];

  if (formatted.length === 2) {
    return `${formatted[0]}, & ${formatted[1]}`;
  }

  if (formatted.length <= 20) {
    return `${formatted.slice(0, -1).join(", ")}, & ${formatted.at(-1)}`;
  }

  return `${formatted.slice(0, 19).join(", ")}, ... ${formatted.at(-1)}`;
}

export function generateAPACitation(reference = {}) {
  const authors = formatAuthorsAPA(reference.authors || []);
  const year = reference.publication_year || reference.year || "n.d.";
  const title = reference.title || "Untitled reference";

  let citation = authors
    ? `${authors} (${year}). ${title}.`
    : `${title}. (${year}).`;

  if (reference.journal) {
    citation += ` ${reference.journal}`;

    if (reference.volume) {
      citation += `, ${reference.volume}`;
    }

    if (reference.issue) {
      citation += `(${reference.issue})`;
    }

    if (reference.pages) {
      citation += `, ${reference.pages}`;
    }

    citation += ".";
  } else if (reference.publisher) {
    citation += ` ${reference.publisher}.`;
  }

  if (reference.doi) {
    const doi = reference.doi.replace(/^https?:\/\/(dx\.)?doi\.org\//i, "");
    citation += ` https://doi.org/${doi}`;
  } else if (reference.url) {
    citation += ` ${reference.url}`;
  }

  return citation.replace(/\s+/g, " ").trim();
}

export function getReferenceStatistics(references = []) {
  const byType = {};
  const byDiscipline = {};

  references.forEach((reference) => {
    const type = reference.reference_type || REFERENCE_TYPES.OTHER;
    const discipline = reference.discipline || "Uncategorised";

    byType[type] = (byType[type] || 0) + 1;
    byDiscipline[discipline] = (byDiscipline[discipline] || 0) + 1;
  });

  return {
    total: references.length,
    byType,
    byDiscipline,
    withDOI: references.filter((item) => item.doi).length,
    withURL: references.filter((item) => item.url).length,
  };
}

export default {
  REFERENCE_TYPES,
  createResearchReference,
  saveResearchReference,
  getResearchReferences,
  updateResearchReference,
  deleteResearchReference,
  searchResearchReferences,
  generateAPACitation,
  getReferenceStatistics,
};