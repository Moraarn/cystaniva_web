'use client'

import { BookOpen, Headphones, Video, Star, Trophy, TrendingUp, Bell, FileText } from "lucide-react"
import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Button } from "@/components/ui/button"
import { Search, Filter, Clock } from "lucide-react"

export default function PatientEducation() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedType, setSelectedType] = useState("all")
  
  const mockUser = {
    name: "Sarah Johnson",
    role: "patient"
  }

  const categories = ["all", "Menstrual Health", "Pregnancy", "Nutrition", "Mental Health", "Sexual Health"]
  const types = ["all", "article", "video", "audio", "guide"]

  const content = [
    {
      id: 1,
      title: "Understanding Your Menstrual Cycle",
      description: "Complete guide to menstrual health and cycle tracking",
      category: "Menstrual Health",
      type: "article",
      duration: "8 min read",
      rating: 4.8,
      views: 15234,
      icon: <BookOpen className="h-5 w-5" />,
      featured: true
    },
    {
      id: 2,
      title: "Nutrition for Reproductive Health",
      description: "Foods and nutrients that support women's health",
      category: "Nutrition",
      type: "video",
      duration: "12 min",
      rating: 4.9,
      views: 8921,
      icon: <Video className="h-5 w-5" />,
      featured: true
    },
    {
      id: 3,
      title: "Managing Period Pain Naturally",
      description: "Audio guide with natural remedies and techniques",
      category: "Menstrual Health",
      type: "audio",
      duration: "5 min",
      rating: 4.7,
      views: 6782,
      icon: <Headphones className="h-5 w-5" />
    },
    {
      id: 4,
      title: "Pregnancy Week by Week",
      description: "Track your pregnancy journey with weekly updates",
      category: "Pregnancy",
      type: "guide",
      duration: "40 weeks",
      rating: 4.9,
      views: 12456,
      icon: <BookOpen className="h-5 w-5" />
    },
    {
      id: 5,
      title: "Mental Health and Hormones",
      description: "Understanding the connection between mood and cycle",
      category: "Mental Health",
      type: "article",
      duration: "10 min read",
      rating: 4.6,
      views: 5432,
      icon: <BookOpen className="h-5 w-5" />
    },
    {
      id: 6,
      title: "Safe Sex Practices",
      description: "Essential information for sexual health and safety",
      category: "Sexual Health",
      type: "video",
      duration: "8 min",
      rating: 4.8,
      views: 9876,
      icon: <Video className="h-5 w-5" />
    },
    {
      id: 7,
      title: "PCOS Management Guide",
      description: "Comprehensive guide to managing PCOS symptoms",
      category: "Menstrual Health",
      type: "guide",
      duration: "15 min read",
      rating: 4.9,
      views: 11234,
      icon: <BookOpen className="h-5 w-5" />
    },
    {
      id: 8,
      title: "Stress Reduction Techniques",
      description: "Audio meditation for hormonal balance",
      category: "Mental Health",
      type: "audio",
      duration: "15 min",
      rating: 4.7,
      views: 3456,
      icon: <Headphones className="h-5 w-5" />
    }
  ]

  const filteredContent = content.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory
    const matchesType = selectedType === "all" || item.type === selectedType
    return matchesSearch && matchesCategory && matchesType
  })

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "article": return <BookOpen className="h-4 w-4" />
      case "video": return <Video className="h-4 w-4" />
      case "audio": return <Headphones className="h-4 w-4" />
      case "guide": return <FileText className="h-4 w-4" />
      default: return <BookOpen className="h-4 w-4" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "article": return "bg-blue-100 text-blue-800"
      case "video": return "bg-red-100 text-red-800"
      case "audio": return "bg-green-100 text-green-800"
      case "guide": return "bg-purple-100 text-purple-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <DashboardLayout userRole="patient" user={mockUser}>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Educational Content</h1>
          <p className="text-muted-foreground">Learn about women's health through articles, videos, and guides</p>
        </div>

        {/* Search and Filters */}
        <div className="bg-card p-6 rounded-lg border border-border mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search content..."
                  className="w-full pl-10 pr-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <select
                className="w-full pl-10 pr-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent appearance-none"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === "all" ? "All Categories" : category}
                  </option>
                ))}
              </select>
            </div>
            <div className="relative">
              <select
                className="w-full pl-4 pr-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent appearance-none"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
              >
                {types.map(type => (
                  <option key={type} value={type}>
                    {type === "all" ? "All Types" : type.charAt(0).toUpperCase() + type.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Featured Content */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Featured Content</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {content.filter(item => item.featured).map((item) => (
              <div key={item.id} className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg border border-primary/20 p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0 text-primary">
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(item.type)}`}>
                        {item.type}
                      </span>
                      <div className="flex items-center space-x-1 text-sm">
                        <Star className="h-3 w-3 text-warning fill-warning" />
                        <span>{item.rating}</span>
                      </div>
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                    <p className="text-muted-foreground mb-3">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>{item.duration}</span>
                      </div>
                      <Button size="sm">
                        Start Learning
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* All Content */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">All Content</h2>
            <p className="text-muted-foreground">{filteredContent.length} items found</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredContent.map((item) => (
              <div key={item.id} className="bg-card rounded-lg border border-border p-6 hover:shadow-lg transition-shadow cursor-pointer">
                <div className="flex items-start space-x-3 mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 text-primary">
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(item.type)}`}>
                        {item.type}
                      </span>
                      <span className="text-xs text-muted-foreground">{item.category}</span>
                    </div>
                    <h3 className="font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{item.description}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-3 text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Star className="h-3 w-3 text-warning fill-warning" />
                      <span>{item.rating}</span>
                    </div>
                    <span>{item.views.toLocaleString()} views</span>
                  </div>
                  <div className="flex items-center space-x-1 text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    <span>{item.duration}</span>
                  </div>
                </div>
                <Button className="w-full mt-4" variant="outline">
                  {item.type === 'audio' ? 'Listen Now' : item.type === 'video' ? 'Watch Now' : 'Read More'}
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Progress */}
        <div className="mt-8 bg-card p-6 rounded-lg border border-border">
          <h2 className="text-xl font-semibold mb-4">Your Learning Progress</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <BookOpen className="h-8 w-8 text-success" />
              </div>
              <div className="text-2xl font-bold text-foreground">12</div>
              <div className="text-sm text-muted-foreground">Articles Read</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Video className="h-8 w-8 text-primary" />
              </div>
              <div className="text-2xl font-bold text-foreground">8</div>
              <div className="text-sm text-muted-foreground">Videos Watched</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-3">
                <Headphones className="h-8 w-8 text-warning" />
              </div>
              <div className="text-2xl font-bold text-foreground">5</div>
              <div className="text-sm text-muted-foreground">Audio Sessions</div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
