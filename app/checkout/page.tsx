"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowLeft, CreditCard, Truck, ChevronDown, ChevronUp, Lock } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useCart } from "@/lib/cart"

export default function CheckoutPage() {
  const router = useRouter()
  const { items, total, clearCart, itemCount } = useCart()
  const [step, setStep] = useState<"shipping" | "payment">("shipping")
  const [showOrderSummary, setShowOrderSummary] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)

  const [shippingData, setShippingData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    phone: "",
    address: "",
    apartment: "",
    city: "",
    province: "",
    postalCode: "",
    shippingMethod: "standard",
  })

  const [paymentData, setPaymentData] = useState({
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  })

  const shippingCost = total >= 10000 ? 0 : shippingData.shippingMethod === "express" ? 2500 : 1500
  const finalTotal = total + shippingCost

  if (items.length === 0) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="flex min-h-[60vh] items-center justify-center px-4">
          <div className="text-center">
            <h1 className="font-serif text-2xl font-light text-foreground">No hay productos en tu carrito</h1>
            <Link href="/colecciones/ella">
              <Button className="mt-6 rounded-none bg-primary px-8 py-6 text-primary-foreground hover:bg-primary/90">
                Explorar colección
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setStep("payment")
  }

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))
    clearCart()
    router.push("/checkout/confirmacion")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Minimal Header */}
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/carrito" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent">
            <ArrowLeft className="h-4 w-4" />
            Volver al carrito
          </Link>
          <Link href="/" className="font-serif text-xl text-foreground">
            Habitar el Estilo
          </Link>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Lock className="h-4 w-4" />
            Pago seguro
          </div>
        </div>
      </header>

      <main className="px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
            {/* Form Section */}
            <div className="order-2 lg:order-1">
              {/* Progress Steps */}
              <div className="mb-8 flex items-center gap-4">
                <button
                  onClick={() => setStep("shipping")}
                  className={`flex items-center gap-2 text-sm ${step === "shipping" ? "text-foreground" : "text-muted-foreground"}`}
                >
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${step === "shipping" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
                  >
                    1
                  </span>
                  Envío
                </button>
                <div className="h-px flex-1 bg-border" />
                <span
                  className={`flex items-center gap-2 text-sm ${step === "payment" ? "text-foreground" : "text-muted-foreground"}`}
                >
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${step === "payment" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
                  >
                    2
                  </span>
                  Pago
                </span>
              </div>

              {step === "shipping" && (
                <form onSubmit={handleShippingSubmit} className="space-y-8">
                  {/* Contact Info */}
                  <div>
                    <h2 className="text-lg font-medium text-foreground">Información de contacto</h2>
                    <div className="mt-4 space-y-4">
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          required
                          value={shippingData.email}
                          onChange={(e) => setShippingData({ ...shippingData, email: e.target.value })}
                          className="mt-1 rounded-none"
                          placeholder="tu@email.com"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Teléfono</Label>
                        <Input
                          id="phone"
                          type="tel"
                          required
                          value={shippingData.phone}
                          onChange={(e) => setShippingData({ ...shippingData, phone: e.target.value })}
                          className="mt-1 rounded-none"
                          placeholder="+54 11 1234-5678"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Shipping Address */}
                  <div>
                    <h2 className="text-lg font-medium text-foreground">Dirección de envío</h2>
                    <div className="mt-4 space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <Label htmlFor="firstName">Nombre</Label>
                          <Input
                            id="firstName"
                            required
                            value={shippingData.firstName}
                            onChange={(e) => setShippingData({ ...shippingData, firstName: e.target.value })}
                            className="mt-1 rounded-none"
                          />
                        </div>
                        <div>
                          <Label htmlFor="lastName">Apellido</Label>
                          <Input
                            id="lastName"
                            required
                            value={shippingData.lastName}
                            onChange={(e) => setShippingData({ ...shippingData, lastName: e.target.value })}
                            className="mt-1 rounded-none"
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="address">Dirección</Label>
                        <Input
                          id="address"
                          required
                          value={shippingData.address}
                          onChange={(e) => setShippingData({ ...shippingData, address: e.target.value })}
                          className="mt-1 rounded-none"
                          placeholder="Calle y número"
                        />
                      </div>
                      <div>
                        <Label htmlFor="apartment">Piso / Departamento (opcional)</Label>
                        <Input
                          id="apartment"
                          value={shippingData.apartment}
                          onChange={(e) => setShippingData({ ...shippingData, apartment: e.target.value })}
                          className="mt-1 rounded-none"
                          placeholder="Ej: 4to A"
                        />
                      </div>
                      <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                          <Label htmlFor="city">Ciudad</Label>
                          <Input
                            id="city"
                            required
                            value={shippingData.city}
                            onChange={(e) => setShippingData({ ...shippingData, city: e.target.value })}
                            className="mt-1 rounded-none"
                          />
                        </div>
                        <div>
                          <Label htmlFor="province">Provincia</Label>
                          <Input
                            id="province"
                            required
                            value={shippingData.province}
                            onChange={(e) => setShippingData({ ...shippingData, province: e.target.value })}
                            className="mt-1 rounded-none"
                          />
                        </div>
                        <div>
                          <Label htmlFor="postalCode">Código postal</Label>
                          <Input
                            id="postalCode"
                            required
                            value={shippingData.postalCode}
                            onChange={(e) => setShippingData({ ...shippingData, postalCode: e.target.value })}
                            className="mt-1 rounded-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Shipping Method */}
                  <div>
                    <h2 className="text-lg font-medium text-foreground">Método de envío</h2>
                    <RadioGroup
                      value={shippingData.shippingMethod}
                      onValueChange={(value) => setShippingData({ ...shippingData, shippingMethod: value })}
                      className="mt-4 space-y-3"
                    >
                      <label
                        className={`flex cursor-pointer items-center justify-between border p-4 transition-colors ${shippingData.shippingMethod === "standard" ? "border-foreground" : "border-border"}`}
                      >
                        <div className="flex items-center gap-3">
                          <RadioGroupItem value="standard" id="standard" />
                          <div>
                            <span className="text-sm font-medium text-foreground">Envío estándar</span>
                            <p className="text-xs text-muted-foreground">3-5 días hábiles</p>
                          </div>
                        </div>
                        <span className="text-sm text-foreground">{total >= 10000 ? "Gratis" : "$1.500"}</span>
                      </label>
                      <label
                        className={`flex cursor-pointer items-center justify-between border p-4 transition-colors ${shippingData.shippingMethod === "express" ? "border-foreground" : "border-border"}`}
                      >
                        <div className="flex items-center gap-3">
                          <RadioGroupItem value="express" id="express" />
                          <div>
                            <span className="text-sm font-medium text-foreground">Envío express</span>
                            <p className="text-xs text-muted-foreground">1-2 días hábiles</p>
                          </div>
                        </div>
                        <span className="text-sm text-foreground">{total >= 10000 ? "Gratis" : "$2.500"}</span>
                      </label>
                    </RadioGroup>
                  </div>

                  <Button
                    type="submit"
                    className="w-full h-14 rounded-none bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Continuar al pago
                  </Button>
                </form>
              )}

              {step === "payment" && (
                <form onSubmit={handlePaymentSubmit} className="space-y-8">
                  {/* Shipping Summary */}
                  <div className="bg-secondary p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Truck className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="text-sm text-foreground">
                            {shippingData.address}, {shippingData.city}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {shippingData.firstName} {shippingData.lastName}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setStep("shipping")}
                        className="text-xs text-muted-foreground underline hover:text-accent"
                      >
                        Cambiar
                      </button>
                    </div>
                  </div>

                  {/* Payment Info */}
                  <div>
                    <h2 className="text-lg font-medium text-foreground">Información de pago</h2>
                    <div className="mt-4 space-y-4">
                      <div>
                        <Label htmlFor="cardNumber">Número de tarjeta</Label>
                        <div className="relative mt-1">
                          <Input
                            id="cardNumber"
                            required
                            value={paymentData.cardNumber}
                            onChange={(e) => setPaymentData({ ...paymentData, cardNumber: e.target.value })}
                            className="rounded-none pr-12"
                            placeholder="1234 5678 9012 3456"
                          />
                          <CreditCard className="absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="cardName">Nombre en la tarjeta</Label>
                        <Input
                          id="cardName"
                          required
                          value={paymentData.cardName}
                          onChange={(e) => setPaymentData({ ...paymentData, cardName: e.target.value })}
                          className="mt-1 rounded-none"
                          placeholder="Como aparece en la tarjeta"
                        />
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <Label htmlFor="expiry">Fecha de vencimiento</Label>
                          <Input
                            id="expiry"
                            required
                            value={paymentData.expiry}
                            onChange={(e) => setPaymentData({ ...paymentData, expiry: e.target.value })}
                            className="mt-1 rounded-none"
                            placeholder="MM/AA"
                          />
                        </div>
                        <div>
                          <Label htmlFor="cvv">CVV</Label>
                          <Input
                            id="cvv"
                            required
                            value={paymentData.cvv}
                            onChange={(e) => setPaymentData({ ...paymentData, cvv: e.target.value })}
                            className="mt-1 rounded-none"
                            placeholder="123"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full h-14 rounded-none bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                  >
                    {isProcessing ? "Procesando..." : `Pagar $${finalTotal.toLocaleString()}`}
                  </Button>

                  <p className="text-center text-xs text-muted-foreground">
                    Al completar tu compra, aceptás nuestros términos y condiciones y política de privacidad.
                  </p>
                </form>
              )}
            </div>

            {/* Order Summary */}
            <div className="order-1 lg:order-2">
              {/* Mobile Toggle */}
              <button
                onClick={() => setShowOrderSummary(!showOrderSummary)}
                className="flex w-full items-center justify-between border-b border-t border-border bg-secondary p-4 lg:hidden"
              >
                <span className="flex items-center gap-2 text-sm text-foreground">
                  {showOrderSummary ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  {showOrderSummary ? "Ocultar" : "Mostrar"} resumen del pedido
                </span>
                <span className="text-sm font-medium text-foreground">${finalTotal.toLocaleString()}</span>
              </button>

              <div className={`bg-secondary p-6 sm:p-8 ${showOrderSummary ? "block" : "hidden"} lg:block`}>
                <h2 className="text-lg font-medium text-foreground">Resumen del pedido</h2>

                {/* Items */}
                <div className="mt-6 space-y-4">
                  {items.map((item) => (
                    <div key={`${item.product.id}-${item.size}-${item.color}`} className="flex gap-4">
                      <div className="relative h-20 w-16 flex-shrink-0 overflow-hidden bg-muted">
                        <img
                          src={item.product.image || "/placeholder.svg"}
                          alt={item.product.name}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-foreground text-xs text-background">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col justify-center">
                        <p className="text-sm font-medium text-foreground">{item.product.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {item.color} / {item.size}
                        </p>
                      </div>
                      <p className="text-sm text-foreground">${item.product.price * item.quantity}</p>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="mt-6 space-y-3 border-t border-border pt-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal ({itemCount} artículos)</span>
                    <span className="text-foreground">${total.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Envío</span>
                    <span className="text-foreground">
                      {shippingCost === 0 ? "Gratis" : `$${shippingCost.toLocaleString()}`}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-border pt-3">
                    <span className="text-base font-medium text-foreground">Total</span>
                    <span className="text-base font-medium text-foreground">${finalTotal.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
