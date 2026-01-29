"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SettingsIcon, Bell, Globe, Palette, Database, HardDrive, Download, Upload } from "lucide-react"

export function SettingsPage() {
  const [settings, setSettings] = useState({
    notifications: {
      push: true,
      email: true,
      sms: false,
      weatherAlerts: true,
      priceAlerts: true,
    },
    display: {
      theme: "light",
      language: "English",
      fontSize: 14,
      autoRefresh: true,
      animations: true,
    },
    data: {
      autoSync: true,
      offlineMode: false,
      dataUsage: "normal",
      cacheSize: 256,
    },
  })

  const handleSettingChange = (category: string, setting: string, value: any) => {
    setSettings((prev) => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [setting]: value,
      },
    }))
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Settings</h1>
        <p className="text-muted-foreground">Configure your application preferences and system settings</p>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 max-w-lg">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="display">Display</TabsTrigger>
          <TabsTrigger value="data">Data & Sync</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <SettingsIcon className="h-5 w-5" />
                General Settings
              </CardTitle>
              <CardDescription>Basic application configuration</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Auto-refresh Data</div>
                  <div className="text-sm text-muted-foreground">Automatically update data in the background</div>
                </div>
                <Switch
                  checked={settings.display.autoRefresh}
                  onCheckedChange={(checked) => handleSettingChange("display", "autoRefresh", checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Enable Animations</div>
                  <div className="text-sm text-muted-foreground">Show smooth transitions and animations</div>
                </div>
                <Switch
                  checked={settings.display.animations}
                  onCheckedChange={(checked) => handleSettingChange("display", "animations", checked)}
                />
              </div>
              <div className="space-y-2">
                <div className="font-medium">Default Language</div>
                <Select
                  value={settings.display.language}
                  onValueChange={(value) => handleSettingChange("display", "language", value)}
                >
                  <SelectTrigger className="max-w-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="English">English</SelectItem>
                    <SelectItem value="Hindi">हिंदी (Hindi)</SelectItem>
                    <SelectItem value="Marathi">मराठी (Marathi)</SelectItem>
                    <SelectItem value="Tamil">தமிழ் (Tamil)</SelectItem>
                    <SelectItem value="Telugu">తెలుగు (Telugu)</SelectItem>
                    <SelectItem value="Gujarati">ગુજરાતી (Gujarati)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Application Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-sm text-muted-foreground">Version</div>
                  <div className="font-medium">2.1.0</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Last Updated</div>
                  <div className="font-medium">April 15, 2024</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Build</div>
                  <div className="font-medium">2024.04.15.1</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Platform</div>
                  <div className="font-medium">Web App</div>
                </div>
              </div>
              <div className="flex gap-2 pt-4">
                <Button variant="outline" size="sm" className="bg-transparent">
                  Check for Updates
                </Button>
                <Button variant="outline" size="sm" className="bg-transparent">
                  Release Notes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notification Settings
              </CardTitle>
              <CardDescription>Control how and when you receive notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Push Notifications</div>
                  <div className="text-sm text-muted-foreground">Receive notifications in your browser</div>
                </div>
                <Switch
                  checked={settings.notifications.push}
                  onCheckedChange={(checked) => handleSettingChange("notifications", "push", checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Email Notifications</div>
                  <div className="text-sm text-muted-foreground">Receive updates via email</div>
                </div>
                <Switch
                  checked={settings.notifications.email}
                  onCheckedChange={(checked) => handleSettingChange("notifications", "email", checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">SMS Notifications</div>
                  <div className="text-sm text-muted-foreground">Receive critical alerts via SMS</div>
                </div>
                <Switch
                  checked={settings.notifications.sms}
                  onCheckedChange={(checked) => handleSettingChange("notifications", "sms", checked)}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Alert Types</CardTitle>
              <CardDescription>Choose which types of alerts you want to receive</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Weather Alerts</div>
                  <div className="text-sm text-muted-foreground">Severe weather warnings and forecasts</div>
                </div>
                <Switch
                  checked={settings.notifications.weatherAlerts}
                  onCheckedChange={(checked) => handleSettingChange("notifications", "weatherAlerts", checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Price Alerts</div>
                  <div className="text-sm text-muted-foreground">Market price changes and opportunities</div>
                </div>
                <Switch
                  checked={settings.notifications.priceAlerts}
                  onCheckedChange={(checked) => handleSettingChange("notifications", "priceAlerts", checked)}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="display" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5" />
                Display Settings
              </CardTitle>
              <CardDescription>Customize the appearance of the application</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="font-medium">Theme</div>
                <Select
                  value={settings.display.theme}
                  onValueChange={(value) => handleSettingChange("display", "theme", value)}
                >
                  <SelectTrigger className="max-w-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="auto">Auto (System)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-4">
                <div className="font-medium">Font Size</div>
                <div className="px-3">
                  <Slider
                    value={[settings.display.fontSize]}
                    onValueChange={(value) => handleSettingChange("display", "fontSize", value[0])}
                    max={20}
                    min={12}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground mt-1">
                    <span>Small (12px)</span>
                    <span>Current: {settings.display.fontSize}px</span>
                    <span>Large (20px)</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Regional Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="font-medium">Time Zone</div>
                  <Select defaultValue="asia-kolkata">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="asia-kolkata">Asia/Kolkata (IST)</SelectItem>
                      <SelectItem value="utc">UTC</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <div className="font-medium">Currency</div>
                  <Select defaultValue="inr">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="inr">Indian Rupee (₹)</SelectItem>
                      <SelectItem value="usd">US Dollar ($)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="data" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Data & Synchronization
              </CardTitle>
              <CardDescription>Manage how your data is stored and synchronized</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Auto Sync</div>
                  <div className="text-sm text-muted-foreground">Automatically sync data across devices</div>
                </div>
                <Switch
                  checked={settings.data.autoSync}
                  onCheckedChange={(checked) => handleSettingChange("data", "autoSync", checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Offline Mode</div>
                  <div className="text-sm text-muted-foreground">Allow app to work without internet connection</div>
                </div>
                <Switch
                  checked={settings.data.offlineMode}
                  onCheckedChange={(checked) => handleSettingChange("data", "offlineMode", checked)}
                />
              </div>
              <div className="space-y-2">
                <div className="font-medium">Data Usage</div>
                <Select
                  value={settings.data.dataUsage}
                  onValueChange={(value) => handleSettingChange("data", "dataUsage", value)}
                >
                  <SelectTrigger className="max-w-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low (Reduced quality)</SelectItem>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="high">High (Best quality)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Storage & Cache</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <HardDrive className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <div className="font-medium">Cache Size</div>
                      <div className="text-sm text-muted-foreground">{settings.data.cacheSize} MB used</div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="bg-transparent">
                    Clear Cache
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Download className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <div className="font-medium">Offline Data</div>
                      <div className="text-sm text-muted-foreground">128 MB downloaded</div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="bg-transparent">
                    Manage
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Data Export & Import</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-4">
                <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                  <Download className="h-4 w-4" />
                  Export Data
                </Button>
                <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                  <Upload className="h-4 w-4" />
                  Import Data
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                Export your data for backup or import data from another device. Supported formats: JSON, CSV.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
