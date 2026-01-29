"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useLanguage } from "@/lib/contexts/language-context"

export function DashboardPage() {
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-white border-b border-gray-200 px-3 sm:px-6 py-2 sm:py-3 flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-3">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-800 sm:hidden">Welcome to Agronauts</h2>
        {/* Removed duplicate login buttons since user is already logged in */}
      </div>

      <div className="bg-gradient-to-br from-green-50 to-emerald-100 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8">
              <div className="flex-1 text-center lg:text-left">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 leading-tight">
                  {t("welcomeBack")} to Agronauts
                  <br />
                  <span className="text-green-600">Smart Farming {t("dashboard")}</span>
                </h1>
                <p className="text-base sm:text-lg text-gray-700 mb-6 sm:mb-8 leading-relaxed">
                  Your AI-powered agricultural companion for Odisha farming
                  <br />
                  Get real-time insights, predictions, and recommendations
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 text-lg font-semibold rounded-lg">
                    🌱 {t("predictYield")}
                  </Button>
                  <Button
                    variant="outline"
                    className="border-green-500 text-green-600 hover:bg-green-50 px-6 py-3 text-lg font-semibold rounded-lg bg-transparent"
                  >
                    📊 View Analytics
                  </Button>
                </div>
              </div>

              <div className="w-full max-w-sm lg:w-80 h-48 sm:h-56 lg:h-64 rounded-lg overflow-hidden shadow-lg">
                <img
                  src="/farmer-holding-wheat-in-hands.jpg"
                  alt="Farmer holding wheat"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-white shadow-md hover:shadow-lg transition-shadow">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">{t("totalFarmers")}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">3.5M+</div>
                <p className="text-xs text-gray-500 mt-1">{t("registeredFarmers")} in Odisha</p>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-md hover:shadow-lg transition-shadow">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Crop Predictions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">12,450</div>
                <p className="text-xs text-gray-500 mt-1">This month</p>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-md hover:shadow-lg transition-shadow">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">Success Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-600">94.2%</div>
                <p className="text-xs text-gray-500 mt-1">Prediction accuracy</p>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-md hover:shadow-lg transition-shadow">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">{t("activeCrops")}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">30/30</div>
                <p className="text-xs text-gray-500 mt-1">All Odisha districts</p>
              </CardContent>
            </Card>
          </div>

          {/* Current Season Info */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <Card className="bg-white shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">🌾 {t("currentSeason")} Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">{t("kharifSeason")} Progress</span>
                  <Badge variant="secondary">Active</Badge>
                </div>
                <Progress value={75} className="h-2" />
                <div className="text-sm text-gray-600">
                  <p>• Rice planting: 85% complete</p>
                  <p>• Monsoon coverage: Good</p>
                  <p>• Soil moisture: Optimal</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">🌦️ {t("weatherAlerts")}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Next 7 Days</span>
                  <Badge variant="outline" className="text-green-600 border-green-600">
                    Favorable
                  </Badge>
                </div>
                <div className="text-sm text-gray-600">
                  <p>• {t("temperature")}: 28-32°C</p>
                  <p>• {t("rainfall")}: 15-25mm expected</p>
                  <p>• {t("humidity")}: 70-85%</p>
                  <p>• {t("windSpeed")}: Light to moderate</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">{t("quickActions")}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white cursor-pointer hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl mb-2">🌱</div>
                  <h3 className="font-semibold mb-1">{t("cropPrediction")}</h3>
                  <p className="text-sm opacity-90">Get AI-powered yield forecasts</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white cursor-pointer hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl mb-2">🌦️</div>
                  <h3 className="font-semibold mb-1">{t("soilWeather")}</h3>
                  <p className="text-sm opacity-90">Monitor environmental conditions</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white cursor-pointer hover:shadow-lg transition-shadow">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl mb-2">📈</div>
                  <h3 className="font-semibold mb-1">{t("marketPrice")}</h3>
                  <p className="text-sm opacity-90">Check current crop rates</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Features Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="mb-6 text-center">
              <div className="inline-block bg-green-600 text-white px-6 py-3 rounded-full text-xl font-bold">
                ✨ Platform Features
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              <FeatureCard title="Soil Health Monitoring" image="/soil-analysis-in-hands.jpg" icon="🌱" />
              <FeatureCard title="Weather Based Prediction" image="/weather-station-in-farm-field.jpg" icon="🌦️" />
              <FeatureCard title="Crop Yield Prediction" image="/farmer-holding-wheat-in-hands.jpg" icon="📊" />
              <FeatureCard title="Fertilizers Selection" image="/organic-fertilizer-in-green-field.jpg" icon="🧪" />
              <FeatureCard title="Historical Yield Data" image="/agricultural-data-charts-and-graphs.jpg" icon="📈" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function NavItem({ icon, label }: { icon: string; label: string }) {
  return (
    <div className="flex items-center space-x-2 text-gray-800 hover:text-green-600 cursor-pointer p-2 rounded-lg hover:bg-white/50 transition-colors">
      <span className="text-lg">{icon}</span>
      <span className="font-medium text-sm sm:text-base">{label}</span>
    </div>
  )
}

function FeatureCard({ title, image, icon }: { title: string; image: string; icon: string }) {
  return (
    <Card className="hover:shadow-lg transition-shadow cursor-pointer overflow-hidden">
      <div className="aspect-square relative">
        <img src={image || "/placeholder.svg"} alt={title} className="w-full h-full object-cover" />
        <div className="absolute top-2 right-2 bg-white/90 rounded-full p-2 shadow-md">
          <span className="text-lg">{icon}</span>
        </div>
      </div>
      <CardContent className="p-3 sm:p-4 bg-yellow-100">
        <h3 className="text-xs sm:text-sm font-semibold text-center text-gray-800 leading-tight">{title}</h3>
      </CardContent>
    </Card>
  )
}
