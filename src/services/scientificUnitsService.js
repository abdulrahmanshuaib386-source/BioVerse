export const SCIENTIFIC_UNIT_CATEGORIES = {
  LENGTH: "length",
  MASS: "mass",
  VOLUME: "volume",
  TEMPERATURE: "temperature",
  TIME: "time",
  CONCENTRATION: "concentration",
  PRESSURE: "pressure",
};

export const SCIENTIFIC_UNITS = {
  length: {
    nm: { name: "Nanometre", factor: 1e-9 },
    um: { name: "Micrometre", factor: 1e-6 },
    mm: { name: "Millimetre", factor: 1e-3 },
    cm: { name: "Centimetre", factor: 1e-2 },
    m: { name: "Metre", factor: 1 },
    km: { name: "Kilometre", factor: 1000 },
  },

  mass: {
    ug: { name: "Microgram", factor: 1e-9 },
    mg: { name: "Milligram", factor: 1e-6 },
    g: { name: "Gram", factor: 1e-3 },
    kg: { name: "Kilogram", factor: 1 },
  },

  volume: {
    uL: { name: "Microlitre", factor: 1e-9 },
    mL: { name: "Millilitre", factor: 1e-6 },
    L: { name: "Litre", factor: 1e-3 },
    m3: { name: "Cubic metre", factor: 1 },
  },

  time: {
    ms: { name: "Millisecond", factor: 0.001 },
    s: { name: "Second", factor: 1 },
    min: { name: "Minute", factor: 60 },
    h: { name: "Hour", factor: 3600 },
    day: { name: "Day", factor: 86400 },
  },

  concentration: {
    mgL: { name: "Milligram per litre", factor: 0.001 },
    gL: { name: "Gram per litre", factor: 1 },
    mgmL: { name: "Milligram per millilitre", factor: 1 },
    ugmL: { name: "Microgram per millilitre", factor: 0.001 },
  },

  pressure: {
    Pa: { name: "Pascal", factor: 1 },
    kPa: { name: "Kilopascal", factor: 1000 },
    bar: { name: "Bar", factor: 100000 },
    atm: { name: "Atmosphere", factor: 101325 },
    mmHg: { name: "Millimetre of mercury", factor: 133.322368 },
  },
};

function validateConversion(value, category, fromUnit, toUnit) {
  const errors = [];

  if (!Number.isFinite(Number(value))) {
    errors.push("Enter a valid numerical value.");
  }

  const units = SCIENTIFIC_UNITS[category];

  if (!units) {
    errors.push("Unsupported measurement category.");
  } else {
    if (!units[fromUnit]) {
      errors.push("Invalid starting unit.");
    }

    if (!units[toUnit]) {
      errors.push("Invalid target unit.");
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function convertScientificUnit({
  value,
  category,
  fromUnit,
  toUnit,
}) {
  const validation = validateConversion(
    value,
    category,
    fromUnit,
    toUnit
  );

  if (!validation.valid) {
    throw new Error(validation.errors.join(" "));
  }

  const numericValue = Number(value);

  let convertedValue;

  if (category === "temperature") {
    convertedValue = convertTemperature(
      numericValue,
      fromUnit,
      toUnit
    );
  } else {
    const units = SCIENTIFIC_UNITS[category];

    const baseValue =
      numericValue * units[fromUnit].factor;

    convertedValue =
      baseValue / units[toUnit].factor;
  }

  return {
    category,
    originalValue: numericValue,
    originalUnit: fromUnit,
    convertedValue: Number(convertedValue.toFixed(8)),
    targetUnit: toUnit,
    formattedResult: `${Number(convertedValue.toFixed(8))} ${toUnit}`,
    convertedAt: new Date().toISOString(),
  };
}

function convertTemperature(value, fromUnit, toUnit) {
  const supported = ["C", "F", "K"];

  if (!supported.includes(fromUnit) || !supported.includes(toUnit)) {
    throw new Error("Temperature units must be C, F or K.");
  }

  let celsius;

  if (fromUnit === "C") celsius = value;
  if (fromUnit === "F") celsius = (value - 32) * 5 / 9;
  if (fromUnit === "K") celsius = value - 273.15;

  if (celsius < -273.15) {
    throw new Error("Temperature cannot be below absolute zero.");
  }

  if (toUnit === "C") return celsius;
  if (toUnit === "F") return (celsius * 9 / 5) + 32;

  return celsius + 273.15;
}

export function getUnitsByCategory(category) {
  if (category === "temperature") {
    return [
      { id: "C", name: "Celsius (°C)" },
      { id: "F", name: "Fahrenheit (°F)" },
      { id: "K", name: "Kelvin (K)" },
    ];
  }

  const units = SCIENTIFIC_UNITS[category];

  if (!units) return [];

  return Object.entries(units).map(([id, details]) => ({
    id,
    name: details.name,
  }));
}

export function getScientificUnitCategories() {
  return Object.entries(SCIENTIFIC_UNIT_CATEGORIES).map(
    ([key, value]) => ({
      id: value,
      name: key.charAt(0) + key.slice(1).toLowerCase(),
    })
  );
}

export function searchScientificUnits(searchTerm = "") {
  const query = String(searchTerm).trim().toLowerCase();

  if (!query) {
    return Object.entries(SCIENTIFIC_UNITS).flatMap(
      ([category, units]) =>
        Object.entries(units).map(([id, details]) => ({
          category,
          id,
          name: details.name,
        }))
    );
  }

  return Object.entries(SCIENTIFIC_UNITS).flatMap(
    ([category, units]) =>
      Object.entries(units)
        .filter(([id, details]) =>
          `${id} ${details.name} ${category}`
            .toLowerCase()
            .includes(query)
        )
        .map(([id, details]) => ({
          category,
          id,
          name: details.name,
        }))
  );
}

export default {
  SCIENTIFIC_UNIT_CATEGORIES,
  SCIENTIFIC_UNITS,
  convertScientificUnit,
  getUnitsByCategory,
  getScientificUnitCategories,
  searchScientificUnits,
};