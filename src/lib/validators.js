export function validateEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return pattern.test(String(email || "").trim());
}

export function validatePassword(password) {
  return (
    typeof password === "string" &&
    password.length >= 8
  );
}

export function validateFullName(name) {
  return (
    typeof name === "string" &&
    name.trim().length >= 2 &&
    name.trim().length <= 100
  );
}

export function validateRequired(value) {
  return (
    value !== null &&
    value !== undefined &&
    String(value).trim().length > 0
  );
}

export function validatePhoneNumber(phone) {
  const cleaned = String(phone || "").replace(/[\s-]/g, "");

  return /^\+?[0-9]{7,15}$/.test(cleaned);
}

export function validateFile(file, options = {}) {
  const {
    maxSizeMB = 5,
    allowedTypes = [],
  } = options;

  if (!file) {
    return { valid: false, error: "Please select a file." };
  }

  if (file.size > maxSizeMB * 1024 * 1024) {
    return {
      valid: false,
      error: `File size must not exceed ${maxSizeMB}MB.`,
    };
  }

  if (
    allowedTypes.length > 0 &&
    !allowedTypes.includes(file.type)
  ) {
    return {
      valid: false,
      error: "This file type is not supported.",
    };
  }

  return { valid: true, error: null };
}

export function validatePrice(price) {
  const value = Number(price);

  return Number.isFinite(value) && value >= 0;
}

export function validateTextLength(
  text,
  minLength = 1,
  maxLength = 5000
) {
  const value = String(text || "").trim();

  return (
    value.length >= minLength &&
    value.length <= maxLength
  );
}