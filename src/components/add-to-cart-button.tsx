"use client";

import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/components/auth-provider";
import { useCart } from "@/components/cart-provider";

export function AddToCartButton({ productId }: { productId: string }) {
  const { addItem } = useCart();
  const { user, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  function handleClick() {
    if (loading) {
      return;
    }

    if (!user) {
      router.push(`/login?next=${encodeURIComponent(pathname || "/cart")}`);
      return;
    }

    addItem(productId);
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="btn-dark px-5 py-3 text-xs"
      disabled={loading}
    >
      {user ? "Add To Cart" : "Sign In To Add"}
    </button>
  );
}
