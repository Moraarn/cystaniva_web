'use client'

import * as React from "react"
import { cn } from "@/lib/utils"

interface ImageCardProps {
  src: string
  alt: string
  title: string
  description: string
  className?: string
  aspectRatio?: "square" | "video" | "portrait"
}

export function ImageCard({ src, alt, title, description, className, aspectRatio = "square" }: ImageCardProps) {
  const [imageError, setImageError] = React.useState(false)
  const aspectClasses = {
    square: "aspect-square",
    video: "aspect-video",
    portrait: "aspect-[3/4]"
  }

  const gradientColors = {
    "ai-risk-assessment": "from-purple-500/20 to-pink-500/20",
    "mobile-health-app": "from-blue-500/20 to-cyan-500/20",
    "multi-role-healthcare": "from-green-500/20 to-emerald-500/20",
    "health-tracking-dashboard": "from-orange-500/20 to-amber-500/20",
    "clinic-referral-system": "from-red-500/20 to-rose-500/20",
    "educational-health-content": "from-indigo-500/20 to-purple-500/20",
    "patients-healthcare": "from-pink-500/20 to-rose-500/20",
    "clinicians-doctors": "from-green-500/20 to-emerald-500/20",
    "healthcare-clinics": "from-blue-500/20 to-cyan-500/20",
    "healthcare-partners": "from-orange-500/20 to-amber-500/20",
    "healthcare-community": "from-purple-500/20 to-pink-500/20",
    "healthcare-trust": "from-green-500/20 to-blue-500/20",
    "hero-womens-health": "from-pink-500/20 to-purple-500/20"
  }

  const getGradient = (filename: string) => {
    const key = filename.replace(/\.(jpg|jpeg|png|svg)$/i, '') as keyof typeof gradientColors
    return gradientColors[key] || "from-gray-500/20 to-gray-600/20"
  }

  const handleImageError = () => {
    setImageError(true)
  }

  return (
    <div className={cn("group overflow-hidden rounded-lg", className)}>
      <div className={cn("relative overflow-hidden", aspectClasses[aspectRatio])}>
        {imageError ? (
          <div 
            className={cn(
              "w-full h-full bg-gradient-to-br",
              getGradient(src),
              "flex items-center justify-center text-white transition-transform duration-500 group-hover:scale-105"
            )}
          >
            <div className="text-center p-4">
              <div className="text-4xl font-bold mb-2">{title.charAt(0)}</div>
              <div className="text-sm opacity-80">{description.substring(0, 40)}...</div>
            </div>
          </div>
        ) : (
          <img
            src={src.replace('.jpg', '.png')}
            alt={alt}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={handleImageError}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-4 bg-card">
        <h3 className="font-semibold text-foreground mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  )
}
