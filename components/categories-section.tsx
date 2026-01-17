import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const categories = [
  {
    name: "Ella",
    description: "Tu estilo, tu ritmo",
    image: "/elegant-woman-fashion-model-wearing-earth-tone-dre.jpg",
    href: "/colecciones/ella",
    count: "48 prendas",
  },
  {
    name: "Él",
    description: "Comodidad con carácter",
    image: "/elegant-man-fashion-model-wearing-brown-linen-shir.jpg",
    href: "/colecciones/el",
    count: "36 prendas",
  },
  {
    name: "Accesorios",
    description: "Los detalles que te definen",
    image: "/luxury-minimalist-accessories-leather-bag-scarf-je.jpg",
    href: "/colecciones/accesorios",
    count: "24 piezas",
  },
]

export function CategoriesSection() {
  return (
    <section className="bg-secondary px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs uppercase tracking-widest text-muted-foreground">Sin etiquetas</span>
            <h2 className="mt-2 text-3xl font-light tracking-tight text-foreground sm:text-4xl">
              Encontrá lo que <span className="italic">resuena con vos</span>
            </h2>
          </div>
          <Link
            href="/colecciones"
            className="group flex items-center gap-2 text-sm uppercase tracking-widest text-foreground transition-colors hover:text-accent"
          >
            Explorá todo
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {categories.map((category) => (
            <Link key={category.name} href={category.href} className="group relative overflow-hidden bg-card">
              <div className="aspect-[5/6] overflow-hidden">
                <img
                  src={category.image || "/placeholder.svg"}
                  alt={category.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <span className="text-xs uppercase tracking-widest text-primary-foreground/70">{category.count}</span>
                <h3 className="mt-1 text-2xl font-light text-primary-foreground sm:text-3xl">{category.name}</h3>
                <p className="mt-1 text-sm text-primary-foreground/80">{category.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
