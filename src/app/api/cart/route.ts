import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { getDatabase } from "@/lib/mongodb";

type CartItem = {
  productId: string;
  quantity: number;
};

type CartDocument = {
  userId: string;
  items: CartItem[];
  updatedAt: Date;
};

function sanitizeItems(items: unknown): CartItem[] {
  if (!Array.isArray(items)) {
    return [];
  }

  return items.flatMap((item) => {
    const entry = item as { productId?: unknown; quantity?: unknown };

    if (
      !item ||
      typeof item !== "object" ||
      typeof entry.productId !== "string" ||
      typeof entry.quantity !== "number"
    ) {
      return [];
    }

    const quantity = Math.max(0, Math.floor(entry.quantity));
    return quantity > 0 ? [{ productId: entry.productId, quantity }] : [];
  });
}

async function getCartCollection() {
  const db = await getDatabase();
  return db.collection<CartDocument>("carts");
}

export async function GET() {
  const user = await getSessionUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const carts = await getCartCollection();
  const cart = await carts.findOne({ userId: user.id });
  return NextResponse.json({ items: cart?.items ?? [] });
}

export async function PUT(request: Request) {
  const user = await getSessionUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as { items?: unknown };
  const items = sanitizeItems(body.items);
  const carts = await getCartCollection();

  await carts.updateOne(
    { userId: user.id },
    {
      $set: {
        userId: user.id,
        items,
        updatedAt: new Date(),
      },
    },
    { upsert: true },
  );

  return NextResponse.json({ items });
}
