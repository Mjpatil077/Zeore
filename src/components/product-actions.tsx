"use client";

import Link from "next/link";
import { useAuth } from "@/components/auth-provider";
import { AddToCartButton } from "@/components/add-to-cart-button";

export function ProductActions({ productId }: { productId: string }) {
  const { user } = useAuth();

  return (
    <div className="mt-7 flex flex-wrap items-center gap-3">
      <AddToCartButton productId={productId} />
      {user ? (
        <Link href="/cart" className="btn-light">
          View Cart
        </Link>
      ) : (
        <Link href="/login" className="btn-light">
          Need an account?
        </Link>
      )}
    </div>
  );
}
