import { NextResponse } from "next/server";
import { MongoServerError } from "mongodb";
import {
  createUser,
  ensureUserIndexes,
  sanitizeUser,
  setSessionCookie,
} from "@/lib/auth";

export async function POST(request: Request) {
  const { fullName, email, password } = (await request.json()) as {
    fullName?: string;
    email?: string;
    password?: string;
  };

  if (!fullName?.trim() || !email?.trim() || !password?.trim()) {
    return NextResponse.json(
      { error: "Please fill in your name, email, and password." },
      { status: 400 },
    );
  }

  if (password.trim().length < 6) {
    return NextResponse.json(
      { error: "Password must be at least 6 characters." },
      { status: 400 },
    );
  }

  try {
    await ensureUserIndexes();
    const user = await createUser({ fullName, email, password });
    await setSessionCookie(user._id.toString());

    return NextResponse.json({ user: sanitizeUser(user) }, { status: 201 });
  } catch (error) {
    if (error instanceof MongoServerError && error.code === 11000) {
      return NextResponse.json(
        { error: "An account already exists with this email." },
        { status: 409 },
      );
    }

    return NextResponse.json(
      { error: "Unable to create your account right now." },
      { status: 500 },
    );
  }
}
