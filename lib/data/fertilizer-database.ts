export interface Fertilizer {
  id: string
  name: string
  type: "organic" | "chemical" | "bio"
  npkRatio: string
  application: string
  dosage: string
  timing: string
  benefits: string[]
  price: number
  availability: "high" | "medium" | "low"
}

export interface CropFertilizerRecommendation {
  crop: string
  primaryFertilizers: Fertilizer[]
  secondaryFertilizers: Fertilizer[]
  organicAlternatives: Fertilizer[]
}

export const fertilizerDatabase: Fertilizer[] = [
  // NPK Fertilizers
  {
    id: "npk-10-26-26",
    name: "NPK 10:26:26",
    type: "chemical",
    npkRatio: "10:26:26",
    application: "Basal application",
    dosage: "100-150 kg/ha",
    timing: "At sowing",
    benefits: ["High phosphorus for root development", "Good potassium for disease resistance"],
    price: 1200,
    availability: "high",
  },
  {
    id: "urea",
    name: "Urea (46% N)",
    type: "chemical",
    npkRatio: "46:0:0",
    application: "Top dressing",
    dosage: "120-150 kg/ha",
    timing: "3-4 splits during crop growth",
    benefits: ["High nitrogen content", "Quick release", "Cost effective"],
    price: 800,
    availability: "high",
  },
  {
    id: "dap",
    name: "DAP (18:46:0)",
    type: "chemical",
    npkRatio: "18:46:0",
    application: "Basal application",
    dosage: "100-125 kg/ha",
    timing: "At sowing",
    benefits: ["High phosphorus", "Good for root development", "Early plant growth"],
    price: 1400,
    availability: "high",
  },
  {
    id: "mop",
    name: "Muriate of Potash (60% K2O)",
    type: "chemical",
    npkRatio: "0:0:60",
    application: "Basal application",
    dosage: "50-75 kg/ha",
    timing: "At sowing",
    benefits: ["High potassium", "Disease resistance", "Quality improvement"],
    price: 900,
    availability: "high",
  },
  // Organic Fertilizers
  {
    id: "fym",
    name: "Farm Yard Manure",
    type: "organic",
    npkRatio: "0.5:0.2:0.5",
    application: "Broadcasting",
    dosage: "10-15 tonnes/ha",
    timing: "2-3 weeks before sowing",
    benefits: ["Improves soil structure", "Long-term fertility", "Microbial activity"],
    price: 300,
    availability: "high",
  },
  {
    id: "vermicompost",
    name: "Vermicompost",
    type: "organic",
    npkRatio: "1.5:1.0:1.5",
    application: "Broadcasting",
    dosage: "2-3 tonnes/ha",
    timing: "1-2 weeks before sowing",
    benefits: ["Rich in nutrients", "Improves soil health", "Water retention"],
    price: 800,
    availability: "medium",
  },
  {
    id: "neem-cake",
    name: "Neem Cake",
    type: "organic",
    npkRatio: "5:1:2",
    application: "Broadcasting",
    dosage: "200-250 kg/ha",
    timing: "At sowing",
    benefits: ["Pest control", "Slow release nitrogen", "Soil conditioning"],
    price: 1500,
    availability: "medium",
  },
  // Bio-fertilizers
  {
    id: "rhizobium",
    name: "Rhizobium Culture",
    type: "bio",
    npkRatio: "N-fixing",
    application: "Seed treatment",
    dosage: "200g/10kg seeds",
    timing: "Before sowing",
    benefits: ["Nitrogen fixation", "Root nodulation", "Eco-friendly"],
    price: 150,
    availability: "medium",
  },
  {
    id: "psb",
    name: "Phosphate Solubilizing Bacteria",
    type: "bio",
    npkRatio: "P-solubilizing",
    application: "Seed treatment",
    dosage: "200g/10kg seeds",
    timing: "Before sowing",
    benefits: ["Phosphorus availability", "Root growth", "Soil health"],
    price: 180,
    availability: "medium",
  },
]

export const cropFertilizerRecommendations: CropFertilizerRecommendation[] = [
  {
    crop: "Rice (Paddy)",
    primaryFertilizers: [
      fertilizerDatabase.find((f) => f.id === "urea")!,
      fertilizerDatabase.find((f) => f.id === "dap")!,
      fertilizerDatabase.find((f) => f.id === "mop")!,
    ],
    secondaryFertilizers: [fertilizerDatabase.find((f) => f.id === "npk-10-26-26")!],
    organicAlternatives: [
      fertilizerDatabase.find((f) => f.id === "fym")!,
      fertilizerDatabase.find((f) => f.id === "vermicompost")!,
    ],
  },
  {
    crop: "Wheat",
    primaryFertilizers: [
      fertilizerDatabase.find((f) => f.id === "urea")!,
      fertilizerDatabase.find((f) => f.id === "dap")!,
      fertilizerDatabase.find((f) => f.id === "mop")!,
    ],
    secondaryFertilizers: [fertilizerDatabase.find((f) => f.id === "npk-10-26-26")!],
    organicAlternatives: [
      fertilizerDatabase.find((f) => f.id === "fym")!,
      fertilizerDatabase.find((f) => f.id === "neem-cake")!,
    ],
  },
  {
    crop: "Maize",
    primaryFertilizers: [
      fertilizerDatabase.find((f) => f.id === "urea")!,
      fertilizerDatabase.find((f) => f.id === "dap")!,
      fertilizerDatabase.find((f) => f.id === "mop")!,
    ],
    secondaryFertilizers: [fertilizerDatabase.find((f) => f.id === "npk-10-26-26")!],
    organicAlternatives: [
      fertilizerDatabase.find((f) => f.id === "fym")!,
      fertilizerDatabase.find((f) => f.id === "vermicompost")!,
    ],
  },
  {
    crop: "Sugarcane",
    primaryFertilizers: [
      fertilizerDatabase.find((f) => f.id === "urea")!,
      fertilizerDatabase.find((f) => f.id === "dap")!,
      fertilizerDatabase.find((f) => f.id === "mop")!,
    ],
    secondaryFertilizers: [fertilizerDatabase.find((f) => f.id === "npk-10-26-26")!],
    organicAlternatives: [
      fertilizerDatabase.find((f) => f.id === "fym")!,
      fertilizerDatabase.find((f) => f.id === "vermicompost")!,
      fertilizerDatabase.find((f) => f.id === "neem-cake")!,
    ],
  },
  {
    crop: "Cotton",
    primaryFertilizers: [
      fertilizerDatabase.find((f) => f.id === "urea")!,
      fertilizerDatabase.find((f) => f.id === "dap")!,
      fertilizerDatabase.find((f) => f.id === "mop")!,
    ],
    secondaryFertilizers: [fertilizerDatabase.find((f) => f.id === "npk-10-26-26")!],
    organicAlternatives: [
      fertilizerDatabase.find((f) => f.id === "fym")!,
      fertilizerDatabase.find((f) => f.id === "neem-cake")!,
    ],
  },
]

export const getDiseaseAnalysis = (imageType: "crop" | "soil", cropType?: string) => {
  const diseases = {
    rice: [
      { name: "Blast Disease", severity: "High", treatment: "Apply Tricyclazole fungicide", confidence: 85 },
      { name: "Brown Spot", severity: "Medium", treatment: "Use Mancozeb spray", confidence: 78 },
      { name: "Bacterial Blight", severity: "High", treatment: "Apply Copper Oxychloride", confidence: 92 },
    ],
    wheat: [
      { name: "Rust Disease", severity: "High", treatment: "Apply Propiconazole", confidence: 88 },
      { name: "Powdery Mildew", severity: "Medium", treatment: "Use Sulfur-based fungicide", confidence: 82 },
      { name: "Leaf Blight", severity: "Medium", treatment: "Apply Mancozeb", confidence: 75 },
    ],
    maize: [
      { name: "Corn Borer", severity: "High", treatment: "Apply Chlorpyrifos", confidence: 90 },
      { name: "Leaf Spot", severity: "Medium", treatment: "Use Carbendazim", confidence: 80 },
      { name: "Downy Mildew", severity: "High", treatment: "Apply Metalaxyl", confidence: 85 },
    ],
  }

  const soilIssues = [
    { name: "Nutrient Deficiency", severity: "Medium", treatment: "Apply balanced NPK fertilizer", confidence: 88 },
    { name: "pH Imbalance", severity: "High", treatment: "Add lime to increase pH", confidence: 92 },
    { name: "Organic Matter Low", severity: "Medium", treatment: "Add compost or FYM", confidence: 85 },
  ]

  if (imageType === "soil") {
    return soilIssues
  }

  const cropKey = cropType?.toLowerCase().includes("rice")
    ? "rice"
    : cropType?.toLowerCase().includes("wheat")
      ? "wheat"
      : cropType?.toLowerCase().includes("maize")
        ? "maize"
        : "rice"

  return diseases[cropKey as keyof typeof diseases] || diseases.rice
}
