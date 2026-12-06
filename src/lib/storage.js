import { supabase } from "./supabase";

function getStorage() {
  if (!supabase) {
    throw new Error("Supabase storage is not configured.");
  }

  return supabase.storage;
}

function sanitizeFileName(fileName) {
  return fileName
    .replace(/[^a-zA-Z0-9._-]/g, "-")
    .replace(/-+/g, "-");
}

export async function uploadFile(
  bucket,
  file,
  folder = "uploads"
) {
  try {
    if (!file) throw new Error("No file selected.");

    const fileName = `${Date.now()}-${sanitizeFileName(file.name)}`;
    const filePath = `${folder}/${fileName}`;

    const { data, error } = await getStorage()
      .from(bucket)
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (error) throw error;

    return {
      data,
      path: data.path,
      error: null,
    };
  } catch (error) {
    return {
      data: null,
      path: null,
      error: error.message,
    };
  }
}

export async function uploadProfileAvatar(userId, file) {
  try {
    if (!userId) throw new Error("User authentication is required.");
    if (!file) throw new Error("Please select a profile picture.");

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      throw new Error("Use a JPG, PNG, or WebP image.");
    }

    if (file.size > 5 * 1024 * 1024) {
      throw new Error("Profile pictures must be 5MB or smaller.");
    }

    const result = await uploadFile(
      "profile-avatars",
      file,
      userId
    );

    if (result.error) throw new Error(result.error);

    return {
      path: result.path,
      error: null,
    };
  } catch (error) {
    return {
      path: null,
      error: error.message,
    };
  }
}

export async function getPrivateFileUrl(
  bucket,
  path,
  expiresIn = 3600
) {
  try {
    const { data, error } = await getStorage()
      .from(bucket)
      .createSignedUrl(path, expiresIn);

    if (error) throw error;

    return {
      url: data.signedUrl,
      error: null,
    };
  } catch (error) {
    return {
      url: null,
      error: error.message,
    };
  }
}

export async function deleteFile(bucket, path) {
  try {
    if (!path) throw new Error("File path is required.");

    const { error } = await getStorage()
      .from(bucket)
      .remove([path]);

    if (error) throw error;

    return { success: true, error: null };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
}