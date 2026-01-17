"use client"

import type React from "react"

import { useState } from "react"
import { ArrowRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
    }
  }

  return (
    <section className="bg-secondary px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          <div className="max-w-xl text-center lg:text-left">
            <span className="text-xs uppercase tracking-widest text-muted-foreground">Comunidad</span>
            <h2 className="mt-2 text-3xl font-light tracking-tight text-foreground sm:text-4xl">
              Te acompañamos en el <span className="italic">camino</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Sin spam, sin presiones. Solo inspiración, reflexiones sobre el vestir consciente y novedades cuando
              tengamos algo que realmente valga la pena compartirte.
            </p>
          </div>
          <div className="w-full max-w-md">
            {submitted ? (
              <div className="flex items-center gap-3 rounded-none bg-primary/10 p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                  <Check className="h-5 w-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Bienvenido/a a la comunidad</p>
                  <p className="text-sm text-muted-foreground">Nos alegra tenerte acá.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:flex-row">
                <Input
                  type="email"
                  placeholder="Tu correo electrónico"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-14 flex-1 rounded-none border-foreground/20 bg-background px-6 text-foreground placeholder:text-muted-foreground focus-visible:ring-accent"
                />
                <Button
                  type="submit"
                  className="group h-14 rounded-none bg-primary px-8 text-sm uppercase tracking-widest text-primary-foreground hover:bg-primary/90"
                >
                  Sumate
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
