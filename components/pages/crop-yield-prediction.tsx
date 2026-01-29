"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { useLanguage } from "@/lib/contexts/language-context"

interface YieldPredictionData {
  cropType: string
  landArea: number
  soilType: string
  soilPh: number
  nitrogen: number
  phosphorus: number
  potassium: number
  temperature: number
  humidity: number
  rainfall: number
  irrigationType: string
  fertilizerUsage: string
  seedVariety: string
  plantingDate: string
  previousYield: number
}

interface YieldResult {
  predictedYield: number
  yieldPerHectare: number
  confidenceScore: number
  factors: {
    soilHealth: number
    weatherConditions: number
    nutrientBalance: number
    irrigationEfficiency: number
    seedQuality: number
  }
  recommendations: string[]
  riskFactors: string[]
}

export function CropYieldPredictionPage() {
  const { t } = useLanguage()
  const [formData, setFormData] = useState<YieldPredictionData>({
    cropType: "",
    landArea: 1,
    soilType: "",
    soilPh: 7,
    nitrogen: 50,
    phosphorus: 30,
    potassium: 40,
    temperature: 25,
    humidity: 60,
    rainfall: 800,
    irrigationType: "",
    fertilizerUsage: "",
    seedVariety: "",
    plantingDate: "",
    previousYield: 0,
  })

  const [result, setResult] = useState<YieldResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const cropTypes = [
    { value: "rice", label: "Rice (धान)" },
    { value: "wheat", label: "Wheat (गेहूं)" },
    { value: "cotton", label: "Cotton (कपास)" },
    { value: "sugarcane", label: "Sugarcane (गन्ना)" },
    { value: "groundnut", label: "Groundnut (मूंगफली)" },
    { value: "maize", label: "Maize (मक्का)" },
    { value: "soybean", label: "Soybean (सोयाबीन)" },
    { value: "mustard", label: "Mustard (सरसों)" },
  ]

  const soilTypes = [
    { value: "alluvial", label: "Alluvial Soil" },
    { value: "black", label: "Black Soil (Regur)" },
    { value: "red", label: "Red Soil" },
    { value: "laterite", label: "Laterite Soil" },
    { value: "sandy", label: "Sandy Soil" },
    { value: "clay", label: "Clay Soil" },
  ]

  const irrigationTypes = [
    { value: "drip", label: "Drip Irrigation" },
    { value: "sprinkler", label: "Sprinkler Irrigation" },
    { value: "flood", label: "Flood Irrigation" },
    { value: "furrow", label: "Furrow Irrigation" },
    { value: "rainfed", label: "Rain-fed" },
  ]

  const fertilizerUsage = [
    { value: "organic", label: "Organic Only" },
    { value: "chemical", label: "Chemical Only" },
    { value: "mixed", label: "Organic + Chemical" },
    { value: "minimal", label: "Minimal Usage" },
  ]

  const predictYield = async () => {
    setIsLoading(true)

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Advanced yield prediction algorithm
    const baseYields: Record<string, number> = {
      rice: 4.5,
      wheat: 3.2,
      cotton: 2.8,
      sugarcane: 75,
      groundnut: 2.1,
      maize: 5.5,
      soybean: 2.3,
      mustard: 1.8,
    }

    const baseYield = baseYields[formData.cropType] || 3.0

    // Calculate factors
    const soilHealthFactor = calculateSoilHealth()
    const weatherFactor = calculateWeatherConditions()
    const nutrientFactor = calculateNutrientBalance()
    const irrigationFactor = calculateIrrigationEfficiency()
    const seedFactor = calculateSeedQuality()

    // Overall yield multiplier
    const yieldMultiplier =
      soilHealthFactor * 0.25 + weatherFactor * 0.25 + nutrientFactor * 0.2 + irrigationFactor * 0.2 + seedFactor * 0.1

    const predictedYieldPerHectare = baseYield * yieldMultiplier
    const totalPredictedYield = predictedYieldPerHectare * formData.landArea

    const confidenceScore = Math.min(
      95,
      Math.max(60, (soilHealthFactor + weatherFactor + nutrientFactor + irrigationFactor + seedFactor) * 20 - 20),
    )

    setResult({
      predictedYield: Math.round(totalPredictedYield * 100) / 100,
      yieldPerHectare: Math.round(predictedYieldPerHectare * 100) / 100,
      confidenceScore: Math.round(confidenceScore),
      factors: {
        soilHealth: Math.round(soilHealthFactor * 100),
        weatherConditions: Math.round(weatherFactor * 100),
        nutrientBalance: Math.round(nutrientFactor * 100),
        irrigationEfficiency: Math.round(irrigationFactor * 100),
        seedQuality: Math.round(seedFactor * 100),
      },
      recommendations: generateRecommendations(),
      riskFactors: generateRiskFactors(),
    })

    setIsLoading(false)
  }

  const calculateSoilHealth = () => {
    let score = 0.5

    // pH factor
    const optimalPh = formData.cropType === "rice" ? 6.5 : 7.0
    const phDiff = Math.abs(formData.soilPh - optimalPh)
    score += (1 - Math.min(phDiff / 2, 0.3)) * 0.4

    // Soil type factor
    const soilBonus: Record<string, number> = {
      alluvial: 0.3,
      black: 0.25,
      red: 0.15,
      laterite: 0.1,
      sandy: 0.05,
      clay: 0.2,
    }
    score += soilBonus[formData.soilType] || 0.1

    return Math.min(1, Math.max(0.3, score))
  }

  const calculateWeatherConditions = () => {
    let score = 0.5

    // Temperature factor
    const optimalTemp = formData.cropType === "rice" ? 28 : 25
    const tempDiff = Math.abs(formData.temperature - optimalTemp)
    score += (1 - Math.min(tempDiff / 10, 0.4)) * 0.3

    // Humidity factor
    const optimalHumidity = formData.cropType === "rice" ? 70 : 60
    const humidityDiff = Math.abs(formData.humidity - optimalHumidity)
    score += (1 - Math.min(humidityDiff / 30, 0.3)) * 0.2

    // Rainfall factor
    const optimalRainfall = formData.cropType === "rice" ? 1200 : 800
    const rainfallRatio = formData.rainfall / optimalRainfall
    score += Math.min(rainfallRatio, 1.5) * 0.3

    return Math.min(1, Math.max(0.3, score))
  }

  const calculateNutrientBalance = () => {
    const nRatio = formData.nitrogen / 80
    const pRatio = formData.phosphorus / 50
    const kRatio = formData.potassium / 60

    const balance = (nRatio + pRatio + kRatio) / 3
    return Math.min(1, Math.max(0.3, balance))
  }

  const calculateIrrigationEfficiency = () => {
    const efficiency: Record<string, number> = {
      drip: 0.95,
      sprinkler: 0.85,
      furrow: 0.7,
      flood: 0.6,
      rainfed: 0.5,
    }
    return efficiency[formData.irrigationType] || 0.6
  }

  const calculateSeedQuality = () => {
    const varietyBonus: Record<string, number> = {
      hybrid: 0.9,
      improved: 0.8,
      traditional: 0.6,
      certified: 0.85,
    }
    return varietyBonus[formData.seedVariety] || 0.7
  }

  const generateRecommendations = () => {
    const recommendations = []

    if (formData.soilPh < 6.0) {
      recommendations.push("Apply lime to increase soil pH for better nutrient uptake")
    } else if (formData.soilPh > 8.0) {
      recommendations.push("Apply organic matter to reduce soil alkalinity")
    }

    if (formData.nitrogen < 40) {
      recommendations.push("Increase nitrogen application through urea or organic manure")
    }

    if (formData.irrigationType === "flood") {
      recommendations.push("Consider switching to drip irrigation for 30% water savings")
    }

    if (formData.fertilizerUsage === "chemical") {
      recommendations.push("Incorporate organic fertilizers to improve soil health")
    }

    recommendations.push("Monitor weather conditions and adjust irrigation schedule accordingly")
    recommendations.push("Use certified seeds for better germination and yield")

    return recommendations
  }

  const generateRiskFactors = () => {
    const risks = []

    if (formData.rainfall < 500) {
      risks.push("Low rainfall may require additional irrigation")
    }

    if (formData.temperature > 35) {
      risks.push("High temperature stress may reduce yield")
    }

    if (formData.soilPh < 5.5 || formData.soilPh > 8.5) {
      risks.push("Extreme pH levels may affect nutrient availability")
    }

    if (formData.irrigationType === "rainfed" && formData.rainfall < 800) {
      risks.push("Rain-fed cultivation with low rainfall is risky")
    }

    return risks
  }

  return (
    <div className="container mx-auto p-4 space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-primary">Crop Yield Prediction</h1>
        <p className="text-muted-foreground">
          Predict your crop yield using advanced agricultural parameters and AI analysis
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Form */}
        <Card>
          <CardHeader>
            <CardTitle>Crop & Field Parameters</CardTitle>
            <CardDescription>Enter your field and crop details for accurate yield prediction</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Basic Crop Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="cropType">Crop Type</Label>
                <Select
                  value={formData.cropType}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, cropType: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select crop" />
                  </SelectTrigger>
                  <SelectContent>
                    {cropTypes.map((crop) => (
                      <SelectItem key={crop.value} value={crop.value}>
                        {crop.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="landArea">Land Area (Hectares)</Label>
                <Input
                  id="landArea"
                  type="number"
                  step="0.1"
                  min="0.1"
                  value={formData.landArea}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      landArea: Number.parseFloat(e.target.value) || 0,
                    }))
                  }
                />
              </div>
            </div>

            {/* Soil Parameters */}
            <Separator />
            <h3 className="text-lg font-semibold">Soil Parameters</h3>

            <div className="space-y-2">
              <Label htmlFor="soilType">Soil Type</Label>
              <Select
                value={formData.soilType}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, soilType: value }))}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select soil type" />
                </SelectTrigger>
                <SelectContent>
                  {soilTypes.map((soil) => (
                    <SelectItem key={soil.value} value={soil.value}>
                      {soil.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Soil pH: {formData.soilPh}</Label>
              <Slider
                value={[formData.soilPh]}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, soilPh: value[0] }))}
                min={4}
                max={10}
                step={0.1}
                className="w-full"
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Nitrogen (N): {formData.nitrogen}%</Label>
                <Slider
                  value={[formData.nitrogen]}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, nitrogen: value[0] }))}
                  min={0}
                  max={100}
                  step={1}
                />
              </div>
              <div className="space-y-2">
                <Label>Phosphorus (P): {formData.phosphorus}%</Label>
                <Slider
                  value={[formData.phosphorus]}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, phosphorus: value[0] }))}
                  min={0}
                  max={100}
                  step={1}
                />
              </div>
              <div className="space-y-2">
                <Label>Potassium (K): {formData.potassium}%</Label>
                <Slider
                  value={[formData.potassium]}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, potassium: value[0] }))}
                  min={0}
                  max={100}
                  step={1}
                />
              </div>
            </div>

            {/* Weather Parameters */}
            <Separator />
            <h3 className="text-lg font-semibold">Weather Conditions</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Temperature: {formData.temperature}°C</Label>
                <Slider
                  value={[formData.temperature]}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, temperature: value[0] }))}
                  min={10}
                  max={45}
                  step={1}
                />
              </div>
              <div className="space-y-2">
                <Label>Humidity: {formData.humidity}%</Label>
                <Slider
                  value={[formData.humidity]}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, humidity: value[0] }))}
                  min={20}
                  max={100}
                  step={1}
                />
              </div>
              <div className="space-y-2">
                <Label>Annual Rainfall: {formData.rainfall}mm</Label>
                <Slider
                  value={[formData.rainfall]}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, rainfall: value[0] }))}
                  min={200}
                  max={2000}
                  step={50}
                />
              </div>
            </div>

            {/* Agricultural Practices */}
            <Separator />
            <h3 className="text-lg font-semibold">Agricultural Practices</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Irrigation Type</Label>
                <Select
                  value={formData.irrigationType}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, irrigationType: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select irrigation" />
                  </SelectTrigger>
                  <SelectContent>
                    {irrigationTypes.map((irrigation) => (
                      <SelectItem key={irrigation.value} value={irrigation.value}>
                        {irrigation.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Fertilizer Usage</Label>
                <Select
                  value={formData.fertilizerUsage}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, fertilizerUsage: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select fertilizer type" />
                  </SelectTrigger>
                  <SelectContent>
                    {fertilizerUsage.map((fertilizer) => (
                      <SelectItem key={fertilizer.value} value={fertilizer.value}>
                        {fertilizer.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Seed Variety</Label>
                <Select
                  value={formData.seedVariety}
                  onValueChange={(value) => setFormData((prev) => ({ ...prev, seedVariety: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select seed variety" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hybrid">Hybrid Seeds</SelectItem>
                    <SelectItem value="improved">Improved Variety</SelectItem>
                    <SelectItem value="traditional">Traditional Variety</SelectItem>
                    <SelectItem value="certified">Certified Seeds</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="previousYield">Previous Yield (tons/hectare)</Label>
                <Input
                  id="previousYield"
                  type="number"
                  step="0.1"
                  min="0"
                  value={formData.previousYield}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      previousYield: Number.parseFloat(e.target.value) || 0,
                    }))
                  }
                />
              </div>
            </div>

            <Button
              onClick={predictYield}
              className="w-full"
              size="lg"
              disabled={!formData.cropType || !formData.soilType || isLoading}
            >
              {isLoading ? "Predicting Yield..." : "Predict Crop Yield"}
            </Button>
          </CardContent>
        </Card>

        {/* Results */}
        {result && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                Yield Prediction Results
                <Badge variant="secondary" className="ml-auto">
                  {result.confidenceScore}% Confidence
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Main Results */}
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-primary/10 rounded-lg">
                  <div className="text-2xl font-bold text-primary">{result.predictedYield} tons</div>
                  <div className="text-sm text-muted-foreground">Total Predicted Yield</div>
                </div>
                <div className="text-center p-4 bg-secondary/50 rounded-lg">
                  <div className="text-2xl font-bold">{result.yieldPerHectare} tons/ha</div>
                  <div className="text-sm text-muted-foreground">Yield per Hectare</div>
                </div>
              </div>

              {/* Factor Analysis */}
              <div className="space-y-3">
                <h4 className="font-semibold">Contributing Factors</h4>
                {Object.entries(result.factors).map(([factor, score]) => (
                  <div key={factor} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="capitalize">{factor.replace(/([A-Z])/g, " $1")}</span>
                      <span>{score}%</span>
                    </div>
                    <Progress value={score} className="h-2" />
                  </div>
                ))}
              </div>

              {/* Recommendations */}
              <div className="space-y-2">
                <h4 className="font-semibold">Recommendations</h4>
                <div className="space-y-2">
                  {result.recommendations.map((rec, index) => (
                    <div key={index} className="flex items-start gap-2 text-sm">
                      <span className="text-green-500 mt-0.5">✓</span>
                      <span>{rec}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Risk Factors */}
              {result.riskFactors.length > 0 && (
                <div className="space-y-2">
                  <h4 className="font-semibold text-orange-600">Risk Factors</h4>
                  <div className="space-y-2">
                    {result.riskFactors.map((risk, index) => (
                      <div key={index} className="flex items-start gap-2 text-sm">
                        <span className="text-orange-500 mt-0.5">⚠</span>
                        <span>{risk}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
