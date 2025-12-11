"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, Phone, AlertCircle } from "lucide-react"

interface OrangeMoneyCheckoutProps {
  amount: number
  donationType: "one-time" | "recurring"
  email: string
  name?: string
  message?: string
}

export function OrangeMoneyCheckout({ amount, donationType, email, name, message }: OrangeMoneyCheckoutProps) {
  const [phoneNumber, setPhoneNumber] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      if (!phoneNumber.match(/^(\+?232)?[0-9]{8}$/)) {
        throw new Error("Please enter a valid Sierra Leone phone number (e.g., 76XXXXXX or +232 76XXXXXX)")
      }

      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // TODO: Implement actual Orange Money API call here
      // const response = await fetch('/api/donations/orange-money', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({
      //     amount,
      //     phoneNumber,
      //     donationType,
      //     email,
      //     name,
      //     message,
      //   }),
      // })
      //
      // if (!response.ok) {
      //   throw new Error('Payment failed. Please try again.')
      // }

      setSuccess(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Payment failed. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="text-center py-8">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
          <Phone className="h-8 w-8 text-primary" />
        </div>
        <h3 className="font-serif text-xl font-bold mb-2">Payment Request Sent!</h3>
        <p className="text-muted-foreground mb-4">
          Please check your phone for the Orange Money payment prompt and confirm the transaction.
        </p>
        <p className="text-sm text-muted-foreground">
          A confirmation will be sent to <strong>{email}</strong> once the payment is complete.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Alert className="bg-orange-50 border-orange-200">
        <AlertCircle className="h-4 w-4 text-orange-600" />
        <AlertDescription className="text-orange-800">
          Orange Money integration coming soon. Enter your phone number to receive a payment prompt.
        </AlertDescription>
      </Alert>

      <div className="p-4 rounded-lg bg-secondary/50 text-center">
        <p className="text-sm text-muted-foreground mb-1">Amount to pay</p>
        <p className="text-3xl font-bold text-primary">{amount.toLocaleString()} SLE</p>
        <p className="text-xs text-muted-foreground mt-1">
          {donationType === "recurring" ? "Monthly donation" : "One-time donation"}
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Orange Money Phone Number *</Label>
        <div className="relative">
          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="phone"
            type="tel"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            placeholder="+232 XX XXX XXX"
            className="pl-10"
            required
          />
        </div>
        <p className="text-xs text-muted-foreground">Enter the phone number linked to your Orange Money account</p>
      </div>

      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Button
        type="submit"
        size="lg"
        className="w-full bg-orange-500 hover:bg-orange-600"
        disabled={loading || !phoneNumber}
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Processing...
          </>
        ) : (
          <>
            <Phone className="mr-2 h-4 w-4" />
            Pay with Orange Money
          </>
        )}
      </Button>

      <p className="text-center text-xs text-muted-foreground">
        You will receive a prompt on your phone to confirm the payment.
      </p>
    </form>
  )
}
