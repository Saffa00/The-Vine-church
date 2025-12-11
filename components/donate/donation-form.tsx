"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import { StripeCheckout } from "./stripe-checkout"
import { OrangeMoneyCheckout } from "./orange-money-checkout"
import { ArrowLeft, CreditCard, Phone } from "lucide-react"

const presetAmounts = [
  { id: "donation-25", amount: 25 },
  { id: "donation-50", amount: 50 },
  { id: "donation-100", amount: 100 },
  { id: "donation-250", amount: 250 },
  { id: "donation-500", amount: 500 },
  { id: "donation-1000", amount: 1000 },
]

const presetAmountsSLE = [
  { id: "donation-50000", amount: 50000 },
  { id: "donation-100000", amount: 100000 },
  { id: "donation-250000", amount: 250000 },
  { id: "donation-500000", amount: 500000 },
  { id: "donation-1000000", amount: 1000000 },
  { id: "donation-2500000", amount: 2500000 },
]

export function DonationForm() {
  const [donationType, setDonationType] = useState<"one-time" | "recurring">("one-time")
  const [paymentMethod, setPaymentMethod] = useState<"card" | "orange-money">("card")
  const [selectedPreset, setSelectedPreset] = useState<{ id: string; amount: number } | null>(null)
  const [customAmount, setCustomAmount] = useState("")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [showCheckout, setShowCheckout] = useState(false)

  const currentPresets = paymentMethod === "orange-money" ? presetAmountsSLE : presetAmounts
  const currencySymbol = paymentMethod === "orange-money" ? "SLE" : "$"

  const selectedAmount = customAmount ? Number(customAmount) : selectedPreset?.amount || 0
  const productId = customAmount ? `donation-custom-${Number(customAmount) * 100}` : selectedPreset?.id || ""

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedAmount || !email) return
    setShowCheckout(true)
  }

  const handleBack = () => {
    setShowCheckout(false)
  }

  const handlePaymentMethodChange = (method: string) => {
    setPaymentMethod(method as "card" | "orange-money")
    setSelectedPreset(null)
    setCustomAmount("")
  }

  if (showCheckout) {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={handleBack}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <CardTitle className="font-serif text-2xl">Complete Your Donation</CardTitle>
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            Donating {currencySymbol === "$" ? `$${selectedAmount}` : `${selectedAmount.toLocaleString()} SLE`}{" "}
            {donationType === "recurring" ? "monthly" : "one-time"}
          </p>
        </CardHeader>
        <CardContent>
          {paymentMethod === "card" ? (
            <StripeCheckout
              productId={productId}
              customAmountCents={customAmount ? Number(customAmount) * 100 : undefined}
              donationType={donationType}
              email={email}
              name={name}
              message={message}
            />
          ) : (
            <OrangeMoneyCheckout
              amount={selectedAmount}
              donationType={donationType}
              email={email}
              name={name}
              message={message}
            />
          )}
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-serif text-2xl">Make a Donation</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleProceedToPayment} className="space-y-6">
          <div className="space-y-3">
            <Label>Payment Method</Label>
            <Tabs value={paymentMethod} onValueChange={handlePaymentMethodChange} className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="card" className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4" />
                  Card (USD)
                </TabsTrigger>
                <TabsTrigger value="orange-money" className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  Orange Money (SLE)
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* Donation Type */}
          <div className="space-y-3">
            <Label>Donation Type</Label>
            <RadioGroup
              value={donationType}
              onValueChange={(value) => setDonationType(value as "one-time" | "recurring")}
              className="flex gap-4"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="one-time" id="one-time" />
                <Label htmlFor="one-time" className="font-normal cursor-pointer">
                  One-time
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="recurring" id="recurring" />
                <Label htmlFor="recurring" className="font-normal cursor-pointer">
                  Monthly
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Amount Selection - Updated to use dynamic presets */}
          <div className="space-y-3">
            <Label>Select Amount ({paymentMethod === "orange-money" ? "SLE" : "USD"})</Label>
            <div className="grid grid-cols-3 gap-3">
              {currentPresets.map((preset) => (
                <Button
                  key={preset.id}
                  type="button"
                  variant={selectedPreset?.id === preset.id && !customAmount ? "default" : "outline"}
                  className={cn(
                    "h-12",
                    selectedPreset?.id === preset.id && !customAmount && "ring-2 ring-primary ring-offset-2",
                  )}
                  onClick={() => {
                    setSelectedPreset(preset)
                    setCustomAmount("")
                  }}
                >
                  {paymentMethod === "orange-money" ? `${preset.amount.toLocaleString()}` : `$${preset.amount}`}
                </Button>
              ))}
            </div>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                {paymentMethod === "orange-money" ? "SLE" : "$"}
              </span>
              <Input
                type="number"
                placeholder="Custom amount"
                value={customAmount}
                onChange={(e) => {
                  setCustomAmount(e.target.value)
                  setSelectedPreset(null)
                }}
                className={paymentMethod === "orange-money" ? "pl-12" : "pl-7"}
                min="1"
                max={paymentMethod === "orange-money" ? "50000000" : "50000"}
              />
            </div>
          </div>

          {/* Contact Info */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Name (optional)</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
              />
            </div>
          </div>

          {/* Message */}
          <div className="space-y-2">
            <Label htmlFor="message">Message (optional)</Label>
            <Textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Any special instructions or dedication..."
              rows={3}
            />
          </div>

          {/* Submit - Updated button text to show correct currency */}
          <Button type="submit" size="lg" className="w-full" disabled={!selectedAmount || !email}>
            {`Proceed to Donate ${
              selectedAmount
                ? paymentMethod === "orange-money"
                  ? `${selectedAmount.toLocaleString()} SLE`
                  : `$${selectedAmount}`
                : ""
            } ${donationType === "recurring" ? "Monthly" : ""}`}
          </Button>

          <p className="text-center text-xs text-muted-foreground">
            {paymentMethod === "card"
              ? "Your donation is secure and encrypted. You will complete payment via Stripe's secure checkout."
              : "You will receive a payment prompt on your Orange Money registered phone number."}
          </p>
        </form>
      </CardContent>
    </Card>
  )
}
