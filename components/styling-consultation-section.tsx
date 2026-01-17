import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function StylingConsultationSection() {
  return (
    <section className="bg-background py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image side */}
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden">
              <Image
                src="/styling-consultation-fashion-advisor-wardrobe.jpg"
                alt="Asesoría de imagen personalizada"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 hidden h-32 w-32 border border-primary/20 lg:block" />
          </div>

          {/* Content side */}
          <div className="lg:pl-8">
            <span className="text-xs uppercase tracking-widest text-muted-foreground">Asesoría de imagen</span>
            <h2 className="mt-4 text-3xl font-light leading-tight text-foreground sm:text-4xl lg:text-5xl">
              Descubrí tu estilo,
              <br />
              <span className="italic">sin presiones.</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              No te decimos qué usar. Te ayudamos a encontrar lo que ya sabés que te hace sentir bien. Una asesoría
              personalizada para armar un guardarropas que te represente, con prendas que combinan entre sí y con tu
              vida real.
            </p>

            <ul className="mt-8 space-y-4 text-sm text-foreground/80">
              <li className="flex items-start gap-3">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>Análisis de tu estilo personal y necesidades reales</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>Selección de prendas clave que funcionan para vos</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>Guía de combinaciones para tu día a día</span>
              </li>
            </ul>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button size="lg" className="group bg-foreground text-background hover:bg-foreground/90">
                Reservar asesoría
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <span className="text-xs text-muted-foreground">Sesiones presenciales y virtuales</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
