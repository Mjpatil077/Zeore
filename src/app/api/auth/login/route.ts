import { NextResponse } from "next/server";
import { sanitizeUser, setSessionCookie, verifyUserCredentials } from "@/lib/auth";

export async function POST(request: Request) {
  const { email, password } = (await request.json()) as {
    email?: string;
    password?: string;
  };

  if (!email?.trim() || !password?.trim()) {
    return NextResponse.json(
      { error: "Please enter your email and password." },
      { status: 400 },
    );
  }

  const user = await verifyUserCredentials(email, password);

  if (!user) {
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }

  await setSessionCookie(user._id.toString());

  return NextResponse.json({ user: sanitizeUser(user) });
}
