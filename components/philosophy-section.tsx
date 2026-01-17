export function PhilosophySection() {
  return (
    <section className="bg-primary px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-4xl text-center">
        <span className="text-xs uppercase tracking-widest text-primary-foreground/60">Nuestra filosofía</span>
        <h2 className="mt-6 text-3xl font-light leading-relaxed text-primary-foreground sm:text-4xl lg:text-5xl">
          Creemos en la moda real, en los <span className="italic">cuerpos reales</span> y en vestirse sin presiones ni
          reglas.
        </h2>
        <p className="mt-8 text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
          No te decimos qué ponerte. Te ofrecemos prendas que te permiten descubrir tu propia forma de vestir. Cada
          pieza está pensada para acompañarte, no para definirte. Porque el estilo no es un mandato, es un refugio.
        </p>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-xs uppercase tracking-widest text-primary-foreground/50 sm:gap-12">
          <span>Sin moldes</span>
          <span className="hidden sm:block">·</span>
          <span>Sin mandatos</span>
          <span className="hidden sm:block">·</span>
          <span>Sin presiones</span>
        </div>
      </div>
    </section>
  )
}
