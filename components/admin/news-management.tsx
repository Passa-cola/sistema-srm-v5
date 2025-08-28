"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Newspaper, ImageIcon, Video, Trash2, Edit, Save, X } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"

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

export function NewsManagement() {
  const [newsItems, setNewsItems] = useState<NewsItem[]>([])
  const [editingId, setEditingId] = useState<string | null>(null)
  const [newItem, setNewItem] = useState({
    title: "",
    content: "",
    images: [] as { url: string; caption: string; width: number; height: number }[],
    videos: [] as { url: string; caption: string }[],
  })

  const fileInputRef = useRef<HTMLInputElement>(null)
  const videoInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    loadNews()
  }, [])

  const loadNews = () => {
    const saved = JSON.parse(localStorage.getItem("newsItems") || "[]")
    setNewsItems(saved)
  }

  const saveNews = (items: NewsItem[]) => {
    localStorage.setItem("newsItems", JSON.stringify(items))
    setNewsItems(items)
  }

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>, isEditing = false) => {
    const files = event.target.files
    if (!files) return

    Array.from(files).forEach((file) => {
      if (file.type.startsWith("image/")) {
        const reader = new FileReader()
        reader.onload = (e) => {
          const img = new window.Image()
          img.onload = () => {
            const imageData = {
              url: e.target?.result as string,
              caption: "",
              width: img.width,
              height: img.height,
            }

            if (isEditing && editingId) {
              setNewsItems((prev) =>
                prev.map((item) => (item.id === editingId ? { ...item, images: [...item.images, imageData] } : item)),
              )
            } else {
              setNewItem((prev) => ({ ...prev, images: [...prev.images, imageData] }))
            }
          }
          img.src = e.target?.result as string
        }
        reader.readAsDataURL(file)
      }
    })
  }

  const handleVideoUpload = (event: React.ChangeEvent<HTMLInputElement>, isEditing = false) => {
    const files = event.target.files
    if (!files) return

    Array.from(files).forEach((file) => {
      if (file.type.startsWith("video/")) {
        const reader = new FileReader()
        reader.onload = (e) => {
          const videoData = {
            url: e.target?.result as string,
            caption: "",
          }

          if (isEditing && editingId) {
            setNewsItems((prev) =>
              prev.map((item) => (item.id === editingId ? { ...item, videos: [...item.videos, videoData] } : item)),
            )
          } else {
            setNewItem((prev) => ({ ...prev, videos: [...prev.videos, videoData] }))
          }
        }
        reader.readAsDataURL(file)
      }
    })
  }

  const updateImageSize = (index: number, width: number, height: number, isEditing = false) => {
    if (isEditing && editingId) {
      setNewsItems((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                images: item.images.map((img, i) => (i === index ? { ...img, width, height } : img)),
              }
            : item,
        ),
      )
    } else {
      setNewItem((prev) => ({
        ...prev,
        images: prev.images.map((img, i) => (i === index ? { ...img, width, height } : img)),
      }))
    }
  }

  const updateImageCaption = (index: number, caption: string, isEditing = false) => {
    if (isEditing && editingId) {
      setNewsItems((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                images: item.images.map((img, i) => (i === index ? { ...img, caption } : img)),
              }
            : item,
        ),
      )
    } else {
      setNewItem((prev) => ({
        ...prev,
        images: prev.images.map((img, i) => (i === index ? { ...img, caption } : img)),
      }))
    }
  }

  const removeImage = (index: number, isEditing = false) => {
    if (isEditing && editingId) {
      setNewsItems((prev) =>
        prev.map((item) =>
          item.id === editingId ? { ...item, images: item.images.filter((_, i) => i !== index) } : item,
        ),
      )
    } else {
      setNewItem((prev) => ({ ...prev, images: prev.images.filter((_, i) => i !== index) }))
    }
  }

  const removeVideo = (index: number, isEditing = false) => {
    if (isEditing && editingId) {
      setNewsItems((prev) =>
        prev.map((item) =>
          item.id === editingId ? { ...item, videos: item.videos.filter((_, i) => i !== index) } : item,
        ),
      )
    } else {
      setNewItem((prev) => ({ ...prev, videos: prev.videos.filter((_, i) => i !== index) }))
    }
  }

  const createNewsItem = () => {
    if (!newItem.title || !newItem.content) return

    const newsItem: NewsItem = {
      id: Date.now().toString(),
      ...newItem,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      published: true,
    }

    const updatedItems = [newsItem, ...newsItems]
    saveNews(updatedItems)

    setNewItem({
      title: "",
      content: "",
      images: [],
      videos: [],
    })
  }

  const startEditing = (id: string) => {
    setEditingId(id)
  }

  const saveEditing = () => {
    if (!editingId) return

    const updatedItems = newsItems.map((item) =>
      item.id === editingId ? { ...item, updatedAt: new Date().toISOString() } : item,
    )
    saveNews(updatedItems)
    setEditingId(null)
  }

  const cancelEditing = () => {
    setEditingId(null)
    loadNews() // Reload to cancel changes
  }

  const deleteNewsItem = (id: string) => {
    if (confirm("Tem certeza que deseja excluir esta notícia?")) {
      const updatedItems = newsItems.filter((item) => item.id !== id)
      saveNews(updatedItems)
    }
  }

  const togglePublished = (id: string) => {
    const updatedItems = newsItems.map((item) =>
      item.id === id ? { ...item, published: !item.published, updatedAt: new Date().toISOString() } : item,
    )
    saveNews(updatedItems)
  }

  const getEditingItem = () => {
    return newsItems.find((item) => item.id === editingId)
  }

  const updateEditingField = (field: string, value: string) => {
    setNewsItems((prev) => prev.map((item) => (item.id === editingId ? { ...item, [field]: value } : item)))
  }

  return (
    <div className="space-y-6">
      {/* Create New News Item */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Newspaper className="h-5 w-5" />
            Criar Nova Notícia
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="newTitle">Título</Label>
            <Input
              id="newTitle"
              value={newItem.title}
              onChange={(e) => setNewItem((prev) => ({ ...prev, title: e.target.value }))}
              placeholder="Digite o título da notícia..."
            />
          </div>

          <div>
            <Label htmlFor="newContent">Conteúdo</Label>
            <Textarea
              id="newContent"
              rows={6}
              value={newItem.content}
              onChange={(e) => setNewItem((prev) => ({ ...prev, content: e.target.value }))}
              placeholder="Digite o conteúdo da notícia..."
            />
          </div>

          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()}>
              <ImageIcon className="h-4 w-4 mr-2" />
              Adicionar Imagens
            </Button>
            <Button type="button" variant="outline" onClick={() => videoInputRef.current?.click()}>
              <Video className="h-4 w-4 mr-2" />
              Adicionar Vídeos
            </Button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => handleImageUpload(e)}
            className="hidden"
          />
          <input
            ref={videoInputRef}
            type="file"
            multiple
            accept="video/*"
            onChange={(e) => handleVideoUpload(e)}
            className="hidden"
          />

          {/* New Item Media Preview */}
          {newItem.images.length > 0 && (
            <div className="space-y-4">
              <h4 className="font-semibold">Imagens:</h4>
              {newItem.images.map((image, index) => (
                <div key={index} className="border rounded-lg p-4 space-y-2">
                  <div className="flex justify-between items-start">
                    <img
                      src={image.url || "/placeholder.svg"}
                      alt="Preview"
                      className="max-w-xs rounded"
                      style={{ width: `${image.width}px`, height: `${image.height}px`, maxWidth: "300px" }}
                    />
                    <Button size="sm" variant="destructive" onClick={() => removeImage(index)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <Label>Largura (px)</Label>
                      <Input
                        type="number"
                        value={image.width}
                        onChange={(e) => updateImageSize(index, Number.parseInt(e.target.value) || 0, image.height)}
                      />
                    </div>
                    <div>
                      <Label>Altura (px)</Label>
                      <Input
                        type="number"
                        value={image.height}
                        onChange={(e) => updateImageSize(index, image.width, Number.parseInt(e.target.value) || 0)}
                      />
                    </div>
                    <div>
                      <Label>Legenda</Label>
                      <Input
                        value={image.caption}
                        onChange={(e) => updateImageCaption(index, e.target.value)}
                        placeholder="Legenda da imagem"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {newItem.videos.length > 0 && (
            <div className="space-y-4">
              <h4 className="font-semibold">Vídeos:</h4>
              {newItem.videos.map((video, index) => (
                <div key={index} className="border rounded-lg p-4 space-y-2">
                  <div className="flex justify-between items-start">
                    <video src={video.url} className="max-w-xs rounded" controls />
                    <Button size="sm" variant="destructive" onClick={() => removeVideo(index)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <Input
                    value={video.caption}
                    onChange={(e) =>
                      setNewItem((prev) => ({
                        ...prev,
                        videos: prev.videos.map((v, i) => (i === index ? { ...v, caption: e.target.value } : v)),
                      }))
                    }
                    placeholder="Legenda do vídeo"
                  />
                </div>
              ))}
            </div>
          )}

          <Button onClick={createNewsItem} disabled={!newItem.title || !newItem.content} className="w-full">
            <Newspaper className="h-4 w-4 mr-2" />
            Publicar Notícia
          </Button>
        </CardContent>
      </Card>

      {/* Existing News Items */}
      <Card>
        <CardHeader>
          <CardTitle>Notícias Publicadas ({newsItems.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {newsItems.length === 0 ? (
            <Alert>
              <AlertDescription>Nenhuma notícia publicada ainda.</AlertDescription>
            </Alert>
          ) : (
            <div className="space-y-4">
              {newsItems.map((item) => {
                const isEditing = editingId === item.id
                const editingItem = isEditing ? getEditingItem() : null

                return (
                  <Card
                    key={item.id}
                    className={`border-l-4 ${item.published ? "border-l-green-500" : "border-l-gray-400"}`}
                  >
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          {isEditing ? (
                            <Input
                              value={editingItem?.title || ""}
                              onChange={(e) => updateEditingField("title", e.target.value)}
                              className="font-semibold text-lg mb-2"
                            />
                          ) : (
                            <h3 className="font-semibold text-lg">{item.title}</h3>
                          )}
                          <p className="text-sm text-muted-foreground">
                            Criado: {new Date(item.createdAt).toLocaleString("pt-BR")}
                            {item.updatedAt !== item.createdAt && (
                              <span> • Atualizado: {new Date(item.updatedAt).toLocaleString("pt-BR")}</span>
                            )}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant={item.published ? "default" : "outline"}
                            onClick={() => togglePublished(item.id)}
                          >
                            {item.published ? "Publicado" : "Rascunho"}
                          </Button>
                          {isEditing ? (
                            <>
                              <Button size="sm" onClick={saveEditing}>
                                <Save className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="outline" onClick={cancelEditing}>
                                <X className="h-4 w-4" />
                              </Button>
                            </>
                          ) : (
                            <>
                              <Button size="sm" variant="outline" onClick={() => startEditing(item.id)}>
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button size="sm" variant="destructive" onClick={() => deleteNewsItem(item.id)}>
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </>
                          )}
                        </div>
                      </div>

                      {isEditing ? (
                        <Textarea
                          value={editingItem?.content || ""}
                          onChange={(e) => updateEditingField("content", e.target.value)}
                          rows={4}
                          className="mb-4"
                        />
                      ) : (
                        <p className="text-muted-foreground mb-4">{item.content}</p>
                      )}

                      {item.images.length > 0 && (
                        <div className="mb-4">
                          <h4 className="font-medium mb-2">Imagens ({item.images.length})</h4>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {item.images.map((image, index) => (
                              <div key={index} className="space-y-2">
                                <img
                                  src={image.url || "/placeholder.svg"}
                                  alt={image.caption}
                                  className="rounded border"
                                  style={{
                                    width: `${image.width}px`,
                                    height: `${image.height}px`,
                                    maxWidth: "200px",
                                  }}
                                />
                                {image.caption && <p className="text-xs text-muted-foreground">{image.caption}</p>}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {item.videos.length > 0 && (
                        <div>
                          <h4 className="font-medium mb-2">Vídeos ({item.videos.length})</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {item.videos.map((video, index) => (
                              <div key={index} className="space-y-2">
                                <video src={video.url} className="w-full max-w-xs rounded border" controls />
                                {video.caption && <p className="text-xs text-muted-foreground">{video.caption}</p>}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
