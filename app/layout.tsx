import type React from "react"
import type { Metadata, Viewport } from "next"
import { Cormorant_Garamond, Inter, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { CartProvider } from "@/lib/cart"
import "./globals.css"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-serif",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
})

export const metadata: Metadata = {
  title: "Habitar el Estilo | Moda Real, Cuerpos Reales",
  description:
    "El estilo no se impone. Se habita. Prendas que te acompañan a vestir desde la comodidad, la identidad y la libertad.",
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: "#f5f3ef",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className={`${cormorant.variable} ${inter.variable} ${playfair.variable} font-serif antialiased`}>
        <CartProvider>{children}</CartProvider>
        <Analytics />
      </body>
    </html>
  )
}
