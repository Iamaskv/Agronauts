import { statesCropsData } from "@/lib/data/states-crops"
import { getRecommendationsByState } from "@/lib/data/crop-recommendations"
import { odishaCrops } from "@/lib/data/odisha-data"

export interface FarmingRecommendation {
  crop: string
  suitabilityScore: number
  reasons: string[]
  recommendations: {
    irrigation: string
    fertilizer: string
    pestControl: string
    bestPlantingTime: string
  }
  expectedYield: string
  marketPrice: string
  riskFactors: string[]
}

export interface FarmInput {
  state: string
  district?: string
  city?: string
  soilType: string
  farmSize: number
  season: "Kharif" | "Rabi" | "Zaid"
  irrigationAvailable: boolean
  previousCrop?: string
  budget?: number
}

export class RecommendationEngine {
  static generateRecommendations(input: FarmInput): FarmingRecommendation[] {
    let suitableCrops: string[]

    if (input.state === "Odisha") {
      suitableCrops = odishaCrops
    } else {
      const stateData = statesCropsData[input.state as keyof typeof statesCropsData]
      if (!stateData) return []
      suitableCrops = stateData.majorCrops
    }

    const recommendations: FarmingRecommendation[] = []

    for (const crop of suitableCrops.slice(0, 8)) {
      const cropData = getRecommendationsByState(input.state, crop)
      if (!cropData) continue

      const suitabilityScore = this.calculateSuitabilityScore(crop, input)
      const reasons = this.generateReasons(crop, input, suitabilityScore)
      const riskFactors = this.assessRiskFactors(crop, input)

      recommendations.push({
        crop,
        suitabilityScore,
        reasons,
        recommendations: {
          irrigation: cropData.irrigation,
          fertilizer: cropData.fertilizer,
          pestControl: cropData.pestControl,
          bestPlantingTime: cropData.bestPlantingTime,
        },
        expectedYield: cropData.expectedYield,
        marketPrice: cropData.marketPrice,
        riskFactors,
      })
    }

    // Sort by suitability score
    return recommendations.sort((a, b) => b.suitabilityScore - a.suitabilityScore)
  }

  private static calculateSuitabilityScore(crop: string, input: FarmInput): number {
    let score = 70 // Base score

    if (input.state === "Odisha") {
      const odishaSuitableCrops = ["Rice", "Arhar", "Groundnut", "Turmeric", "Maize", "Finger Millet"]
      if (odishaSuitableCrops.includes(crop)) {
        score += 15
      }

      const coastalDistricts = ["Balasore", "Bhadrak", "Kendrapara", "Jagatsinghpur", "Puri", "Ganjam"]
      if (input.district && coastalDistricts.includes(input.district)) {
        if (["Rice", "Groundnut", "Coconut"].includes(crop)) {
          score += 10
        }
      }
    }

    const soilBonus = this.getSoilBonus(crop, input.soilType)
    score += soilBonus

    const seasonBonus = this.getSeasonBonus(crop, input.season)
    score += seasonBonus

    const irrigationBonus = this.getIrrigationBonus(crop, input.irrigationAvailable)
    score += irrigationBonus

    const rotationBonus = this.getRotationBonus(crop, input.previousCrop)
    score += rotationBonus

    return Math.min(100, Math.max(0, score))
  }

  private static getSoilBonus(crop: string, soilType: string): number {
    const soilMap: Record<string, Record<string, number>> = {
      Rice: { "Alluvial Soil": 15, "Black Cotton Soil": 8 },
      Wheat: { "Alluvial Soil": 15, "Black Cotton Soil": 12 },
      Cotton: { "Black Cotton Soil": 15, "Red Soil": 10 },
      Sugarcane: { "Alluvial Soil": 15, "Black Cotton Soil": 12 },
      Groundnut: { "Red Soil": 15, "Alluvial Soil": 8 },
      Arhar: { "Black Cotton Soil": 12, "Red Soil": 10 },
      Turmeric: { "Red Soil": 15, "Laterite Soil": 12 },
      Maize: { "Alluvial Soil": 12, "Red Soil": 10 },
    }
    return soilMap[crop]?.[soilType] || 0
  }

  private static getSeasonBonus(crop: string, season: string): number {
    const seasonMap: Record<string, Record<string, number>> = {
      Rice: { Kharif: 15, Rabi: 8 },
      Wheat: { Rabi: 15, Zaid: 5 },
      Cotton: { Kharif: 15 },
      Sugarcane: { Kharif: 10, Rabi: 8 },
      Groundnut: { Kharif: 12, Rabi: 10 },
      Arhar: { Kharif: 15 },
      Turmeric: { Kharif: 12, Rabi: 8 },
      Maize: { Kharif: 12, Rabi: 10, Zaid: 8 },
    }
    return seasonMap[crop]?.[season] || 0
  }

  private static getIrrigationBonus(crop: string, hasIrrigation: boolean): number {
    const irrigationNeeds: Record<string, number> = {
      Rice: 15,
      Sugarcane: 12,
      Wheat: 10,
      Cotton: 8,
      Groundnut: 5,
      Turmeric: 10,
      Maize: 8,
    }

    if (!hasIrrigation) {
      return -(irrigationNeeds[crop] || 0)
    }
    return irrigationNeeds[crop] || 0
  }

  private static getRotationBonus(crop: string, previousCrop?: string): number {
    if (!previousCrop) return 0

    const rotationBenefits: Record<string, Record<string, number>> = {
      Wheat: { Rice: 8, Cotton: 5, Sugarcane: -5 },
      Rice: { Wheat: 8, Groundnut: 10, Cotton: 5 },
      Cotton: { Wheat: 5, Groundnut: 8, Cotton: -10 },
      Groundnut: { Rice: 10, Wheat: 8, Cotton: 5 },
      Sugarcane: { Wheat: 5, Rice: 3, Sugarcane: -15 },
      Arhar: { Rice: 12, Wheat: 10, Maize: 8 },
      Turmeric: { Rice: 8, Arhar: 10, Groundnut: 6 },
    }

    return rotationBenefits[crop]?.[previousCrop] || 0
  }

  private static generateReasons(crop: string, input: FarmInput, score: number): string[] {
    const reasons: string[] = []

    if (score >= 85) {
      reasons.push(`Excellent choice for ${input.state} climate and soil conditions`)
    } else if (score >= 70) {
      reasons.push(`Good option for your region with proper management`)
    } else if (score >= 50) {
      reasons.push(`Moderate suitability, requires careful planning`)
    } else {
      reasons.push(`Lower suitability, consider alternatives`)
    }

    if (input.state === "Odisha") {
      const traditionalCrops = ["Rice", "Arhar", "Groundnut", "Turmeric", "Finger Millet"]
      if (traditionalCrops.includes(crop)) {
        reasons.push(`Traditional crop of Odisha with established market and expertise`)
      }

      if (crop === "Rice") {
        reasons.push("Ideal for Odisha's monsoon climate and alluvial soils")
      }

      if (crop === "Turmeric" && input.district === "Kandhamal") {
        reasons.push("Kandhamal is famous for high-quality turmeric production")
      }
    }

    if (input.irrigationAvailable) {
      reasons.push("Irrigation availability supports optimal growth")
    } else {
      reasons.push("Rainfed cultivation possible but may affect yield")
    }

    if (input.previousCrop && input.previousCrop !== crop) {
      reasons.push("Crop rotation benefits soil health and pest management")
    }

    return reasons
  }

  private static assessRiskFactors(crop: string, input: FarmInput): string[] {
    const risks: string[] = []

    if (input.state === "Odisha") {
      const coastalDistricts = ["Balasore", "Bhadrak", "Kendrapara", "Jagatsinghpur", "Puri", "Ganjam"]
      if (input.district && coastalDistricts.includes(input.district)) {
        risks.push("Cyclone risk during monsoon season")
      }

      const droughtProneDistricts = ["Kalahandi", "Nuapada", "Balangir", "Bargarh"]
      if (input.district && droughtProneDistricts.includes(input.district)) {
        risks.push("Drought risk in western Odisha")
      }

      if (crop === "Rice" && input.district && ["Cuttack", "Kendrapara", "Jagatsinghpur"].includes(input.district)) {
        risks.push("Flood risk in delta regions")
      }
    }

    const volatileCrops = ["Cotton", "Onion", "Tomato", "Turmeric"]
    if (volatileCrops.includes(crop)) {
      risks.push("Market price volatility")
    }

    const pestProneCrops = ["Cotton", "Rice", "Sugarcane", "Turmeric"]
    if (pestProneCrops.includes(crop)) {
      risks.push("Pest and disease management required")
    }

    const highInputCrops = ["Sugarcane", "Cotton", "Tomato"]
    if (highInputCrops.includes(crop)) {
      risks.push("High input costs for fertilizers and pesticides")
    }

    if (crop === "Rice" && !input.irrigationAvailable) {
      risks.push("Monsoon dependency increases climate risk")
    }

    return risks
  }

  static getSeasonalCalendar(state: string, crop: string) {
    const activities = [
      { month: "January", activity: "Land preparation, seed treatment" },
      { month: "February", activity: "Sowing/transplanting" },
      { month: "March", activity: "First irrigation, weed management" },
      { month: "April", activity: "Fertilizer application, pest monitoring" },
      { month: "May", activity: "Second irrigation, disease management" },
      { month: "June", activity: "Flowering stage care, nutrient management" },
      { month: "July", activity: "Fruit/grain development, water management" },
      { month: "August", activity: "Maturity monitoring, harvest preparation" },
      { month: "September", activity: "Harvesting, post-harvest handling" },
      { month: "October", activity: "Storage, market preparation" },
      { month: "November", activity: "Land preparation for next crop" },
      { month: "December", activity: "Soil testing, planning next season" },
    ]

    return activities
  }
}
