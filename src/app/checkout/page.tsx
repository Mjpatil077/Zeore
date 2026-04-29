import { redirect } from "next/navigation";
import { CheckoutView } from "@/components/checkout-view";
import { getSessionUser } from "@/lib/auth";

export default async function CheckoutPage() {
  const user = await getSessionUser();

  if (!user) {
    redirect("/login?next=/checkout");
  }

  return <CheckoutView />;
}
