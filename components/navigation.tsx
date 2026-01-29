"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useLanguage } from "@/lib/contexts/language-context"

interface NavigationProps {
  currentPage?: string
  onPageChange?: (page: string) => void
  onLogout?: () => void
}

export function Navigation({ currentPage = "dashboard", onPageChange, onLogout }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false)
  const { t } = useLanguage()

  const navigationItems = [
    { id: "dashboard", label: t("dashboard"), icon: "🏠", href: "/" },
    { id: "crop-prediction", label: t("cropPrediction"), icon: "🌱", href: "/crop-prediction" },
    { id: "crop-yield-prediction", label: "Yield Prediction", icon: "📊", href: "/crop-yield-prediction" },
    {
      id: "recommendations",
      label: t("aiRecommendations") || "AI Recommendations",
      icon: "🧠",
      href: "/recommendations",
    },
    { id: "soil-weather", label: t("soilWeather"), icon: "🌦️", href: "/soil-weather" },
    { id: "market-price", label: t("marketPrice"), icon: "📈", href: "/market-price" },
    { id: "reports", label: t("reports") || "Reports", icon: "📄", href: "/reports" },
    { id: "government", label: t("government"), icon: "🏛️", href: "/government" },
  ]

  const handleNavigation = (pageId: string) => {
    onPageChange?.(pageId)
    setIsOpen(false)
  }

  return (
    <header className="bg-card border-b border-border shadow-sm sticky top-0 z-50">
      <div className="w-full max-w-none px-2 sm:px-4 lg:px-6">
        <div className="flex justify-between items-center h-14 sm:h-16">
          <div className="flex items-center flex-shrink-0">
            <div className="flex items-center space-x-2">
              <img
                src="/agronauts-logo.png"
                alt="Agronauts Logo"
                className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = "none"
                }}
              />
              <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-primary whitespace-nowrap">Agronauts</h1>
            </div>
          </div>

          <nav className="hidden lg:flex items-center space-x-1 flex-1 justify-center max-w-4xl mx-4">
            {navigationItems.map((item) => (
              <Button
                key={item.id}
                variant={currentPage === item.id ? "default" : "ghost"}
                size="sm"
                onClick={() => handleNavigation(item.id)}
                className="flex items-center space-x-1 text-xs xl:text-sm px-2 xl:px-3 whitespace-nowrap"
              >
                <span className="text-base">{item.icon}</span>
                <span className="hidden xl:inline">{item.label}</span>
              </Button>
            ))}
          </nav>

          <div className="flex items-center space-x-2 flex-shrink-0">
            {/* Profile Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 sm:h-12 sm:w-12 rounded-full p-0">
                  <div className="relative">
                    <Avatar className="h-10 w-10 sm:h-12 sm:w-12 border-2 sm:border-3 border-primary/30 hover:border-primary/60 transition-all duration-300 profile-icon-effects shadow-lg">
                      <AvatarImage src="/default-farmer-avatar.jpg" alt="Profile" />
                      <AvatarFallback className="bg-gradient-to-br from-primary via-primary/80 to-primary/60 text-white font-bold text-sm sm:text-lg shadow-inner">
                        JD
                      </AvatarFallback>
                    </Avatar>
                    <div className="absolute -top-0.5 -right-0.5 sm:-top-1 sm:-right-1 h-4 w-4 sm:h-5 sm:w-5 bg-green-400 rounded-full border-2 sm:border-3 border-white shadow-lg status-indicator flex items-center justify-center">
                      <div className="h-1.5 w-1.5 sm:h-2 sm:w-2 bg-green-600 rounded-full"></div>
                    </div>
                    <div className="absolute inset-0 rounded-full border-2 border-primary/20 animate-ping opacity-30"></div>
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56 sm:w-64 shadow-xl border-primary/20" align="end" forceMount>
                <DropdownMenuLabel className="font-normal p-3 sm:p-4">
                  <div className="flex items-center space-x-2 sm:space-x-3">
                    <Avatar className="h-10 w-10 sm:h-12 sm:w-12 border-2 border-primary/30 shadow-md">
                      <AvatarImage src="/default-farmer-avatar.jpg" alt="Profile" />
                      <AvatarFallback className="bg-gradient-to-br from-primary to-primary/70 text-white font-semibold">
                        JD
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col space-y-1">
                      <p className="text-xs sm:text-sm font-semibold leading-none text-foreground">John Doe</p>
                      <p className="text-xs leading-none text-muted-foreground">farmer@example.com</p>
                      <p className="text-xs leading-none text-muted-foreground flex items-center gap-1">
                        <div className="h-2 w-2 bg-green-400 rounded-full"></div>
                        Odisha, India
                      </p>
                    </div>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => handleNavigation("profile")} className="text-sm">
                  <span className="mr-2">👤</span>
                  <span>{t("profile")}</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleNavigation("settings")} className="text-sm">
                  <span className="mr-2">⚙️</span>
                  <span>{t("settings")}</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={onLogout} className="text-sm">
                  <span className="mr-2">🚪</span>
                  <span>{t("logout")}</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden h-10 w-10 sm:h-12 sm:w-12">
                  <span className="text-xl sm:text-2xl">☰</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px] sm:w-[320px] md:w-[400px]">
                <div className="flex flex-col space-y-3 sm:space-y-4 mt-6 sm:mt-8">
                  <div className="flex items-center space-x-2 mb-4 sm:mb-6">
                    <img
                      src="/agronauts-logo.png"
                      alt="Agronauts Logo"
                      className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
                      onError={(e) => {
                        e.currentTarget.style.display = "none"
                      }}
                    />
                    <h2 className="text-xl sm:text-2xl font-bold text-primary">Agronauts</h2>
                  </div>
                  {navigationItems.map((item) => (
                    <Button
                      key={item.id}
                      variant={currentPage === item.id ? "default" : "ghost"}
                      onClick={() => handleNavigation(item.id)}
                      className="justify-start space-x-3 w-full h-12 text-sm sm:text-base"
                    >
                      <span className="text-lg sm:text-xl">{item.icon}</span>
                      <span>{item.label}</span>
                    </Button>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
