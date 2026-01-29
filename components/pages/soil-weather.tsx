"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import {
  CloudRain,
  Thermometer,
  Droplets,
  Wind,
  Sun,
  Cloud,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  RefreshCw,
} from "lucide-react"
import { odishaDistricts } from "@/lib/data/odisha-data"

export function SoilWeatherPage() {
  const [selectedDistrict, setSelectedDistrict] = useState("")
  const [selectedCity, setSelectedCity] = useState("")
  const [isManualFetching, setIsManualFetching] = useState(false)

  // Mock weather data
  const weatherData = {
    current: {
      temperature: 32,
      humidity: 78,
      windSpeed: 15,
      rainfall: 8.5,
      uvIndex: 8,
      condition: "Partly Cloudy",
    },
    forecast: [
      { day: "Today", high: 34, low: 26, condition: "Sunny", rain: 10 },
      { day: "Tomorrow", high: 32, low: 25, condition: "Cloudy", rain: 40 },
      { day: "Wed", high: 30, low: 24, condition: "Rainy", rain: 85 },
      { day: "Thu", high: 31, low: 25, condition: "Partly Cloudy", rain: 20 },
      { day: "Fri", high: 33, low: 27, condition: "Sunny", rain: 5 },
    ],
  }

  // Mock soil data
  const soilData = {
    ph: 6.5,
    nitrogen: 78,
    phosphorus: 58,
    potassium: 82,
    organicMatter: 2.8,
    moisture: 42,
    temperature: 27,
    conductivity: 1.4,
  }

  const getSoilHealthScore = () => {
    const scores = [soilData.nitrogen, soilData.phosphorus, soilData.potassium]
    return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
  }

  const getWeatherIcon = (condition: string) => {
    switch (condition.toLowerCase()) {
      case "sunny":
        return <Sun className="h-6 w-6 text-secondary" />
      case "cloudy":
      case "partly cloudy":
        return <Cloud className="h-6 w-6 text-muted-foreground" />
      case "rainy":
        return <CloudRain className="h-6 w-6 text-secondary" />
      default:
        return <Sun className="h-6 w-6 text-secondary" />
    }
  }

  const handleManualFetch = () => {
    if (!selectedDistrict || !selectedCity) return

    setIsManualFetching(true)
    setTimeout(() => {
      setIsManualFetching(false)
      // Simulate data refresh
    }, 2000)
  }

  const cities = selectedDistrict ? odishaDistricts.find((d) => d.name === selectedDistrict)?.cities || [] : []

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Soil & Weather Data</h1>
        <p className="text-muted-foreground">
          Monitor soil health and weather conditions for optimal farming decisions
        </p>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Location & Data Controls</CardTitle>
          <CardDescription>Select your location and manually fetch latest data</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="space-y-2">
              <Label htmlFor="district">District</Label>
              <Select
                value={selectedDistrict}
                onValueChange={(value) => {
                  setSelectedDistrict(value)
                  setSelectedCity("")
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select district" />
                </SelectTrigger>
                <SelectContent>
                  {odishaDistricts.map((district) => (
                    <SelectItem key={district.name} value={district.name}>
                      {district.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="city">City</Label>
              <Select value={selectedCity} onValueChange={setSelectedCity} disabled={!selectedDistrict}>
                <SelectTrigger>
                  <SelectValue placeholder="Select city" />
                </SelectTrigger>
                <SelectContent>
                  {cities.map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Manual Fetch</Label>
              <Button
                onClick={handleManualFetch}
                disabled={!selectedDistrict || !selectedCity || isManualFetching}
                className="w-full"
              >
                {isManualFetching ? (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    Fetching...
                  </>
                ) : (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Fetch Latest Data
                  </>
                )}
              </Button>
            </div>
          </div>
          {selectedDistrict && selectedCity && (
            <Badge variant="outline" className="text-sm">
              📍 {selectedCity}, {selectedDistrict}, Odisha
            </Badge>
          )}
        </CardContent>
      </Card>

      <Tabs defaultValue="weather" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 max-w-md">
          <TabsTrigger value="weather">Weather Data</TabsTrigger>
          <TabsTrigger value="soil">Soil Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="weather" className="space-y-6">
          {/* Current Weather */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <CloudRain className="h-5 w-5" />
                  Current Weather
                </span>
                <Badge variant="outline">
                  {selectedDistrict && selectedCity ? `${selectedCity}, ${selectedDistrict}` : "Bhubaneswar, Khordha"}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <Thermometer className="h-8 w-8 text-destructive mx-auto mb-2" />
                  <div className="text-2xl font-bold">{weatherData.current.temperature}°C</div>
                  <div className="text-sm text-muted-foreground">Temperature</div>
                </div>
                <div className="text-center">
                  <Droplets className="h-8 w-8 text-secondary mx-auto mb-2" />
                  <div className="text-2xl font-bold">{weatherData.current.humidity}%</div>
                  <div className="text-sm text-muted-foreground">Humidity</div>
                </div>
                <div className="text-center">
                  <Wind className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <div className="text-2xl font-bold">{weatherData.current.windSpeed} km/h</div>
                  <div className="text-sm text-muted-foreground">Wind Speed</div>
                </div>
                <div className="text-center">
                  <CloudRain className="h-8 w-8 text-secondary mx-auto mb-2" />
                  <div className="text-2xl font-bold">{weatherData.current.rainfall} mm</div>
                  <div className="text-sm text-muted-foreground">Rainfall</div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-secondary/10 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="h-5 w-5 text-secondary" />
                  <span className="font-semibold text-secondary">Weather Alert</span>
                </div>
                <p className="text-secondary/80 text-sm">
                  Heavy rainfall expected in coastal Odisha in the next 48 hours. Consider adjusting irrigation and
                  field operations.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Weather Forecast */}
          <Card>
            <CardHeader>
              <CardTitle>5-Day Forecast</CardTitle>
              <CardDescription>Plan your farming activities based on weather predictions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {weatherData.forecast.map((day, index) => (
                  <div key={index} className="text-center p-4 border rounded-lg">
                    <div className="font-semibold mb-2">{day.day}</div>
                    <div className="mb-2">{getWeatherIcon(day.condition)}</div>
                    <div className="text-sm text-muted-foreground mb-1">{day.condition}</div>
                    <div className="flex justify-between text-sm">
                      <span className="font-semibold">{day.high}°</span>
                      <span className="text-muted-foreground">{day.low}°</span>
                    </div>
                    <div className="text-xs text-blue-600 mt-1">{day.rain}% rain</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Weather Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle>Weather-Based Recommendations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-primary/10 rounded-lg">
                <h4 className="font-semibold text-primary mb-2">Irrigation Advice</h4>
                <p className="text-primary/80 text-sm">
                  Reduce irrigation for the next 2 days due to expected rainfall. Resume normal schedule from Thursday.
                </p>
              </div>
              <div className="p-4 bg-secondary/10 rounded-lg">
                <h4 className="font-semibold text-secondary mb-2">Pest Management</h4>
                <p className="text-secondary/80 text-sm">
                  High humidity levels may increase fungal disease risk in rice crops. Consider preventive fungicide
                  application.
                </p>
              </div>
              <div className="p-4 bg-accent/10 rounded-lg">
                <h4 className="font-semibold text-accent mb-2">Field Operations</h4>
                <p className="text-accent/80 text-sm">
                  Avoid heavy machinery operations on Wednesday due to expected rainfall and wet soil conditions.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="soil" className="space-y-6">
          {/* Soil Health Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="h-5 w-5 bg-brown-500 rounded-full"></div>
                Soil Health Score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-6">
                <div className="text-4xl font-bold text-primary mb-2">{getSoilHealthScore()}/100</div>
                <Badge variant={getSoilHealthScore() > 75 ? "default" : "secondary"}>
                  {getSoilHealthScore() > 75 ? "Good" : "Needs Improvement"}
                </Badge>
              </div>
              <Progress value={getSoilHealthScore()} className="w-full" />
            </CardContent>
          </Card>

          {/* Soil Parameters */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Nutrient Levels</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Nitrogen (N)</span>
                  <div className="flex items-center gap-2">
                    <Progress value={soilData.nitrogen} className="w-20" />
                    <span className="text-sm font-semibold">{soilData.nitrogen}%</span>
                    {soilData.nitrogen > 80 ? (
                      <TrendingUp className="h-4 w-4 text-primary" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-destructive" />
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Phosphorus (P)</span>
                  <div className="flex items-center gap-2">
                    <Progress value={soilData.phosphorus} className="w-20" />
                    <span className="text-sm font-semibold">{soilData.phosphorus}%</span>
                    {soilData.phosphorus > 70 ? (
                      <TrendingUp className="h-4 w-4 text-primary" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-destructive" />
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Potassium (K)</span>
                  <div className="flex items-center gap-2">
                    <Progress value={soilData.potassium} className="w-20" />
                    <span className="text-sm font-semibold">{soilData.potassium}%</span>
                    {soilData.potassium > 75 ? (
                      <TrendingUp className="h-4 w-4 text-primary" />
                    ) : (
                      <TrendingDown className="h-4 w-4 text-destructive" />
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Physical Properties</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">pH Level</span>
                  <div className="flex items-center gap-2">
                    <Badge variant={soilData.ph >= 6.0 && soilData.ph <= 7.5 ? "default" : "secondary"}>
                      {soilData.ph}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {soilData.ph >= 6.0 && soilData.ph <= 7.5 ? "Optimal" : "Needs Adjustment"}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Moisture Content</span>
                  <div className="flex items-center gap-2">
                    <Progress value={soilData.moisture} className="w-20" />
                    <span className="text-sm font-semibold">{soilData.moisture}%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Organic Matter</span>
                  <div className="flex items-center gap-2">
                    <Badge variant={soilData.organicMatter > 3 ? "default" : "secondary"}>
                      {soilData.organicMatter}%
                    </Badge>
                    <span className="text-xs text-muted-foreground">{soilData.organicMatter > 3 ? "Good" : "Low"}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Temperature</span>
                  <span className="text-sm font-semibold">{soilData.temperature}°C</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Soil Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle>Soil Improvement Recommendations</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-secondary/10 rounded-lg">
                <h4 className="font-semibold text-secondary mb-2">Phosphorus Deficiency</h4>
                <p className="text-secondary/80 text-sm">
                  Phosphorus levels are below optimal for Odisha soils. Consider applying DAP fertilizer at 50 kg/ha
                  before next planting.
                </p>
              </div>
              <div className="p-4 bg-primary/10 rounded-lg">
                <h4 className="font-semibold text-primary mb-2">Good Nitrogen Levels</h4>
                <p className="text-primary/80 text-sm">
                  Nitrogen levels are excellent for rice cultivation. Continue current fertilization practices.
                </p>
              </div>
              <div className="p-4 bg-accent/10 rounded-lg">
                <h4 className="font-semibold text-accent mb-2">Organic Matter Enhancement</h4>
                <p className="text-accent/80 text-sm">
                  Add compost or farmyard manure at 5-10 tons/ha to improve soil structure and water retention for
                  monsoon crops.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
