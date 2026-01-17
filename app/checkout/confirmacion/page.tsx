import Link from "next/link"
import { CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Pedido confirmado | Habitar el Estilo",
}

export default function OrderConfirmationPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-center px-4 sm:px-6 lg:px-8">
          <Link href="/" className="font-serif text-xl text-foreground">
            Habitar el Estilo
          </Link>
        </div>
      </header>

      <main className="flex min-h-[70vh] items-center justify-center px-4 py-16">
        <div className="max-w-md text-center">
          <CheckCircle className="mx-auto h-16 w-16 text-green-600" />
          <h1 className="mt-6 font-serif text-3xl font-light text-foreground">¡Gracias por tu compra!</h1>
          <p className="mt-4 text-muted-foreground">
            Tu pedido fue confirmado. Te enviamos un email con los detalles de tu compra y el seguimiento del envío.
          </p>
          <div className="mt-8 rounded bg-secondary p-6">
            <p className="text-sm text-muted-foreground">Número de pedido</p>
            <p className="mt-1 font-mono text-lg text-foreground">HE-{Date.now().toString().slice(-8)}</p>
          </div>
          <div className="mt-8 space-y-3">
            <Link href="/" className="block">
              <Button className="w-full h-14 rounded-none bg-primary text-primary-foreground hover:bg-primary/90">
                Volver al inicio
              </Button>
            </Link>
            <Link href="/colecciones/ella" className="block">
              <Button
                variant="outline"
                className="w-full h-14 rounded-none border-foreground text-foreground hover:bg-foreground hover:text-background bg-transparent"
              >
                Seguir comprando
              </Button>
            </Link>
          </div>
          <p className="mt-8 text-sm text-muted-foreground">
            ¿Tenés alguna pregunta?{" "}
            <a href="mailto:hola@habitarelestilo.com" className="underline hover:text-accent">
              Contactanos
            </a>
          </p>
        </div>
      </main>
    </div>
  )
}
