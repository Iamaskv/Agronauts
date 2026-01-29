"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { DashboardPage } from "@/components/pages/dashboard"
import { CropPredictionPage } from "@/components/pages/crop-prediction"
import { SoilWeatherPage } from "@/components/pages/soil-weather"
import { MarketPricePage } from "@/components/pages/market-price"
import { ReportsPage } from "@/components/pages/reports"
import { GovernmentPage } from "@/components/pages/government"
import { ProfilePage } from "@/components/pages/profile"
import { SettingsPage } from "@/components/pages/settings"
import { LoginPage } from "@/components/pages/login"
import { RecommendationSystem } from "@/components/recommendation-system"
import { CropYieldPredictionPage } from "@/components/pages/crop-yield-prediction"

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [currentPage, setCurrentPage] = useState("dashboard")

  const handleLogin = () => {
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setCurrentPage("dashboard")
  }

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />
  }

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <DashboardPage />
      case "crop-prediction":
        return <CropPredictionPage />
      case "crop-yield-prediction":
        return <CropYieldPredictionPage />
      case "soil-weather":
        return <SoilWeatherPage />
      case "market-price":
        return <MarketPricePage />
      case "reports":
        return <ReportsPage />
      case "government":
        return <GovernmentPage />
      case "profile":
        return <ProfilePage />
      case "settings":
        return <SettingsPage />
      case "recommendations":
        return <RecommendationSystem />
      default:
        return <DashboardPage />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} onLogout={handleLogout} />
      <main>{renderPage()}</main>
    </div>
  )
}
