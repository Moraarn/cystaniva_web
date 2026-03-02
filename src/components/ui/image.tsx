'use client'

import * as React from "react"
import { cn } from "@/lib/utils"

interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallback?: string
  alt: string
}

const ImageComponent = React.forwardRef<HTMLImageElement, ImageProps>(
  ({ className, fallback, alt, ...props }, ref) => {
  const [error, setError] = React.useState(false)
  const [loading, setLoading] = React.useState(true)

  const handleError = () => {
    setError(true)
    setLoading(false)
  }

  const handleLoad = () => {
    setLoading(false)
  }

  if (error && fallback) {
    return (
      <div 
        className={cn(
          "flex items-center justify-center bg-muted rounded-lg",
          className
        )}
        ref={ref as any}
      >
        <span className="text-muted-foreground text-sm">{fallback}</span>
      </div>
    )
  }

  return (
    <div className="relative">
      {loading && (
        <div className="absolute inset-0 bg-muted rounded-lg animate-pulse" />
      )}
      <img
        className={cn(
          "transition-opacity duration-300",
          loading ? "opacity-0" : "opacity-100",
          className
        )}
        onLoad={handleLoad}
        onError={handleError}
        alt={alt}
        ref={ref}
        {...props}
      />
    </div>
  )
})
ImageComponent.displayName = "Image"

export { ImageComponent as Image }
