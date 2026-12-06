import { supabase } from "./supabase";

export function getDatabaseClient() {
  if (!supabase) {
    throw new Error(
      "BIOVERSE database is not configured. Check your environment variables."
    );
  }

  return supabase;
}

export async function fetchRecords(
  table,
  {
    columns = "*",
    filters = {},
    orderBy = "created_at",
    ascending = false,
    limit = 100,
  } = {}
) {
  try {
    let query = getDatabaseClient()
      .from(table)
      .select(columns);

    Object.entries(filters).forEach(([column, value]) => {
      query = query.eq(column, value);
    });

    if (orderBy) {
      query = query.order(orderBy, { ascending });
    }

    if (limit) {
      query = query.limit(limit);
    }

    const { data, error } = await query;

    if (error) throw error;

    return { data: data || [], error: null };
  } catch (error) {
    return { data: [], error: error.message };
  }
}

export async function fetchRecord(
  table,
  id,
  columns = "*"
) {
  try {
    const { data, error } = await getDatabaseClient()
      .from(table)
      .select(columns)
      .eq("id", id)
      .maybeSingle();

    if (error) throw error;

    return { data, error: null };
  } catch (error) {
    return { data: null, error: error.message };
  }
}

export async function insertRecord(table, values) {
  try {
    const { data, error } = await getDatabaseClient()
      .from(table)
      .insert(values)
      .select()
      .single();

    if (error) throw error;

    return { data, error: null };
  } catch (error) {
    return { data: null, error: error.message };
  }
}

export async function updateRecord(table, id, updates) {
  try {
    const { data, error } = await getDatabaseClient()
      .from(table)
      .update(updates)
      .eq("id", id)
      .select()
      .maybeSingle();

    if (error) throw error;

    return { data, error: null };
  } catch (error) {
    return { data: null, error: error.message };
  }
}

export async function deleteRecord(table, id) {
  try {
    const { error } = await getDatabaseClient()
      .from(table)
      .delete()
      .eq("id", id);

    if (error) throw error;

    return { success: true, error: null };
  } catch (error) {
    return { success: false, error: error.message };
  }
}