"use client"

import { useTransition } from "react"
import { checkoutCart } from "@/app/actions/payment"

import { Lock, ArrowRight } from "lucide-react"

export default function CheckoutButton() {
  const [isPending, startTransition] = useTransition()

  const handleCheckout = () => {
    startTransition(async () => {
      const res = await checkoutCart()
      if (res.url) {
        window.location.href = res.url
      } else if (res.error) {
        alert(res.error)
      }
    })
  }

  return (
    <button
      onClick={handleCheckout}
      disabled={isPending}
      className={`group relative w-full overflow-hidden h-14 border flex items-center justify-center gap-3 text-[11px] tracking-[0.3em] uppercase transition-all duration-500 border-amber-300/40 bg-amber-300/4 text-amber-100 hover:bg-amber-300/8 ${
        isPending ? "opacity-60 cursor-wait" : ""
      }`}
    >
      <Lock size={13} strokeWidth={1.2} />
      {isPending ? "Securing Reservation…" : "Place Secure Reservation"}
      <ArrowRight size={14} strokeWidth={1.2} className="transition-transform group-hover:translate-x-1" />
    </button>
  )
}
