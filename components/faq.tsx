import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "What image formats are supported?",
    answer:
      "NanoBanana supports all common image formats including JPG, PNG, WebP, and GIF. You can upload images up to 10MB in size.",
  },
  {
    question: "How long does it take to generate variations?",
    answer:
      "Most image transformations are completed within 5-15 seconds, depending on the complexity of the operation and current server load.",
  },
  {
    question: "Is my uploaded data secure?",
    answer:
      "Absolutely. We use enterprise-grade encryption for all uploads. Your images are processed securely and automatically deleted from our servers after 24 hours.",
  },
  {
    question: "Can I use the generated images commercially?",
    answer:
      "Yes! All images generated through NanoBanana are yours to use for any purpose, including commercial projects. You retain full rights to your creations.",
  },
  {
    question: "What makes NanoBanana different from other AI tools?",
    answer:
      "NanoBanana combines cutting-edge AI models with an intuitive interface, delivering professional-quality results in seconds. Our unique algorithms are optimized for both speed and quality.",
  },
  {
    question: "Do you offer a free trial?",
    answer:
      "Yes! New users get 10 free image generations to try out all our features. No credit card required to start.",
  },
]

export default function FAQ() {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-muted-foreground text-pretty">Everything you need to know about NanoBanana</p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border-2 rounded-xl px-6 bg-white hover:border-banana-dark/50 transition-colors"
            >
              <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline py-6">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-6 leading-relaxed">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
