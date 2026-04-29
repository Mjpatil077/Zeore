import Link from "next/link";
import { redirect } from "next/navigation";
import { CartSummary } from "@/components/cart-summary";
import { getSessionUser } from "@/lib/auth";

export default async function CartPage() {
  const user = await getSessionUser();

  if (!user) {
    redirect("/login?next=/cart");
  }

  return (
    <div className="page-shell space-y-6 py-8 sm:space-y-8 sm:py-10">
      <section className="grid gap-5 lg:grid-cols-[1fr_1fr]">
        <div className="surface-card p-6 sm:p-8 lg:p-10">
          <p className="kicker">Shopping Bag</p>
          <h1 className="headline mt-4 text-[2.3rem] sm:mt-5 sm:text-5xl">Your selected products</h1>
          <p className="mt-4 text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--text-soft)] sm:text-sm">REVIEW. EDIT. CHECKOUT.</p>
        </div>
        <div className="surface-card p-6 sm:p-8 lg:p-10">
          <p className="kicker">Need Help?</p>
          <p className="mt-4 text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--text-soft)] sm:text-sm">FAST DELIVERY. EASY RETURNS.</p>
        </div>
      </section>

      <CartSummary />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/new-arrivals" className="btn-light w-full sm:w-auto">
          Continue Shopping
        </Link>
        <Link href="/checkout" className="btn-dark w-full sm:w-auto">
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}
