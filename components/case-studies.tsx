import { Card } from "@/components/ui/card"
import { Sparkles, Palette, Wand2, ImageIcon } from "lucide-react"

const cases = [
  {
    icon: Sparkles,
    title: "Style Transfer",
    description: "Transform your photos into artistic masterpieces with various art styles",
    image: "/artistic-style-transfer-example.jpg",
    tag: "Popular",
  },
  {
    icon: Palette,
    title: "Color Enhancement",
    description: "Enhance colors and lighting to make your images pop with vibrant details",
    image: "/color-enhanced-photo-comparison.jpg",
    tag: "Trending",
  },
  {
    icon: Wand2,
    title: "Background Removal",
    description: "Automatically remove backgrounds with precision AI technology",
    image: "/background-removal-before-after.jpg",
    tag: "New",
  },
  {
    icon: ImageIcon,
    title: "Image Upscaling",
    description: "Increase resolution while maintaining quality and sharpness",
    image: "/image-upscaling-quality-comparison.jpg",
    tag: "Featured",
  },
]

export default function CaseStudies() {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Powerful AI Capabilities</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Explore what you can create with NanoBanana's advanced AI technology
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {cases.map((item, index) => {
            const Icon = item.icon
            return (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow duration-300 border-2">
                <div className="relative">
                  <img src={item.image || "/placeholder.svg"} alt={item.title} className="w-full h-64 object-cover" />
                  <span className="absolute top-4 right-4 bg-banana-dark text-foreground px-3 py-1 rounded-full text-sm font-semibold">
                    {item.tag}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-xl bg-banana-light flex items-center justify-center">
                      <Icon className="w-6 h-6 text-banana-dark" />
                    </div>
                    <h3 className="text-2xl font-bold">{item.title}</h3>
                  </div>
                  <p className="text-muted-foreground text-pretty">{item.description}</p>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
