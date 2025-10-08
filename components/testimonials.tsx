import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Digital Artist",
    avatar: "/professional-woman-portrait.png",
    content:
      "NanoBanana has completely transformed my workflow. The AI-generated variations are incredibly creative and save me hours of work.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Marketing Director",
    avatar: "/professional-man-portrait.png",
    content:
      "The quality of image enhancements is outstanding. We use it for all our marketing materials now. Highly recommended!",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "Photographer",
    avatar: "/professional-photographer-portrait.png",
    content:
      "As a professional photographer, I was skeptical at first. But the results are amazing. It's like having an AI assistant that understands art.",
    rating: 5,
  },
  {
    name: "David Park",
    role: "Content Creator",
    avatar: "/content-creator-portrait.png",
    content:
      "Fast, reliable, and produces stunning results every time. NanoBanana is now an essential tool in my creative toolkit.",
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-white to-banana-light/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Loved by Creators Worldwide</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Join thousands of satisfied users who trust NanoBanana for their image transformation needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-banana-dark text-banana-dark" />
                ))}
              </div>
              <p className="text-foreground mb-6 text-pretty leading-relaxed">"{testimonial.content}"</p>
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.avatar || "/placeholder.svg"}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
