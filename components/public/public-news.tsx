"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Newspaper, Calendar } from "lucide-react"

interface NewsItem {
  id: string
  title: string
  content: string
  images: { url: string; caption: string; width: number; height: number }[]
  videos: { url: string; caption: string }[]
  createdAt: string
  updatedAt: string
  published: boolean
}

export function PublicNews() {
  const [newsItems, setNewsItems] = useState<NewsItem[]>([])

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("news_items") || "[]")
    const publishedNews = saved.filter((item: NewsItem) => item.published)
    setNewsItems(publishedNews)
  }, [])

  if (newsItems.length === 0) {
    return null
  }

  return (
    <section className="py-16 px-4 bg-muted/10">
      <div className="container mx-auto">
        <h3 className="text-3xl font-bold text-center text-foreground mb-12 flex items-center justify-center gap-3">
          <Newspaper className="h-8 w-8 text-orange-500" />
          Notícias e Informações
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsItems.map((item) => (
            <Card key={item.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg line-clamp-2">{item.title}</CardTitle>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  {new Date(item.createdAt).toLocaleDateString("pt-BR")}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground line-clamp-3">{item.content}</p>

                {item.images.length > 0 && (
                  <div className="space-y-2">
                    {item.images.slice(0, 2).map((image, index) => (
                      <div key={index} className="space-y-1">
                        <img
                          src={image.url || "/placeholder.svg"}
                          alt={image.caption}
                          className="w-full rounded-lg object-cover"
                          style={{
                            maxHeight: "200px",
                            width: "100%",
                          }}
                        />
                        {image.caption && <p className="text-xs text-muted-foreground italic">{image.caption}</p>}
                      </div>
                    ))}
                    {item.images.length > 2 && (
                      <p className="text-xs text-muted-foreground">
                        +{item.images.length - 2} imagem(ns) adicional(is)
                      </p>
                    )}
                  </div>
                )}

                {item.videos.length > 0 && (
                  <div className="space-y-2">
                    {item.videos.slice(0, 1).map((video, index) => (
                      <div key={index} className="space-y-1">
                        <video src={video.url} className="w-full rounded-lg" controls style={{ maxHeight: "200px" }} />
                        {video.caption && <p className="text-xs text-muted-foreground italic">{video.caption}</p>}
                      </div>
                    ))}
                    {item.videos.length > 1 && (
                      <p className="text-xs text-muted-foreground">+{item.videos.length - 1} vídeo(s) adicional(is)</p>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
