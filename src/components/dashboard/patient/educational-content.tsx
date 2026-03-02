'use client'

import { BookOpen, Headphones, Video } from "lucide-react"

interface ContentItem {
  id: string
  title: string
  description: string
  type: "article" | "audio" | "video"
  duration?: string
  icon: string
}

interface EducationalContentProps {
  content: ContentItem[]
  onContentClick: (item: ContentItem) => void
}

export function EducationalContent({ content, onContentClick }: EducationalContentProps) {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case "article": return <BookOpen className="h-5 w-5" />
      case "audio": return <Headphones className="h-5 w-5" />
      case "video": return <Video className="h-5 w-5" />
      default: return <BookOpen className="h-5 w-5" />
    }
  }

  return (
    <div className="bg-card p-6 rounded-lg border border-border">
      <h2 className="text-xl font-semibold mb-4">Recommended for You</h2>
      <div className="space-y-4">
        {content.map((item) => (
          <div key={item.id} className="flex items-start space-x-3 cursor-pointer hover:bg-muted/50 p-2 rounded-lg transition-colors" onClick={() => onContentClick(item)}>
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-primary">{item.icon}</span>
            </div>
            <div className="flex-1">
              <h3 className="font-medium mb-1">{item.title}</h3>
              <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
              <div className="flex items-center space-x-2">
                {getTypeIcon(item.type)}
                <span className="text-xs text-muted-foreground capitalize">{item.type}</span>
                {item.duration && (
                  <>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">{item.duration}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
