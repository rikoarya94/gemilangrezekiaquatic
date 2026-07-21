import { auth } from "@/lib/auth"
import { prisma } from "@/lib/db"
import { redirect } from "next/navigation"
import CheckoutButton from "./checkout-button"

export default async function CheckoutPage() {
  const session = await auth()
  if (!session?.user?.id) {
    redirect("/login?callbackUrl=/checkout")
  }

  // Ambil keranjang belanja dari database
  const cart = await prisma.cart.findUnique({
    where: { userId: session.user.id },
    include: {
      items: {
        include: {
          fish: {
            include: {
              images: {
                orderBy: { sortOrder: "asc" },
                take: 1
              }
            }
          }
        },
      },
    },
  })

  const cartItems = cart?.items || []
  const subtotal = cartItems.reduce((total, item) => total + (item.fish.price * item.quantity), 0)
  
  // To match apex design closely, we can add a flat quarantine/shipping fee if desired, 
  // but to prevent Xendit mismatch, we must ensure it matches backend calculation. 
  // Currently backend `checkoutCart` only sums item price * quantity. 
  // So we only display subtotal = total.
  const totalAmount = subtotal

  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen pt-32 pb-32 flex items-center justify-center bg-black text-white">
        <div className="flex flex-col items-center gap-6 text-center px-6">
          <span className="text-[10px] tracking-[0.35em] uppercase text-amber-200/80">No Reservation Pending</span>
          <h1 className="font-display text-4xl font-light">Your vault holds no specimens.</h1>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen pt-32 pb-32 bg-black text-white">
      <div className="max-w-350 mx-auto px-6 md:px-12">
        <div className="flex flex-col gap-4 mb-16">
          <div className="flex items-center gap-3">
            <span className="w-10 h-px bg-amber-300/40" />
            <span className="text-[10px] tracking-[0.35em] uppercase text-amber-200/80">
              Concierge Acquisition · Secure Reservation
            </span>
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-light leading-[1.05] tracking-tight">
            Confirm Your Reservation
          </h1>
          <p className="text-sm leading-relaxed font-light max-w-2xl text-white/55">
            Please review your requested specimens. Upon confirmation, our private concierge will generate a secure invoice for your acquisition.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-12 gap-12">
          {/* LEFT — Items Summary */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-10">
            <section className="flex flex-col gap-5">
              <div className="flex items-center gap-3 pb-3 border-b border-white/5">
                <span className="text-[10px] tracking-[0.35em] uppercase text-amber-200/80">Reserved Specimens</span>
              </div>
              
              <ul className="flex flex-col gap-5">
                {cartItems.map((item) => {
                  const currentPrice = item.fish.price
                  const featuredImage = item.fish.images[0]?.url || ""
                  const name = item.fish.name || item.fish.code
                  const code = item.fish.code

                  return (
                    <li key={item.id} className="flex gap-6 p-5 border border-white/[0.07] bg-zinc-950/40 backdrop-blur-xl group">
                      <div className="relative w-24 h-32 shrink-0 overflow-hidden border border-white/[0.07]">
                        {featuredImage ? (
                          <img src={featuredImage} alt={name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        ) : (
                          <div className="absolute inset-0 bg-zinc-900" />
                        )}
                        <span className="absolute top-2 left-2 px-2 py-1 bg-black/55 text-[8px] tracking-[0.3em] uppercase text-amber-200">
                          {code}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                        <div className="flex flex-col gap-1">
                          <span className="text-[9px] tracking-[0.3em] uppercase text-amber-200/80">
                            Certified Specimen
                          </span>
                          <span className="text-xl font-display leading-tight">{name}</span>
                        </div>
                        <div className="flex items-end justify-between text-[11px] text-white/55">
                          <span className="uppercase tracking-widest text-[9px]">Qty {item.quantity}</span>
                          <div className="flex flex-col items-end gap-1">
                            <span className="text-[9px] tracking-[0.3em] uppercase">Subtotal</span>
                            <span className="font-display text-lg font-light text-amber-200">
                              Rp {(currentPrice * item.quantity).toLocaleString("id-ID")}
                            </span>
                          </div>
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </section>
          </div>

          {/* RIGHT — Payment summary */}
          <aside className="lg:col-span-5 xl:col-span-4">
            <div className="sticky top-28 p-8 border bg-zinc-950/40 border-white/[0.07] backdrop-blur-2xl flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <span className="w-6 h-px bg-amber-300/40" />
                <span className="text-[10px] tracking-[0.35em] uppercase text-amber-200/80">
                  Transaction Summary
                </span>
              </div>
              
              <div className="flex flex-col gap-3 text-sm font-light">
                <div className="flex items-center justify-between">
                  <span className="text-xs tracking-wide text-white/55">Subtotal ({cartItems.length} items)</span>
                  <span className="text-xs">Rp {subtotal.toLocaleString("id-ID")}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs tracking-wide text-white/55">Transaction Fee</span>
                  <span className="text-xs text-amber-200/90">Complimentary</span>
                </div>
              </div>

              <div className="pt-5 border-t border-white/5 flex items-baseline justify-between">
                <span className="text-[10px] tracking-[0.3em] uppercase text-amber-200/80">Grand Total</span>
                <span className="font-display text-2xl font-light text-amber-200">
                  Rp {totalAmount.toLocaleString("id-ID")}
                </span>
              </div>

              <CheckoutButton />

              <div className="flex items-start gap-3 pt-4 border-t border-white/5">
                <div className="text-amber-200 mt-0.5 shrink-0 w-4 h-4 rounded-full border border-amber-200 flex items-center justify-center text-[8px]">✓</div>
                <p className="text-[11px] leading-relaxed font-light text-white/55">
                  All transactions are processed under encrypted concierge protocol. Xendit Invoice will be generated securely.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}
