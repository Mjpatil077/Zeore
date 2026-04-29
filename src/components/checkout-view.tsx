"use client";

import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { formatPrice } from "@/lib/catalog";

export function CheckoutView() {
  const { subtotal, itemCount, clearCart } = useCart();

  return (
    <div className="page-shell grid gap-6 py-8 lg:grid-cols-[1.05fr_0.95fr] lg:py-10">
      <section className="surface-card p-6 sm:p-8 lg:p-10">
        <p className="kicker">Checkout</p>
        <h1 className="headline mt-4 text-[2.3rem] sm:text-5xl">Complete your order</h1>
        <div className="mt-6 rounded-2xl border border-red-300 bg-red-50 p-4">
          <p className="text-sm font-semibold uppercase tracking-[0.1em] text-red-700">
            Server Error
          </p>
          <p className="mt-2 text-sm text-red-700">
            Stripe server error. We are unable to process payments right now.
          </p>
        </div>
        <form className="mt-7 grid gap-4 sm:mt-8">
          <input
            placeholder="Full name"
            className="rounded-xl border border-[var(--line)] bg-white px-4 py-3 text-sm outline-none"
          />
          <input
            placeholder="Email address"
            className="rounded-xl border border-[var(--line)] bg-white px-4 py-3 text-sm outline-none"
          />
          <input
            placeholder="Shipping address"
            className="rounded-xl border border-[var(--line)] bg-white px-4 py-3 text-sm outline-none"
          />
          <div className="grid gap-4 md:grid-cols-2">
            <input
              placeholder="City"
              className="rounded-xl border border-[var(--line)] bg-white px-4 py-3 text-sm outline-none"
            />
            <input
              placeholder="Postal code"
              className="rounded-xl border border-[var(--line)] bg-white px-4 py-3 text-sm outline-none"
            />
          </div>
          <button type="button" onClick={clearCart} className="btn-dark mt-2 w-full sm:w-auto">
            Place Order
          </button>
        </form>
      </section>

      <aside className="surface-card h-fit p-5 sm:p-8">
        <p className="kicker">Order Summary</p>
        <div className="mt-6 space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <span>Items</span>
            <span>{itemCount}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Total</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
        </div>
        <p className="mt-8 text-sm font-extrabold uppercase tracking-[0.14em] text-[var(--text-soft)]">
          SECURE PAYMENT. FAST DELIVERY.
        </p>
        <Link href="/cart" className="btn-light mt-6 w-full sm:w-auto">
          Return To Cart
        </Link>
      </aside>
    </div>
  );
}
