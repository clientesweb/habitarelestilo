import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const collections = [
  {
    name: "Ella",
    description: "Prendas que fluyen con vos, diseñadas para acompañarte sin exigencias.",
    image: "/elegant-midi-flowing-dress-earth-tone-minimalist-f.jpg",
    href: "/colecciones/ella",
  },
  {
    name: "Él",
    description: "Comodidad y estilo sin restricciones. Ropa que se adapta a tu día.",
    image: "/white-organic-cotton-shirt-minimalist-fashion-men.jpg",
    href: "/colecciones/el",
  },
  {
    name: "Accesorios",
    description: "Los detalles que completan tu estilo. Hechos para durar.",
    image: "/leather-bag-accessories-minimalist.jpg",
    href: "/colecciones/accesorios",
  },
]

export default function ColeccionesPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        {/* Hero */}
        <section className="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-7xl text-center">
            <span className="text-xs uppercase tracking-widest text-muted-foreground">Explorá</span>
            <h1 className="mt-4 text-4xl font-light tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Nuestras <span className="italic">Colecciones</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
              Cada colección está pensada para acompañarte. Sin imposiciones, sin reglas. Solo prendas que te permiten
              ser quien sos.
            </p>
          </div>
        </section>

        {/* Collections Grid */}
        <section className="px-4 pb-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 md:grid-cols-3">
              {collections.map((collection) => (
                <Link
                  key={collection.name}
                  href={collection.href}
                  className="group relative aspect-[3/4] overflow-hidden"
                >
                  <img
                    src={collection.image || "/placeholder.svg"}
                    alt={collection.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h2 className="text-3xl font-light text-white sm:text-4xl">{collection.name}</h2>
                    <p className="mt-3 text-sm text-white/80">{collection.description}</p>
                    <span className="mt-4 inline-block text-xs uppercase tracking-widest text-white/60 transition-colors group-hover:text-white">
                      Explorar colección →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
