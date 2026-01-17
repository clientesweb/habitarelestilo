"use client"

import { useState } from "react"
import Link from "next/link"
import { Heart } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Product } from "@/lib/products"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div className="group" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
      <Link href={`/producto/${product.id}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-muted">
          <img
            src={isHovered && product.images[1] ? product.images[1] : product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-all duration-700"
          />
          {product.isNew && (
            <span className="absolute left-4 top-4 bg-primary px-3 py-1 text-[10px] uppercase tracking-widest text-primary-foreground">
              Nuevo
            </span>
          )}
          <button
            onClick={(e) => {
              e.preventDefault()
              setIsFavorite(!isFavorite)
            }}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-background/80 backdrop-blur transition-all hover:bg-background"
          >
            <Heart
              className={cn("h-5 w-5 transition-colors", isFavorite ? "fill-accent text-accent" : "text-foreground")}
            />
          </button>
        </div>
        <div className="mt-4">
          <span className="text-xs uppercase tracking-widest text-muted-foreground">{product.tagline}</span>
          <h3 className="mt-1 text-base font-medium text-foreground">{product.name}</h3>
          <div className="mt-1 flex items-center gap-2">
            <p className="text-sm text-foreground">${product.price}</p>
            {product.originalPrice && (
              <p className="text-sm text-muted-foreground line-through">${product.originalPrice}</p>
            )}
          </div>
          <div className="mt-2 flex gap-1">
            {product.colors.map((color) => (
              <span
                key={color.name}
                className="h-4 w-4 rounded-full border border-border"
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
          </div>
        </div>
      </Link>
    </div>
  )
}
