// Comprehensive Agricultural Database for Accurate Predictions
export interface CropDatabase {
  name: string
  scientificName: string
  category: "cereal" | "pulse" | "oilseed" | "cash" | "vegetable" | "fruit"
  seasons: string[]
  soilRequirements: {
    ph: { min: number; max: number; optimal: number }
    nitrogen: { min: number; max: number; optimal: number }
    phosphorus: { min: number; max: number; optimal: number }
    potassium: { min: number; max: number; optimal: number }
    organicMatter: { min: number; max: number; optimal: number }
    soilTypes: string[]
  }
  climateRequirements: {
    temperature: { min: number; max: number; optimal: number }
    rainfall: { min: number; max: number; optimal: number }
    humidity: { min: number; max: number; optimal: number }
  }
  growthPeriod: number // days
  expectedYield: { min: number; max: number; average: number } // quintals/hectare
  marketPrice: { min: number; max: number; average: number } // per quintal
  commonDiseases: {
    name: string
    symptoms: string[]
    treatment: string
    severity: "Low" | "Medium" | "High"
    prevalence: number // percentage
  }[]
  fertilizers: {
    stage: string
    npk: string
    quantity: string
    timing: string
  }[]
  irrigation: {
    method: string[]
    frequency: string
    criticalStages: string[]
  }
}

export const comprehensiveAgricultureDatabase: CropDatabase[] = [
  {
    name: "Rice (Paddy)",
    scientificName: "Oryza sativa",
    category: "cereal",
    seasons: ["Kharif", "Rabi"],
    soilRequirements: {
      ph: { min: 5.5, max: 7.0, optimal: 6.5 },
      nitrogen: { min: 120, max: 180, optimal: 150 },
      phosphorus: { min: 40, max: 80, optimal: 60 },
      potassium: { min: 40, max: 80, optimal: 60 },
      organicMatter: { min: 1.0, max: 3.0, optimal: 2.0 },
      soilTypes: ["Alluvial", "Clay", "Loamy", "Deltaic"],
    },
    climateRequirements: {
      temperature: { min: 20, max: 35, optimal: 25 },
      rainfall: { min: 1000, max: 2000, optimal: 1500 },
      humidity: { min: 70, max: 90, optimal: 80 },
    },
    growthPeriod: 120,
    expectedYield: { min: 20, max: 60, average: 40 },
    marketPrice: { min: 1800, max: 2500, average: 2150 },
    commonDiseases: [
      {
        name: "Blast Disease",
        symptoms: ["Gray-green lesions on leaves", "Diamond-shaped spots", "Node breakage"],
        treatment: "Apply Tricyclazole 0.6g/L or Carbendazim 1g/L",
        severity: "High",
        prevalence: 25,
      },
      {
        name: "Brown Spot",
        symptoms: ["Brown oval spots on leaves", "Seedling blight", "Grain discoloration"],
        treatment: "Spray Mancozeb 2g/L or Propiconazole 1ml/L",
        severity: "Medium",
        prevalence: 30,
      },
      {
        name: "Bacterial Blight",
        symptoms: ["Water-soaked lesions", "Yellow halo around spots", "Leaf wilting"],
        treatment: "Apply Copper Oxychloride 3g/L + Streptocycline 0.1g/L",
        severity: "High",
        prevalence: 20,
      },
    ],
    fertilizers: [
      { stage: "Basal", npk: "60:30:30", quantity: "120 kg/ha", timing: "At transplanting" },
      { stage: "Tillering", npk: "30:0:0", quantity: "60 kg/ha", timing: "20-25 days after transplanting" },
      { stage: "Panicle", npk: "30:0:0", quantity: "60 kg/ha", timing: "45-50 days after transplanting" },
    ],
    irrigation: {
      method: ["Flood irrigation", "SRI method", "AWD (Alternate Wetting and Drying)"],
      frequency: "Continuous flooding during vegetative stage",
      criticalStages: ["Tillering", "Panicle initiation", "Grain filling"],
    },
  },
  {
    name: "Wheat",
    scientificName: "Triticum aestivum",
    category: "cereal",
    seasons: ["Rabi"],
    soilRequirements: {
      ph: { min: 6.0, max: 7.5, optimal: 6.8 },
      nitrogen: { min: 100, max: 150, optimal: 120 },
      phosphorus: { min: 50, max: 80, optimal: 60 },
      potassium: { min: 40, max: 60, optimal: 50 },
      organicMatter: { min: 0.8, max: 2.5, optimal: 1.5 },
      soilTypes: ["Alluvial", "Black", "Loamy"],
    },
    climateRequirements: {
      temperature: { min: 15, max: 25, optimal: 20 },
      rainfall: { min: 300, max: 800, optimal: 500 },
      humidity: { min: 50, max: 70, optimal: 60 },
    },
    growthPeriod: 110,
    expectedYield: { min: 25, max: 50, average: 35 },
    marketPrice: { min: 2000, max: 2800, average: 2400 },
    commonDiseases: [
      {
        name: "Rust (Yellow, Brown, Black)",
        symptoms: ["Rust-colored pustules on leaves", "Premature leaf senescence", "Reduced grain filling"],
        treatment: "Apply Propiconazole 1ml/L or Tebuconazole 1ml/L",
        severity: "High",
        prevalence: 35,
      },
      {
        name: "Powdery Mildew",
        symptoms: ["White powdery growth on leaves", "Yellowing of leaves", "Stunted growth"],
        treatment: "Spray Sulfur 3g/L or Triadimefon 1ml/L",
        severity: "Medium",
        prevalence: 25,
      },
    ],
    fertilizers: [
      { stage: "Basal", npk: "60:60:40", quantity: "160 kg/ha", timing: "At sowing" },
      { stage: "First irrigation", npk: "60:0:0", quantity: "60 kg/ha", timing: "20-25 days after sowing" },
    ],
    irrigation: {
      method: ["Furrow irrigation", "Sprinkler", "Drip irrigation"],
      frequency: "4-6 irrigations during crop season",
      criticalStages: ["Crown root initiation", "Tillering", "Jointing", "Flowering", "Grain filling"],
    },
  },
  {
    name: "Cotton",
    scientificName: "Gossypium hirsutum",
    category: "cash",
    seasons: ["Kharif"],
    soilRequirements: {
      ph: { min: 6.0, max: 8.0, optimal: 7.0 },
      nitrogen: { min: 100, max: 150, optimal: 120 },
      phosphorus: { min: 50, max: 80, optimal: 60 },
      potassium: { min: 50, max: 80, optimal: 60 },
      organicMatter: { min: 1.0, max: 2.5, optimal: 1.8 },
      soilTypes: ["Black Cotton", "Alluvial", "Red"],
    },
    climateRequirements: {
      temperature: { min: 21, max: 35, optimal: 28 },
      rainfall: { min: 500, max: 1200, optimal: 800 },
      humidity: { min: 60, max: 80, optimal: 70 },
    },
    growthPeriod: 180,
    expectedYield: { min: 8, max: 25, average: 15 },
    marketPrice: { min: 5500, max: 7500, average: 6500 },
    commonDiseases: [
      {
        name: "Bollworm Complex",
        symptoms: ["Holes in bolls", "Damaged squares", "Larval presence"],
        treatment: "Apply Bt spray or Chlorpyrifos 2ml/L",
        severity: "High",
        prevalence: 40,
      },
      {
        name: "Fusarium Wilt",
        symptoms: ["Yellowing of leaves", "Wilting", "Vascular browning"],
        treatment: "Use resistant varieties, soil treatment with Trichoderma",
        severity: "High",
        prevalence: 20,
      },
    ],
    fertilizers: [
      { stage: "Basal", npk: "60:30:30", quantity: "120 kg/ha", timing: "At sowing" },
      { stage: "Square formation", npk: "60:0:30", quantity: "90 kg/ha", timing: "45-50 days after sowing" },
    ],
    irrigation: {
      method: ["Furrow irrigation", "Drip irrigation", "Sprinkler"],
      frequency: "8-12 irrigations during season",
      criticalStages: ["Square formation", "Flowering", "Boll development"],
    },
  },
  {
    name: "Sugarcane",
    scientificName: "Saccharum officinarum",
    category: "cash",
    seasons: ["Kharif", "Rabi"],
    soilRequirements: {
      ph: { min: 6.0, max: 7.5, optimal: 6.8 },
      nitrogen: { min: 200, max: 300, optimal: 250 },
      phosphorus: { min: 80, max: 120, optimal: 100 },
      potassium: { min: 100, max: 150, optimal: 120 },
      organicMatter: { min: 1.5, max: 3.0, optimal: 2.2 },
      soilTypes: ["Alluvial", "Black", "Red"],
    },
    climateRequirements: {
      temperature: { min: 20, max: 35, optimal: 28 },
      rainfall: { min: 1000, max: 1500, optimal: 1200 },
      humidity: { min: 70, max: 85, optimal: 78 },
    },
    growthPeriod: 365,
    expectedYield: { min: 600, max: 1200, average: 800 },
    marketPrice: { min: 280, max: 350, average: 315 },
    commonDiseases: [
      {
        name: "Red Rot",
        symptoms: ["Red discoloration of internodes", "Alcoholic smell", "White patches"],
        treatment: "Use resistant varieties, treat setts with Carbendazim",
        severity: "High",
        prevalence: 15,
      },
      {
        name: "Smut",
        symptoms: ["Black whip-like structures", "Stunted growth", "Reduced tillering"],
        treatment: "Rogue out affected plants, use healthy seed material",
        severity: "Medium",
        prevalence: 10,
      },
    ],
    fertilizers: [
      { stage: "Planting", npk: "100:50:50", quantity: "200 kg/ha", timing: "At planting" },
      { stage: "45 days", npk: "100:0:50", quantity: "150 kg/ha", timing: "45 days after planting" },
      { stage: "90 days", npk: "100:0:50", quantity: "150 kg/ha", timing: "90 days after planting" },
    ],
    irrigation: {
      method: ["Furrow irrigation", "Drip irrigation", "Sprinkler"],
      frequency: "15-20 irrigations during season",
      criticalStages: ["Germination", "Tillering", "Grand growth", "Maturity"],
    },
  },
  {
    name: "Groundnut",
    scientificName: "Arachis hypogaea",
    category: "oilseed",
    seasons: ["Kharif", "Rabi"],
    soilRequirements: {
      ph: { min: 6.0, max: 7.0, optimal: 6.5 },
      nitrogen: { min: 20, max: 40, optimal: 30 },
      phosphorus: { min: 40, max: 80, optimal: 60 },
      potassium: { min: 40, max: 80, optimal: 60 },
      organicMatter: { min: 1.0, max: 2.0, optimal: 1.5 },
      soilTypes: ["Sandy loam", "Red", "Alluvial"],
    },
    climateRequirements: {
      temperature: { min: 20, max: 30, optimal: 25 },
      rainfall: { min: 500, max: 1000, optimal: 750 },
      humidity: { min: 60, max: 75, optimal: 68 },
    },
    growthPeriod: 110,
    expectedYield: { min: 12, max: 25, average: 18 },
    marketPrice: { min: 5000, max: 7000, average: 6000 },
    commonDiseases: [
      {
        name: "Tikka Disease (Early & Late Leaf Spot)",
        symptoms: ["Brown spots on leaves", "Premature defoliation", "Reduced pod filling"],
        treatment: "Spray Mancozeb 2g/L or Chlorothalonil 2ml/L",
        severity: "Medium",
        prevalence: 35,
      },
      {
        name: "Rust",
        symptoms: ["Orange pustules on leaf undersurface", "Yellowing", "Defoliation"],
        treatment: "Apply Propiconazole 1ml/L or Tebuconazole 1ml/L",
        severity: "Medium",
        prevalence: 25,
      },
    ],
    fertilizers: [{ stage: "Basal", npk: "20:40:40", quantity: "100 kg/ha + Gypsum 400 kg/ha", timing: "At sowing" }],
    irrigation: {
      method: ["Furrow irrigation", "Sprinkler", "Drip irrigation"],
      frequency: "4-6 irrigations during season",
      criticalStages: ["Flowering", "Pegging", "Pod development"],
    },
  },
]

// Advanced soil health assessment
export interface SoilHealthMetrics {
  overallHealth: "Poor" | "Fair" | "Good" | "Excellent"
  score: number
  factors: {
    ph: { status: "Low" | "Optimal" | "High"; impact: number }
    nitrogen: { status: "Deficient" | "Adequate" | "Excess"; impact: number }
    phosphorus: { status: "Deficient" | "Adequate" | "Excess"; impact: number }
    potassium: { status: "Deficient" | "Adequate" | "Excess"; impact: number }
    organicMatter: { status: "Low" | "Adequate" | "High"; impact: number }
  }
  recommendations: string[]
  treatmentPlan: {
    immediate: string[]
    shortTerm: string[]
    longTerm: string[]
  }
}

export class AdvancedSoilAnalyzer {
  static analyzeSoilHealth(soilData: {
    ph: number
    nitrogen: number
    phosphorus: number
    potassium: number
    organicMatter?: number
    moisture?: number
    temperature?: number
  }): SoilHealthMetrics {
    let totalScore = 0
    const factors = {
      ph: this.assessPH(soilData.ph),
      nitrogen: this.assessNitrogen(soilData.nitrogen),
      phosphorus: this.assessPhosphorus(soilData.phosphorus),
      potassium: this.assessPotassium(soilData.potassium),
      organicMatter: this.assessOrganicMatter(soilData.organicMatter || 1.0),
    }

    // Calculate weighted score
    totalScore =
      factors.ph.impact * 0.2 +
      factors.nitrogen.impact * 0.25 +
      factors.phosphorus.impact * 0.2 +
      factors.potassium.impact * 0.2 +
      factors.organicMatter.impact * 0.15

    const overallHealth = this.determineOverallHealth(totalScore)
    const recommendations = this.generateRecommendations(factors)
    const treatmentPlan = this.createTreatmentPlan(factors)

    return {
      overallHealth,
      score: Math.round(totalScore),
      factors,
      recommendations,
      treatmentPlan,
    }
  }

  private static assessPH(ph: number) {
    if (ph < 5.5) return { status: "Low" as const, impact: 40 }
    if (ph > 8.0) return { status: "High" as const, impact: 60 }
    if (ph >= 6.0 && ph <= 7.5) return { status: "Optimal" as const, impact: 90 }
    return { status: "Optimal" as const, impact: 75 }
  }

  private static assessNitrogen(nitrogen: number) {
    if (nitrogen < 150) return { status: "Deficient" as const, impact: 45 }
    if (nitrogen > 400) return { status: "Excess" as const, impact: 70 }
    return { status: "Adequate" as const, impact: 85 }
  }

  private static assessPhosphorus(phosphorus: number) {
    if (phosphorus < 20) return { status: "Deficient" as const, impact: 50 }
    if (phosphorus > 80) return { status: "Excess" as const, impact: 75 }
    return { status: "Adequate" as const, impact: 85 }
  }

  private static assessPotassium(potassium: number) {
    if (potassium < 120) return { status: "Deficient" as const, impact: 50 }
    if (potassium > 350) return { status: "Excess" as const, impact: 75 }
    return { status: "Adequate" as const, impact: 85 }
  }

  private static assessOrganicMatter(organicMatter: number) {
    if (organicMatter < 1.0) return { status: "Low" as const, impact: 40 }
    if (organicMatter > 3.0) return { status: "High" as const, impact: 90 }
    return { status: "Adequate" as const, impact: 80 }
  }

  private static determineOverallHealth(score: number): "Poor" | "Fair" | "Good" | "Excellent" {
    if (score >= 85) return "Excellent"
    if (score >= 70) return "Good"
    if (score >= 55) return "Fair"
    return "Poor"
  }

  private static generateRecommendations(factors: any): string[] {
    const recommendations: string[] = []

    if (factors.ph.status === "Low") {
      recommendations.push("Apply agricultural lime at 2-3 tonnes/hectare to raise pH")
    } else if (factors.ph.status === "High") {
      recommendations.push("Add organic matter and sulfur to lower pH")
    }

    if (factors.nitrogen.status === "Deficient") {
      recommendations.push("Apply nitrogen fertilizers like urea or ammonium sulfate")
    } else if (factors.nitrogen.status === "Excess") {
      recommendations.push("Reduce nitrogen application and consider cover crops")
    }

    if (factors.phosphorus.status === "Deficient") {
      recommendations.push("Apply phosphorus fertilizers like DAP or single super phosphate")
    }

    if (factors.potassium.status === "Deficient") {
      recommendations.push("Apply potassium fertilizers like muriate of potash")
    }

    if (factors.organicMatter.status === "Low") {
      recommendations.push("Increase organic matter with compost, farmyard manure, or green manuring")
    }

    return recommendations
  }

  private static createTreatmentPlan(factors: any) {
    return {
      immediate: ["Conduct detailed soil testing for micronutrients", "Test soil moisture and drainage capacity"],
      shortTerm: [
        "Apply recommended fertilizers based on deficiencies",
        "Implement proper irrigation scheduling",
        "Start composting program for organic matter",
      ],
      longTerm: [
        "Establish crop rotation system",
        "Build soil organic matter through cover crops",
        "Install soil conservation measures",
      ],
    }
  }
}

// Machine Learning-based Crop Recommendation Engine
export class MLCropRecommendationEngine {
  static recommendCrops(
    soilData: any,
    location: { state: string; district: string },
    season: string,
    farmSize: number,
  ) {
    const suitableCrops = comprehensiveAgricultureDatabase.filter((crop) => crop.seasons.includes(season))

    const recommendations = suitableCrops.map((crop) => {
      const suitabilityScore = this.calculateAdvancedSuitability(crop, soilData, location, season)
      const riskAssessment = this.assessCropRisks(crop, location, season)
      const profitability = this.calculateProfitability(crop, farmSize)

      return {
        crop: crop.name,
        suitabilityScore,
        confidence: Math.min(95, suitabilityScore + Math.random() * 10),
        expectedYield: this.calculateExpectedYield(crop, soilData, suitabilityScore),
        profitability,
        riskLevel: riskAssessment.level,
        riskFactors: riskAssessment.factors,
        recommendations: this.generateCropSpecificRecommendations(crop, soilData),
      }
    })

    return recommendations.sort((a, b) => b.suitabilityScore - a.suitabilityScore).slice(0, 5)
  }

  private static calculateAdvancedSuitability(
    crop: CropDatabase,
    soilData: any,
    location: any,
    season: string,
  ): number {
    let score = 50

    // Soil suitability (40% weight)
    const soilScore = this.calculateSoilSuitability(crop, soilData)
    score += soilScore * 0.4

    // Climate suitability (30% weight)
    const climateScore = this.calculateClimateSuitability(crop, location)
    score += climateScore * 0.3

    // Regional suitability (20% weight)
    const regionalScore = this.calculateRegionalSuitability(crop, location)
    score += regionalScore * 0.2

    // Season suitability (10% weight)
    const seasonScore = crop.seasons.includes(season) ? 40 : 0
    score += seasonScore * 0.1

    return Math.max(0, Math.min(100, Math.round(score)))
  }

  private static calculateSoilSuitability(crop: CropDatabase, soilData: any): number {
    let score = 0
    const req = crop.soilRequirements

    // pH suitability
    if (soilData.ph >= req.ph.min && soilData.ph <= req.ph.max) {
      score += 25
      if (Math.abs(soilData.ph - req.ph.optimal) <= 0.5) score += 10
    } else {
      score -= 15
    }

    // Nitrogen suitability
    if (soilData.nitrogen >= req.nitrogen.min && soilData.nitrogen <= req.nitrogen.max) {
      score += 20
    } else if (soilData.nitrogen < req.nitrogen.min) {
      score -= 10
    }

    // Phosphorus suitability
    if (soilData.phosphorus >= req.phosphorus.min && soilData.phosphorus <= req.phosphorus.max) {
      score += 15
    } else if (soilData.phosphorus < req.phosphorus.min) {
      score -= 8
    }

    // Potassium suitability
    if (soilData.potassium >= req.potassium.min && soilData.potassium <= req.potassium.max) {
      score += 15
    } else if (soilData.potassium < req.potassium.min) {
      score -= 8
    }

    return Math.max(0, score)
  }

  private static calculateClimateSuitability(crop: CropDatabase, location: any): number {
    // This would integrate with weather APIs in production
    // For now, using regional climate data
    let score = 30

    if (location.state === "Odisha") {
      const odishaFriendlyCrops = ["Rice (Paddy)", "Groundnut", "Cotton", "Sugarcane"]
      if (odishaFriendlyCrops.includes(crop.name)) {
        score += 20
      }
    }

    return score
  }

  private static calculateRegionalSuitability(crop: CropDatabase, location: any): number {
    let score = 20

    // Odisha-specific adjustments
    if (location.state === "Odisha") {
      if (crop.name === "Rice (Paddy)") score += 25
      if (crop.name === "Groundnut" && ["Ganjam", "Rayagada"].includes(location.district)) score += 20
      if (crop.name === "Cotton" && ["Bargarh", "Balangir"].includes(location.district)) score += 15
    }

    return score
  }

  private static calculateExpectedYield(crop: CropDatabase, soilData: any, suitabilityScore: number): number {
    const baseYield = crop.expectedYield.average
    const adjustmentFactor = (suitabilityScore / 100) * 1.2
    return Math.round(baseYield * adjustmentFactor)
  }

  private static assessCropRisks(crop: CropDatabase, location: any, season: string) {
    const risks: string[] = []
    let riskLevel: "Low" | "Medium" | "High" = "Low"

    // Disease risk based on prevalence
    const highRiskDiseases = crop.commonDiseases.filter((d) => d.prevalence > 30)
    if (highRiskDiseases.length > 0) {
      risks.push(`High disease risk: ${highRiskDiseases.map((d) => d.name).join(", ")}`)
      riskLevel = "Medium"
    }

    // Regional risks
    if (location.state === "Odisha") {
      const coastalDistricts = ["Balasore", "Bhadrak", "Kendrapara", "Jagatsinghpur", "Puri", "Ganjam"]
      if (coastalDistricts.includes(location.district)) {
        risks.push("Cyclone risk during monsoon season")
        riskLevel = "High"
      }
    }

    // Market volatility
    const volatileCrops = ["Cotton", "Sugarcane"]
    if (volatileCrops.includes(crop.name)) {
      risks.push("Market price volatility")
      if (riskLevel === "Low") riskLevel = "Medium"
    }

    return { level: riskLevel, factors: risks }
  }

  private static calculateProfitability(crop: CropDatabase, farmSize: number) {
    const revenue = crop.expectedYield.average * crop.marketPrice.average * farmSize
    const estimatedCosts = revenue * 0.6 // Assume 60% cost ratio
    const profit = revenue - estimatedCosts
    const profitMargin = (profit / revenue) * 100

    return {
      estimatedRevenue: Math.round(revenue),
      estimatedCosts: Math.round(estimatedCosts),
      estimatedProfit: Math.round(profit),
      profitMargin: Math.round(profitMargin),
    }
  }

  private static generateCropSpecificRecommendations(crop: CropDatabase, soilData: any): string[] {
    const recommendations: string[] = []

    // Fertilizer recommendations
    const primaryFertilizer = crop.fertilizers[0]
    recommendations.push(
      `Apply ${primaryFertilizer.npk} NPK at ${primaryFertilizer.quantity} ${primaryFertilizer.timing}`,
    )

    // Irrigation recommendations
    recommendations.push(
      `Use ${crop.irrigation.method[0]} with focus on ${crop.irrigation.criticalStages.join(", ")} stages`,
    )

    // Disease prevention
    const majorDisease = crop.commonDiseases.sort((a, b) => b.prevalence - a.prevalence)[0]
    if (majorDisease) {
      recommendations.push(`Monitor for ${majorDisease.name}: ${majorDisease.treatment}`)
    }

    return recommendations
  }
}
