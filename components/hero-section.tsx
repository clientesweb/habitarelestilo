import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-background">
      {/* Full-bleed editorial image */}
      <div className="absolute inset-0">
        <img
          src="/editorial-fashion-slow-fashion-woman-natural-light.jpg"
          alt="Moda que se habita"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
      </div>

      {/* Magazine-style content overlay */}
      <div className="relative flex min-h-screen flex-col justify-end px-6 pb-16 sm:px-12 sm:pb-24 lg:px-20 lg:pb-32">
        {/* Editorial headline - large, dramatic typography */}
        <h1 className="max-w-4xl text-balance text-5xl font-light leading-[0.95] tracking-tight text-white sm:text-7xl md:text-8xl lg:text-9xl">
          El estilo
          <br />
          <span className="font-normal italic">se habita.</span>
        </h1>

        {/* Manifesto text - poetic, emotional */}
        <p className="mt-8 max-w-lg text-pretty text-base font-light leading-relaxed text-white/90 sm:mt-10 sm:text-lg">
          No se impone. No se exige. Se descubre en la comodidad de ser quien sos. Prendas que te acompañan, sin
          mandatos.
        </p>

        {/* Minimal CTA - understated elegance */}
        <div className="mt-10 flex flex-col gap-6 sm:mt-14 sm:flex-row sm:items-center">
          <Button
            asChild
            size="lg"
            className="group h-14 rounded-none bg-white px-10 text-xs font-normal uppercase tracking-[0.2em] text-black transition-all hover:bg-white/90 sm:px-14"
          >
            <Link href="/colecciones">
              Ver colección
              <ArrowRight className="ml-3 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          <Link
            href="/nosotros"
            className="group flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/80 transition-colors hover:text-white"
          >
            <span className="border-b border-white/50 pb-0.5 transition-colors group-hover:border-white">
              Nuestra filosofía
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
