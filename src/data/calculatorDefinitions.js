export const calculatorDefinitions = [
  {
    id: "molarity",
    name: "Molarity Calculator",
    category: "Chemistry",
    description: "Calculate the molar concentration of a solution.",
    formula: "M = n / V",
    inputs: [
      { name: "moles", label: "Amount of solute", unit: "mol" },
      { name: "volume", label: "Solution volume", unit: "L" },
    ],
    output: {
      label: "Molarity",
      unit: "mol/L",
    },
  },
  {
    id: "dilution",
    name: "Dilution Calculator",
    category: "Chemistry",
    description: "Calculate the final concentration or volume after dilution.",
    formula: "C₁V₁ = C₂V₂",
    inputs: [
      { name: "initialConcentration", label: "Initial concentration", unit: "mol/L" },
      { name: "initialVolume", label: "Initial volume", unit: "L" },
      { name: "finalConcentration", label: "Final concentration", unit: "mol/L" },
    ],
    output: {
      label: "Final volume",
      unit: "L",
    },
  },
  {
    id: "ph",
    name: "pH Calculator",
    category: "Chemistry",
    description: "Calculate pH from hydrogen ion concentration.",
    formula: "pH = -log₁₀[H⁺]",
    inputs: [
      { name: "hydrogenIon", label: "Hydrogen ion concentration", unit: "mol/L" },
    ],
    output: {
      label: "pH",
      unit: "pH",
    },
  },
  {
    id: "dilution-factor",
    name: "Dilution Factor Calculator",
    category: "Laboratory",
    description: "Determine the dilution factor of a sample.",
    formula: "DF = Final Volume / Sample Volume",
    inputs: [
      { name: "finalVolume", label: "Final volume", unit: "mL" },
      { name: "sampleVolume", label: "Sample volume", unit: "mL" },
    ],
    output: {
      label: "Dilution factor",
      unit: "×",
    },
  },
  {
    id: "centrifugation",
    name: "Relative Centrifugal Force Calculator",
    category: "Laboratory",
    description: "Convert rotational speed and rotor radius into relative centrifugal force.",
    formula: "RCF = 1.118 × 10⁻⁵ × r × RPM²",
    inputs: [
      { name: "radius", label: "Rotor radius", unit: "cm" },
      { name: "rpm", label: "Rotational speed", unit: "RPM" },
    ],
    output: {
      label: "Relative centrifugal force",
      unit: "× g",
    },
  },
  {
    id: "population-growth",
    name: "Population Growth Calculator",
    category: "Ecology",
    description: "Estimate population size after a period of exponential growth.",
    formula: "Nₜ = N₀eʳᵗ",
    inputs: [
      { name: "initialPopulation", label: "Initial population", unit: "individuals" },
      { name: "growthRate", label: "Growth rate", unit: "per time unit" },
      { name: "time", label: "Time", unit: "time units" },
    ],
    output: {
      label: "Final population",
      unit: "individuals",
    },
  },
  {
    id: "doubling-time",
    name: "Microbial Doubling Time Calculator",
    category: "Microbiology",
    description: "Estimate the generation time of a growing microbial population.",
    formula: "g = t / n",
    inputs: [
      { name: "elapsedTime", label: "Elapsed time", unit: "minutes" },
      { name: "generations", label: "Number of generations", unit: "generations" },
    ],
    output: {
      label: "Doubling time",
      unit: "minutes",
    },
  },
  {
    id: "concentration",
    name: "Mass Concentration Calculator",
    category: "Chemistry",
    description: "Calculate concentration from solute mass and solution volume.",
    formula: "C = m / V",
    inputs: [
      { name: "mass", label: "Solute mass", unit: "g" },
      { name: "volume", label: "Solution volume", unit: "L" },
    ],
    output: {
      label: "Mass concentration",
      unit: "g/L",
    },
  },
];

export default calculatorDefinitions;