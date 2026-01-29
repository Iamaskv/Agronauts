"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Phone, Mail, CreditCard, User, Sprout, Globe, Eye, EyeOff, AlertCircle, Shield } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

const indianLanguages = [
  "Hindi",
  "English",
  "Bengali",
  "Telugu",
  "Marathi",
  "Tamil",
  "Gujarati",
  "Urdu",
  "Kannada",
  "Odia",
  "Malayalam",
  "Punjabi",
  "Assamese",
  "Maithili",
  "Sanskrit",
  "Nepali",
  "Konkani",
  "Manipuri",
  "Sindhi",
  "Dogri",
  "Kashmiri",
  "Santhali",
]

interface LoginPageProps {
  onLogin: (userType?: string) => void
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [loginMethod, setLoginMethod] = useState("phone")
  const [userType, setUserType] = useState<"farmer" | "government">("farmer")
  const [formData, setFormData] = useState({
    phone: "",
    email: "",
    password: "",
    aadhar: "",
    otp: "",
    aadharOtp: "",
    officialId: "",
    department: "",
    designation: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [otpSent, setOtpSent] = useState(false)
  const [isSignUp, setIsSignUp] = useState(false)

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setError("")
  }

  const validateForm = () => {
    if (userType === "government") {
      if (!formData.officialId) {
        setError("Please enter your Official ID")
        return false
      }
      if (!formData.email || !formData.email.includes("@")) {
        setError("Please enter a valid government email address")
        return false
      }
      if (!formData.password || formData.password.length < 8) {
        setError("Password must be at least 8 characters for government accounts")
        return false
      }
      if (!formData.department) {
        setError("Please select your department")
        return false
      }
      return true
    }

    if (loginMethod === "phone") {
      if (!formData.phone || formData.phone.length < 10) {
        setError("Please enter a valid phone number")
        return false
      }
      if (otpSent && !formData.otp) {
        setError("Please enter the OTP")
        return false
      }
    } else if (loginMethod === "email") {
      if (!formData.email || !formData.email.includes("@")) {
        setError("Please enter a valid email address")
        return false
      }
      if (!formData.password || formData.password.length < 6) {
        setError("Password must be at least 6 characters")
        return false
      }
    } else if (loginMethod === "aadhar") {
      if (!formData.aadhar || formData.aadhar.replace(/\s/g, "").length !== 12) {
        setError("Please enter a valid 12-digit Aadhaar number")
        return false
      }
      if (otpSent && !formData.aadharOtp) {
        setError("Please enter the OTP")
        return false
      }
    }
    return true
  }

  const handleSendOtp = async () => {
    if (loginMethod === "phone" && !formData.phone) {
      setError("Please enter your phone number")
      return
    }
    if (loginMethod === "aadhar" && !formData.aadhar) {
      setError("Please enter your Aadhaar number")
      return
    }

    setIsLoading(true)
    setTimeout(() => {
      setOtpSent(true)
      setIsLoading(false)
      setError("")
    }, 1500)
  }

  const handleSubmit = async () => {
    if (!validateForm()) return

    setIsLoading(true)
    setError("")

    setTimeout(() => {
      setIsLoading(false)
      onLogin(userType)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-2 sm:p-4">
      <div className="w-full max-w-md mx-auto">
        <div className="text-center mb-6 sm:mb-8">
          <div className="flex items-center justify-center mb-4">
            <Sprout className="h-8 w-8 sm:h-12 sm:w-12 text-primary mr-2" />
            <h1 className="text-2xl sm:text-4xl font-bold text-primary">Agronauts</h1>
          </div>
          <p className="text-muted-foreground text-base sm:text-lg">AI-Powered Agricultural Platform</p>
          <p className="text-xs sm:text-sm text-muted-foreground mt-2">Empowering farmers with data-driven insights</p>
        </div>

        <Card className="shadow-lg border-0 mx-2 sm:mx-0">
          <CardHeader className="text-center pb-4 sm:pb-6">
            <div className="flex justify-center mb-4">
              <div className="bg-muted rounded-lg p-1 flex">
                <Button
                  variant={userType === "farmer" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setUserType("farmer")}
                  className="text-xs sm:text-sm"
                >
                  <User className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                  Farmer
                </Button>
                <Button
                  variant={userType === "government" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setUserType("government")}
                  className="text-xs sm:text-sm"
                >
                  <Shield className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                  Government
                </Button>
              </div>
            </div>

            <CardTitle className="text-xl sm:text-2xl text-primary">
              {isSignUp ? "Create Account" : "Welcome Back"}
            </CardTitle>
            <CardDescription className="text-sm">
              {userType === "government"
                ? isSignUp
                  ? "Register as Government Official"
                  : "Sign in to review farmer reports"
                : isSignUp
                  ? "Join thousands of farmers using AI insights"
                  : "Sign in to access your farming dashboard"}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4 sm:space-y-6 px-4 sm:px-6">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription className="text-sm">{error}</AlertDescription>
              </Alert>
            )}

            {userType === "government" ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="officialId" className="text-sm">
                    Official ID
                  </Label>
                  <Input
                    id="officialId"
                    placeholder="GOV123456"
                    value={formData.officialId}
                    onChange={(e) => handleInputChange("officialId", e.target.value)}
                    className="text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="gov-email" className="text-sm">
                    Government Email
                  </Label>
                  <Input
                    id="gov-email"
                    placeholder="official@agriculture.gov.in"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="text-sm"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="department" className="text-sm">
                    Department
                  </Label>
                  <Select value={formData.department} onValueChange={(value) => handleInputChange("department", value)}>
                    <SelectTrigger className="text-sm">
                      <SelectValue placeholder="Select Department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="agriculture">Department of Agriculture</SelectItem>
                      <SelectItem value="horticulture">Department of Horticulture</SelectItem>
                      <SelectItem value="animal-husbandry">Animal Husbandry</SelectItem>
                      <SelectItem value="rural-development">Rural Development</SelectItem>
                      <SelectItem value="irrigation">Irrigation Department</SelectItem>
                      <SelectItem value="soil-conservation">Soil Conservation</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="gov-password" className="text-sm">
                    Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="gov-password"
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={(e) => handleInputChange("password", e.target.value)}
                      className="text-sm pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-3 w-3 sm:h-4 sm:w-4" />
                      ) : (
                        <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <Tabs value={loginMethod} onValueChange={setLoginMethod} className="w-full">
                <TabsList className="grid w-full grid-cols-3 h-8 sm:h-10">
                  <TabsTrigger value="phone" className="flex items-center gap-1 text-xs sm:text-sm px-1 sm:px-3">
                    <Phone className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span className="hidden sm:inline">Phone</span>
                    <span className="sm:hidden">📱</span>
                  </TabsTrigger>
                  <TabsTrigger value="email" className="flex items-center gap-1 text-xs sm:text-sm px-1 sm:px-3">
                    <Mail className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span className="hidden sm:inline">Email</span>
                    <span className="sm:hidden">✉️</span>
                  </TabsTrigger>
                  <TabsTrigger value="aadhar" className="flex items-center gap-1 text-xs sm:text-sm px-1 sm:px-3">
                    <CreditCard className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span className="hidden sm:inline">Aadhaar</span>
                    <span className="sm:hidden">🆔</span>
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="phone" className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      placeholder="+91 98765 43210"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                    />
                  </div>
                  {!otpSent ? (
                    <Button
                      onClick={handleSendOtp}
                      disabled={isLoading}
                      className="w-full bg-transparent"
                      variant="outline"
                    >
                      {isLoading ? "Sending..." : "Send OTP"}
                    </Button>
                  ) : (
                    <div className="space-y-2">
                      <Label htmlFor="otp">OTP</Label>
                      <Input
                        id="otp"
                        placeholder="Enter 6-digit OTP"
                        value={formData.otp}
                        onChange={(e) => handleInputChange("otp", e.target.value)}
                      />
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="email" className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      placeholder="farmer@example.com"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        value={formData.password}
                        onChange={(e) => handleInputChange("password", e.target.value)}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="aadhar" className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="aadhar">Aadhaar Number</Label>
                    <Input
                      id="aadhar"
                      placeholder="1234 5678 9012"
                      value={formData.aadhar}
                      onChange={(e) => handleInputChange("aadhar", e.target.value)}
                    />
                  </div>
                  {!otpSent ? (
                    <Button
                      onClick={handleSendOtp}
                      disabled={isLoading}
                      className="w-full bg-transparent"
                      variant="outline"
                    >
                      {isLoading ? "Sending..." : "Send OTP"}
                    </Button>
                  ) : (
                    <div className="space-y-2">
                      <Label htmlFor="aadhar-otp">OTP</Label>
                      <Input
                        id="aadhar-otp"
                        placeholder="Enter 6-digit OTP"
                        value={formData.aadharOtp}
                        onChange={(e) => handleInputChange("aadharOtp", e.target.value)}
                      />
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            )}

            <div className="space-y-3 sm:space-y-4">
              <Button
                onClick={handleSubmit}
                disabled={isLoading}
                className="w-full bg-primary hover:bg-primary/90 text-sm sm:text-base h-9 sm:h-10"
              >
                {isLoading ? "Please wait..." : isSignUp ? "Create Account" : "Sign In"}
              </Button>

              {userType === "farmer" && (
                <>
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-card px-2 text-muted-foreground">Or</span>
                    </div>
                  </div>

                  <Button
                    onClick={() => onLogin("guest")}
                    variant="outline"
                    className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent text-sm sm:text-base h-9 sm:h-10"
                  >
                    <User className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                    Continue as Guest
                  </Button>
                </>
              )}
            </div>

            <div className="text-center">
              <p className="text-xs sm:text-sm text-muted-foreground">
                {isSignUp
                  ? "Already have an account?"
                  : `New to Agronauts ${userType === "government" ? "Portal" : ""}?`}{" "}
                <Button
                  variant="link"
                  className="p-0 h-auto text-primary text-xs sm:text-sm"
                  onClick={() => setIsSignUp(!isSignUp)}
                >
                  {isSignUp ? "Sign In" : "Create Account"}
                </Button>
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="mt-4 sm:mt-6 text-center px-2 sm:px-0">
          <Select defaultValue="english">
            <SelectTrigger className="w-full sm:w-48 mx-auto text-sm">
              <Globe className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {indianLanguages.map((lang) => (
                <SelectItem key={lang} value={lang.toLowerCase()} className="text-sm">
                  {lang}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  )
}
