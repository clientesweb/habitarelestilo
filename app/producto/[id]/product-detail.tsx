"use client"

import { useState } from "react"
import Link from "next/link"
import { Heart, Minus, Plus, Truck, RotateCcw, Shield } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { ProductGrid } from "@/components/product-grid"
import { useCart } from "@/lib/cart"
import { cn } from "@/lib/utils"
import type { Product } from "@/lib/products"

interface ProductDetailProps {
  product: Product
  relatedProducts: Product[]
}

export function ProductDetail({ product, relatedProducts }: ProductDetailProps) {
  const { addItem } = useCart()

  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [selectedColor, setSelectedColor] = useState<string | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [isFavorite, setIsFavorite] = useState(false)
  const [addedToCart, setAddedToCart] = useState(false)

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) return
    addItem(product, selectedSize, selectedColor, quantity)
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const categoryLabels = {
    ella: "Ella",
    el: "Él",
    accesorios: "Accesorios",
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Breadcrumb */}
        <div className="bg-background px-4 py-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <nav className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link href="/" className="hover:text-accent">
                Inicio
              </Link>
              <span>/</span>
              <Link href={`/colecciones/${product.category}`} className="hover:text-accent">
                {categoryLabels[product.category]}
              </Link>
              <span>/</span>
              <span className="text-foreground">{product.name}</span>
            </nav>
          </div>
        </div>

        {/* Product Detail */}
        <section className="bg-background px-4 pb-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
              {/* Images */}
              <div className="flex flex-col-reverse gap-4 sm:flex-row">
                <div className="flex gap-2 sm:flex-col">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={cn(
                        "relative aspect-square w-16 overflow-hidden border-2 transition-colors sm:w-20",
                        selectedImage === index ? "border-foreground" : "border-transparent",
                      )}
                    >
                      <img
                        src={image || "/placeholder.svg"}
                        alt={`${product.name} - Vista ${index + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
                <div className="relative flex-1 aspect-[3/4] overflow-hidden bg-muted">
                  <img
                    src={product.images[selectedImage] || "/placeholder.svg"}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                  {product.isNew && (
                    <span className="absolute left-4 top-4 bg-primary px-3 py-1 text-[10px] uppercase tracking-widest text-primary-foreground">
                      Nuevo
                    </span>
                  )}
                </div>
              </div>

              {/* Info */}
              <div className="flex flex-col">
                <span className="text-xs uppercase tracking-widest text-muted-foreground">{product.subcategory}</span>
                <h1 className="mt-2 font-serif text-3xl font-light text-foreground sm:text-4xl">{product.name}</h1>
                <p className="mt-2 text-lg text-foreground">${product.price.toLocaleString()}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{product.description}</p>

                {/* Color Selection */}
                <div className="mt-8">
                  <span className="text-sm font-medium text-foreground">
                    Color: {selectedColor || "Seleccioná un color"}
                  </span>
                  <div className="mt-3 flex gap-3">
                    {product.colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color.name)}
                        className={cn(
                          "relative h-10 w-10 rounded-full border-2 transition-all",
                          selectedColor === color.name ? "border-foreground scale-110" : "border-border",
                        )}
                        style={{ backgroundColor: color.hex }}
                        title={color.name}
                      >
                        {selectedColor === color.name && (
                          <span className="absolute inset-0 flex items-center justify-center">
                            <span
                              className={cn(
                                "h-2 w-2 rounded-full",
                                color.hex === "#FFFFFF" || color.hex === "#F5EDE4" || color.hex === "#F5F0E6"
                                  ? "bg-foreground"
                                  : "bg-white",
                              )}
                            />
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size Selection */}
                <div className="mt-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">
                      Talle: {selectedSize || "Seleccioná un talle"}
                    </span>
                    <button className="text-xs text-muted-foreground underline hover:text-accent">
                      Guía de talles
                    </button>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={cn(
                          "flex h-12 min-w-[3rem] items-center justify-center border px-4 text-sm transition-colors",
                          selectedSize === size
                            ? "border-foreground bg-foreground text-background"
                            : "border-border hover:border-foreground",
                        )}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity */}
                <div className="mt-6">
                  <span className="text-sm font-medium text-foreground">Cantidad</span>
                  <div className="mt-3 flex items-center gap-4">
                    <div className="flex items-center border border-border">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="flex h-12 w-12 items-center justify-center text-foreground transition-colors hover:bg-muted"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="flex h-12 w-12 items-center justify-center text-sm text-foreground">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="flex h-12 w-12 items-center justify-center text-foreground transition-colors hover:bg-muted"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-8 flex gap-4">
                  <Button
                    onClick={handleAddToCart}
                    disabled={!selectedSize || !selectedColor}
                    className="flex-1 h-14 rounded-none bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                  >
                    {addedToCart ? "Agregado al carrito" : "Agregar al carrito"}
                  </Button>
                  <button
                    onClick={() => setIsFavorite(!isFavorite)}
                    className="flex h-14 w-14 items-center justify-center border border-border transition-colors hover:border-foreground"
                  >
                    <Heart
                      className={cn(
                        "h-5 w-5 transition-colors",
                        isFavorite ? "fill-accent text-accent" : "text-foreground",
                      )}
                    />
                  </button>
                </div>

                {/* Benefits */}
                <div className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-8">
                  <div className="flex flex-col items-center gap-2 text-center">
                    <Truck className="h-5 w-5 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">Envío gratis +$10.000</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 text-center">
                    <RotateCcw className="h-5 w-5 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">30 días de cambio</span>
                  </div>
                  <div className="flex flex-col items-center gap-2 text-center">
                    <Shield className="h-5 w-5 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">Compra segura</span>
                  </div>
                </div>

                {/* Accordion Details */}
                <Accordion type="single" collapsible className="mt-8 border-t border-border">
                  <AccordionItem value="details">
                    <AccordionTrigger className="text-sm font-medium">Detalles del producto</AccordionTrigger>
                    <AccordionContent>
                      <p className="text-sm text-muted-foreground">{product.description}</p>
                      <p className="mt-2 text-sm text-muted-foreground">
                        <strong>Material:</strong> {product.material}
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="care">
                    <AccordionTrigger className="text-sm font-medium">Cuidados</AccordionTrigger>
                    <AccordionContent>
                      <ul className="space-y-1">
                        {product.care.map((item, index) => (
                          <li key={index} className="text-sm text-muted-foreground">
                            • {item}
                          </li>
                        ))}
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="shipping">
                    <AccordionTrigger className="text-sm font-medium">Envíos y devoluciones</AccordionTrigger>
                    <AccordionContent>
                      <p className="text-sm text-muted-foreground">
                        Envío gratis en compras mayores a $10.000. Entrega en 3-5 días hábiles en CABA y GBA. Aceptamos
                        cambios dentro de los 30 días posteriores a la compra.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </div>
          </div>
        </section>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="bg-secondary px-4 py-16 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <h2 className="mb-8 text-2xl font-light text-foreground">También te puede gustar</h2>
              <ProductGrid products={relatedProducts} columns={4} />
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  )
}
