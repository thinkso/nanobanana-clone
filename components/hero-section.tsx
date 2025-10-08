"use client"

import type React from "react"
import { useState } from "react"
import { Upload, Sparkles, X, ImageIcon, Download, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import BananaDecoration from "@/components/banana-decoration"

export default function HeroSection() {
  const [referenceImages, setReferenceImages] = useState<string[]>([])
  const [generatedImage, setGeneratedImage] = useState<string>("")
  const [textPrompt, setTextPrompt] = useState("")
  const [mainPrompt, setMainPrompt] = useState("")
  const [isDragging, setIsDragging] = useState(false)
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState<string>("")

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    const newImages: string[] = []

    files.forEach((file) => {
      if (referenceImages.length + newImages.length < 9) {
        const reader = new FileReader()
        reader.onloadend = () => {
          setReferenceImages((prev) => [...prev, reader.result as string])
        }
        reader.readAsDataURL(file)
      }
    })
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const files = Array.from(e.dataTransfer.files)

    files.forEach((file) => {
      if (file.type.startsWith("image/") && referenceImages.length < 9) {
        const reader = new FileReader()
        reader.onloadend = () => {
          setReferenceImages((prev) => [...prev, reader.result as string])
        }
        reader.readAsDataURL(file)
      }
    })
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const removeImage = (index: number) => {
    setReferenceImages((prev) => prev.filter((_, i) => i !== index))
  }

  const handleGenerate = async () => {
    if (referenceImages.length === 0) return;

    setIsGenerating(true);
    setError("");
    setGeneratedImage("");

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          images: referenceImages,
          prompt: mainPrompt || "Generate a creative variation of this image"
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate image');
      }

      const data = await response.json();

      if (data.success) {
        if (data.type === 'image') {
          // We got an actual image URL
          setGeneratedImage(data.result);
        } else {
          // We got a text description, show placeholder
          setGeneratedImage("/placeholder-generated.jpg");
        }
      } else {
        throw new Error(data.error || 'Failed to generate image');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleTextToImageGenerate = async () => {
    if (!textPrompt.trim()) return;

    setIsGenerating(true);
    setError("");
    setGeneratedImage("");

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          images: [], // No reference images for text-to-image
          prompt: textPrompt
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate image');
      }

      const data = await response.json();

      if (data.success) {
        if (data.type === 'image') {
          // We got an actual image URL
          setGeneratedImage(data.result);
        } else {
          // We got a text description, show placeholder
          setGeneratedImage("/placeholder-generated.jpg");
        }
      } else {
        throw new Error(data.error || 'Failed to generate image');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    const link = document.createElement("a")
    link.href = generatedImage
    link.download = "generated-image.jpg"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden bg-gradient-to-b from-banana-light to-white">
      <BananaDecoration className="absolute top-10 left-10 opacity-20" size={80} />
      <BananaDecoration className="absolute bottom-20 right-20 opacity-15 rotate-45" size={120} />
      <BananaDecoration className="absolute top-1/3 right-10 opacity-10" size={60} />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-6">
            <Sparkles className="w-6 h-6 text-banana-dark" />
            <span className="text-sm font-semibold text-banana-dark uppercase tracking-wider">
              AI-Powered Image Generation
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
            Transform Your Images with <span className="text-banana-dark">NanoBanana</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12 text-pretty">
            Upload reference images or describe your vision with text. Let our AI create stunning variations in seconds.
          </p>
        </div>

        <Tabs defaultValue="image-to-image" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="image-to-image" className="text-base">
              Image to Image
            </TabsTrigger>
            <TabsTrigger value="text-to-image" className="text-base">
              Text to Image
            </TabsTrigger>
          </TabsList>

          <TabsContent value="image-to-image">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Left side - Reference Images Upload (up to 9) */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Reference Images</h3>
                  <span className="text-sm text-muted-foreground">{referenceImages.length}/9</span>
                </div>

                <div
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  className={`relative border-2 border-dashed rounded-2xl p-6 transition-all min-h-[400px] ${
                    isDragging
                      ? "border-banana-dark bg-banana-light/50 scale-[1.02]"
                      : "border-border bg-white hover:border-banana-dark/50"
                  }`}
                >
                  {referenceImages.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-banana-light flex items-center justify-center">
                        <Upload className="w-8 h-8 text-banana-dark" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">Add Reference Images</h3>
                      <p className="text-muted-foreground mb-6">Drop images here or click to browse (up to 9 images)</p>
                      <label htmlFor="file-upload">
                        <Button
                          size="lg"
                          className="bg-banana-dark hover:bg-banana-dark/90 text-foreground font-semibold"
                          asChild
                        >
                          <span>
                            <Upload className="w-5 h-5 mr-2" />
                            Choose Images
                          </span>
                        </Button>
                      </label>
                      <input
                        id="file-upload"
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleFileChange}
                        className="hidden"
                      />
                      <p className="text-sm text-muted-foreground mt-4">Supports JPG, PNG, WebP up to 10MB each</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="grid grid-cols-3 gap-3">
                        {referenceImages.map((img, index) => (
                          <div key={index} className="relative group aspect-square">
                            <img
                              src={img || "/placeholder.svg"}
                              alt={`Reference ${index + 1}`}
                              className="w-full h-full object-cover rounded-lg"
                            />
                            <button
                              onClick={() => removeImage(index)}
                              className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                        {referenceImages.length < 9 && (
                          <label
                            htmlFor="add-more"
                            className="aspect-square border-2 border-dashed border-border rounded-lg flex items-center justify-center cursor-pointer hover:border-banana-dark hover:bg-banana-light/30 transition-colors"
                          >
                            <Upload className="w-8 h-8 text-muted-foreground" />
                            <input
                              id="add-more"
                              type="file"
                              accept="image/*"
                              multiple
                              onChange={handleFileChange}
                              className="hidden"
                            />
                          </label>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <label htmlFor="main-prompt" className="text-sm font-medium">
                    Main Prompt
                  </label>
                  <Textarea
                    id="main-prompt"
                    placeholder="Describe the style or modifications you want... (e.g., 'Make it more vibrant and artistic')"
                    value={mainPrompt}
                    onChange={(e) => setMainPrompt(e.target.value)}
                    className="text-base min-h-[100px] resize-none"
                  />
                </div>

                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                    {error}
                  </div>
                )}

                <Button
                  size="lg"
                  onClick={handleGenerate}
                  disabled={referenceImages.length === 0 || isGenerating}
                  className="w-full bg-banana-dark hover:bg-banana-dark/90 text-foreground font-semibold"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 mr-2" />
                      Generate Now
                    </>
                  )}
                </Button>
              </div>

              {/* Right side - Generated Results */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Output Gallery</h3>
                <div className="border-2 border-border rounded-2xl p-6 bg-white min-h-[400px]">
                  {isGenerating ? (
                    <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                      <Loader2 className="w-12 h-12 mb-4 animate-spin text-banana-dark" />
                      <p className="text-banana-dark font-medium">Generating your image...</p>
                      <p className="text-sm text-muted-foreground mt-2">This may take a few moments</p>
                    </div>
                  ) : !generatedImage ? (
                    <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                      <div className="w-16 h-16 mb-4 rounded-full bg-muted flex items-center justify-center">
                        <ImageIcon className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <p className="text-muted-foreground">Generated image will appear here</p>
                    </div>
                  ) : (
                    <div className="relative group w-full aspect-square">
                      <img
                        src={generatedImage || "/placeholder.svg"}
                        alt="Generated result"
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>
                  )}
                </div>

                {generatedImage && (
                  <Button
                    size="lg"
                    onClick={handleDownload}
                    variant="outline"
                    className="w-full border-banana-dark text-banana-dark hover:bg-banana-light bg-transparent"
                  >
                    <Download className="w-5 h-5 mr-2" />
                    Download Image
                  </Button>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="text-to-image">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Left side - Text Prompt */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Describe Your Image</h3>
                <div className="border-2 border-border rounded-2xl p-6 bg-white min-h-[400px] flex flex-col">
                  <Textarea
                    placeholder="Describe the image you want to generate... (e.g., 'A serene mountain landscape at sunset with a lake reflection')"
                    value={textPrompt}
                    onChange={(e) => setTextPrompt(e.target.value)}
                    className="flex-1 min-h-[300px] resize-none text-base"
                  />

                  {error && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm mt-4">
                      {error}
                    </div>
                  )}

                  <Button
                    size="lg"
                    onClick={handleTextToImageGenerate}
                    disabled={!textPrompt.trim() || isGenerating}
                    className="w-full mt-4 bg-banana-dark hover:bg-banana-dark/90 text-foreground font-semibold"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5 mr-2" />
                        Generate from Text
                      </>
                    )}
                  </Button>
                </div>
              </div>

              {/* Right side - Generated Results */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Output Gallery</h3>
                <div className="border-2 border-border rounded-2xl p-6 bg-white min-h-[400px]">
                  {isGenerating ? (
                    <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                      <Loader2 className="w-12 h-12 mb-4 animate-spin text-banana-dark" />
                      <p className="text-banana-dark font-medium">Generating your image...</p>
                      <p className="text-sm text-muted-foreground mt-2">This may take a few moments</p>
                    </div>
                  ) : !generatedImage ? (
                    <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                      <div className="w-16 h-16 mb-4 rounded-full bg-muted flex items-center justify-center">
                        <ImageIcon className="w-8 h-8 text-muted-foreground" />
                      </div>
                      <p className="text-muted-foreground">Generated image will appear here</p>
                    </div>
                  ) : (
                    <div className="relative group w-full aspect-square">
                      <img
                        src={generatedImage || "/placeholder.svg"}
                        alt="Generated result"
                        className="w-full h-full object-cover rounded-lg"
                      />
                    </div>
                  )}
                </div>

                {generatedImage && (
                  <Button
                    size="lg"
                    onClick={handleDownload}
                    variant="outline"
                    className="w-full border-banana-dark text-banana-dark hover:bg-banana-light bg-transparent"
                  >
                    <Download className="w-5 h-5 mr-2" />
                    Download Image
                  </Button>
                )}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
