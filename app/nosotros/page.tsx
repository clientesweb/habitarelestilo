import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export default function NosotrosPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        {/* Hero */}
        <section className="relative h-[60vh] min-h-[400px]">
          <img
            src="/editorial-fashion-slow-fashion-woman-natural-light.jpg"
            alt="Habitar el Estilo"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white">
              <span className="text-xs uppercase tracking-widest text-white/70">Quiénes somos</span>
              <h1 className="mt-4 text-4xl font-light tracking-tight sm:text-5xl lg:text-6xl">
                <span className="italic">Nosotros</span>
              </h1>
            </div>
          </div>
        </section>

        {/* Manifesto */}
        <section className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <p className="text-2xl font-light leading-relaxed text-foreground sm:text-3xl lg:text-4xl">
              <span className="italic">El estilo no se impone. Se habita.</span>
            </p>
            <div className="mt-12 space-y-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                Nacimos de una convicción simple: la moda debería acompañarte, no definirte. En un mundo lleno de
                mandatos sobre cómo vestir, qué usar y qué evitar, elegimos otro camino.
              </p>
              <p>
                Creamos prendas para cuerpos reales, para personas que buscan comodidad sin renunciar a la elegancia.
                Cada pieza está pensada para que la hagas tuya, para que la adaptes a tu vida, a tu ritmo, a tu forma de
                ser.
              </p>
              <p>
                No creemos en las tendencias pasajeras ni en la moda desechable. Apostamos por materiales nobles, cortes
                atemporales y una producción consciente. Porque vestirse bien no debería costar el planeta.
              </p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="bg-secondary px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">Lo que nos guía</span>
              <h2 className="mt-4 text-3xl font-light tracking-tight text-foreground sm:text-4xl">
                Nuestros <span className="italic">valores</span>
              </h2>
            </div>
            <div className="mt-16 grid gap-12 sm:grid-cols-3">
              <div className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-background">
                  <span className="text-2xl font-light text-foreground">01</span>
                </div>
                <h3 className="mt-6 text-lg font-medium text-foreground">Sin mandatos</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  No te decimos qué ponerte. Te ofrecemos opciones para que encuentres tu propio camino.
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-background">
                  <span className="text-2xl font-light text-foreground">02</span>
                </div>
                <h3 className="mt-6 text-lg font-medium text-foreground">Cuerpos reales</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Diseñamos para todas las formas y tamaños. La comodidad no tiene talle único.
                </p>
              </div>
              <div className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-background">
                  <span className="text-2xl font-light text-foreground">03</span>
                </div>
                <h3 className="mt-6 text-lg font-medium text-foreground">Consciencia</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Materiales nobles, producción local y un compromiso con el planeta y las personas.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-light tracking-tight text-foreground sm:text-4xl">
              ¿Querés conocer nuestras prendas?
            </h2>
            <p className="mt-4 text-muted-foreground">Explorá nuestra colección y encontrá tu estilo.</p>
            <a
              href="/colecciones"
              className="mt-8 inline-block bg-primary px-8 py-4 text-xs uppercase tracking-widest text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Ver colecciones
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
