"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    id: 1,
    quote:
      "Por primera vez siento que mi ropa no me define, yo la habito. Cada prenda me permite ser yo misma sin esfuerzo.",
    author: "Camila Ordóñez",
    role: "Arquitecta",
    image: "/professional-woman-portrait-warm-lighting-fashion.jpg",
  },
  {
    id: 2,
    quote:
      "Habitar el Estilo me ayudó a dejar de seguir tendencias y empezar a escucharme. Ahora visto comodidad e identidad.",
    author: "Martín Echeverría",
    role: "Músico independiente",
    image: "/professional-man-portrait-warm-lighting-creative.jpg",
  },
  {
    id: 3,
    quote:
      "Encontré prendas que se adaptan a mi vida, no al revés. Sin moldes, sin presiones. Libertad pura al vestir.",
    author: "Luciana Méndez",
    role: "Emprendedora",
    image: "/elegant-woman-portrait-warm-lighting-blogger.jpg",
  },
]

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length)
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  return (
    <section className="bg-primary px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-col items-center text-center">
          <Quote className="h-10 w-10 text-primary-foreground/30 sm:h-12 sm:w-12" />
          <blockquote className="mt-8">
            <p className="text-xl font-light leading-relaxed text-primary-foreground sm:text-2xl md:text-3xl lg:text-4xl">
              {`"${testimonials[current].quote}"`}
            </p>
          </blockquote>
          <div className="mt-8 flex items-center gap-4 sm:mt-10">
            <img
              src={testimonials[current].image || "/placeholder.svg"}
              alt={testimonials[current].author}
              className="h-12 w-12 rounded-full object-cover sm:h-14 sm:w-14"
            />
            <div className="text-left">
              <p className="text-sm font-medium text-primary-foreground">{testimonials[current].author}</p>
              <p className="text-xs text-primary-foreground/70">{testimonials[current].role}</p>
            </div>
          </div>
          <div className="mt-8 flex items-center gap-4 sm:mt-10">
            <Button
              variant="ghost"
              size="icon"
              onClick={prev}
              className="h-10 w-10 rounded-full border border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`h-2 w-2 rounded-full transition-all ${
                    index === current ? "w-6 bg-primary-foreground" : "bg-primary-foreground/30"
                  }`}
                />
              ))}
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={next}
              className="h-10 w-10 rounded-full border border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
