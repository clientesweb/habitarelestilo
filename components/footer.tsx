import Link from "next/link"
import Image from "next/image"

const footerLinks = {
  explorar: [
    { name: "Novedades", href: "/novedades" },
    { name: "Ella", href: "/colecciones/ella" },
    { name: "Él", href: "/colecciones/el" },
    { name: "Accesorios", href: "/colecciones/accesorios" },
  ],
  ayuda: [
    { name: "Guía de Talles", href: "/guia-talles" },
    { name: "Envíos", href: "/envios" },
    { name: "Cambios", href: "/cambios" },
    { name: "Contacto", href: "/contacto" },
  ],
  nosotros: [
    { name: "Filosofía", href: "/filosofia" },
    { name: "Historias", href: "/historias" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Image
              src="/images/logo-habitar-el-estilo.png"
              alt="Habitar el Estilo"
              width={200}
              height={70}
              className="h-14 w-auto sm:h-16"
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              El estilo no se impone. Se habita. Moda real para cuerpos reales, sin presiones ni reglas.
            </p>
            <div className="mt-6 flex gap-4">
              <Link
                href="https://instagram.com"
                target="_blank"
                className="text-foreground transition-colors hover:text-accent"
                aria-label="Instagram"
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.689-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-xs font-medium uppercase tracking-widest text-foreground">Explorá</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.explorar.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-medium uppercase tracking-widest text-foreground">Ayuda</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.ayuda.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-medium uppercase tracking-widest text-foreground">Nosotros</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.nosotros.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">© 2026 Habitar el Estilo. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <Link href="/privacidad" className="text-xs text-muted-foreground transition-colors hover:text-foreground">
              Privacidad
            </Link>
            <Link href="/terminos" className="text-xs text-muted-foreground transition-colors hover:text-foreground">
              Términos
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
