"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Menu, ShoppingBag, Search, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { AnnouncementBar } from "@/components/announcement-bar"
import { useCart } from "@/lib/cart"
import { Input } from "@/components/ui/input"

const leftNav = [
  { name: "Inicio", href: "/" },
  { name: "Colecciones", href: "/colecciones" },
]

const rightNav = [
  { name: "Novedades", href: "/novedades" },
  { name: "Nosotros", href: "/nosotros" },
]

export function Header() {
  const { itemCount } = useCart()
  const router = useRouter()
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      router.push(`/buscar?q=${encodeURIComponent(searchQuery.trim())}`)
      setSearchOpen(false)
      setSearchQuery("")
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <AnnouncementBar />

      <nav className="relative mx-auto flex h-16 max-w-7xl items-center px-4 sm:px-6 lg:h-20 lg:px-8">
        {/* Mobile: Menu Left */}
        <div className="flex flex-1 items-center lg:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-foreground">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Abrir menú</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] bg-background">
              <div className="flex flex-col gap-6 pt-6">
                {[...leftNav, ...rightNav].map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-lg font-medium tracking-wide text-foreground transition-colors hover:text-accent"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Desktop: Left Nav */}
        <div className="hidden flex-1 items-center justify-end gap-x-8 pr-12 lg:flex">
          {leftNav.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium uppercase tracking-widest text-foreground transition-colors hover:text-accent"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Logo Center */}
        <Link href="/" className="absolute left-1/2 z-10 -translate-x-1/2 lg:static lg:translate-x-0">
          <Image
            src="/images/logo-habitar-el-estilo.png"
            alt="Habitar el Estilo"
            width={200}
            height={70}
            className="h-10 w-auto sm:h-12 lg:h-14"
            priority
          />
        </Link>

        {/* Desktop: Right Nav */}
        <div className="hidden flex-1 items-center justify-start gap-x-8 pl-12 lg:flex">
          {rightNav.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium uppercase tracking-widest text-foreground transition-colors hover:text-accent"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex flex-1 items-center justify-end gap-1 sm:gap-2 lg:absolute lg:right-4 lg:flex-none xl:right-8">
          <Button variant="ghost" size="icon" className="text-foreground" onClick={() => setSearchOpen(true)}>
            <Search className="h-5 w-5" />
            <span className="sr-only">Buscar</span>
          </Button>
          <Link href="/carrito">
            <Button variant="ghost" size="icon" className="relative text-foreground">
              <ShoppingBag className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                  {itemCount}
                </span>
              )}
              <span className="sr-only">Carrito</span>
            </Button>
          </Link>
        </div>
      </nav>

      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-background">
          <div className="mx-auto flex h-full max-w-3xl flex-col px-4">
            <div className="flex h-16 items-center justify-end lg:h-20">
              <Button variant="ghost" size="icon" onClick={() => setSearchOpen(false)} className="text-foreground">
                <X className="h-5 w-5" />
                <span className="sr-only">Cerrar</span>
              </Button>
            </div>
            <div className="flex flex-1 flex-col items-center justify-center pb-32">
              <form onSubmit={handleSearch} className="w-full">
                <div className="relative">
                  <Search className="absolute left-0 top-1/2 h-6 w-6 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="¿Qué estás buscando?"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    autoFocus
                    className="h-16 border-0 border-b border-border bg-transparent pl-10 text-2xl font-light placeholder:text-muted-foreground focus-visible:ring-0 sm:text-3xl"
                  />
                </div>
              </form>
              <p className="mt-6 text-sm text-muted-foreground">Presioná Enter para buscar</p>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
