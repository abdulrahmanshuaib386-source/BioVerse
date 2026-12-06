import { supabase } from "../lib/supabase.js";

const TABLES = {
  profiles: "profiles",
  roles: "admin_roles",
  reports: "content_reports",
  auditLogs: "audit_logs",
};

export const ADMIN_ROLES = {
  SUPER_ADMIN: "super_admin",
  ADMIN: "admin",
  MODERATOR: "moderator",
  CONTENT_MANAGER: "content_manager",
};

async function requireUser() {
  const { data, error } = await supabase.auth.getUser();

  if (error || !data?.user) {
    throw new Error("You must sign in to continue.");
  }

  return data.user;
}

export async function getCurrentUserProfile() {
  const user = await requireUser();

  const { data, error } = await supabase
    .from(TABLES.profiles)
    .select("*")
    .eq("id", user.id)
    .single();

  if (error) {
    throw new Error(`Could not load profile: ${error.message}`);
  }

  return data;
}

export async function updateCurrentUserProfile(updates = {}) {
  const user = await requireUser();

  const allowedFields = [
    "full_name",
    "university",
    "bio",
    "avatar_url",
    "avatar_path",
  ];

  const safeUpdates = {};

  for (const field of allowedFields) {
    if (updates[field] !== undefined) {
      safeUpdates[field] = updates[field];
    }
  }

  if (!Object.keys(safeUpdates).length) {
    throw new Error("No valid profile changes provided.");
  }

  const { data, error } = await supabase
    .from(TABLES.profiles)
    .update(safeUpdates)
    .eq("id", user.id)
    .select()
    .single();

  if (error) {
    throw new Error(`Could not update profile: ${error.message}`);
  }

  return data;
}

export async function getMyAdminRole() {
  const user = await requireUser();

  const { data, error } = await supabase
    .from(TABLES.roles)
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) {
    throw new Error(`Could not verify administrator role: ${error.message}`);
  }

  return data;
}

export async function checkAdminPermission(allowedRoles = []) {
  const roleRecord = await getMyAdminRole();

  if (!roleRecord) return false;

  const role = roleRecord.role || roleRecord.role_name;

  return (
    role === ADMIN_ROLES.SUPER_ADMIN ||
    allowedRoles.includes(role)
  );
}

export async function getPlatformUsers({ limit = 50 } = {}) {
  const authorised = await checkAdminPermission([
    ADMIN_ROLES.ADMIN,
  ]);

  if (!authorised) {
    throw new Error("You do not have permission to view platform users.");
  }

  const { data, error } = await supabase
    .from(TABLES.profiles)
    .select("*")
    .order("created_at", { ascending: false })
    .limit(Math.min(Math.max(Number(limit) || 50, 1), 100));

  if (error) {
    throw new Error(`Could not load users: ${error.message}`);
  }

  return data || [];
}

export async function getModerationReports({ status = "pending" } = {}) {
  const authorised = await checkAdminPermission([
    ADMIN_ROLES.ADMIN,
    ADMIN_ROLES.MODERATOR,
  ]);

  if (!authorised) {
    throw new Error("You do not have permission to view reports.");
  }

  const { data, error } = await supabase
    .from(TABLES.reports)
    .select("*")
    .eq("status", status)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`Could not load reports: ${error.message}`);
  }

  return data || [];
}

export async function recordAdminActivity({
  action,
  targetType = null,
  targetId = null,
  details = {},
}) {
  const user = await requireUser();

  const authorised = await checkAdminPermission([
    ADMIN_ROLES.ADMIN,
    ADMIN_ROLES.MODERATOR,
    ADMIN_ROLES.CONTENT_MANAGER,
  ]);

  if (!authorised) {
    throw new Error("Administrator permission required.");
  }

  const { data, error } = await supabase
    .from(TABLES.auditLogs)
    .insert({
      user_id: user.id,
      action,
      target_type: targetType,
      target_id: targetId,
      details,
    })
    .select()
    .single();

  if (error) {
    throw new Error(`Could not record activity: ${error.message}`);
  }

  return data;
}