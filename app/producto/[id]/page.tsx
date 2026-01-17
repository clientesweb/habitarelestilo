"use client"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { getProductById, getRelatedProducts } from "@/lib/products"
import { ProductDetail } from "./product-detail"

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = getProductById(id)
  const relatedProducts = getRelatedProducts(id, 4)

  if (!product) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="flex min-h-[60vh] items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-light text-foreground">Producto no encontrado</h1>
            <Link href="/" className="mt-4 inline-block text-sm text-muted-foreground hover:text-accent">
              Volver al inicio
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return <ProductDetail product={product} relatedProducts={relatedProducts} />
}
