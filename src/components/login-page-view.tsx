"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/components/auth-provider";

export function LoginPageView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { refreshSession } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const rawNextPath = searchParams.get("next");
  const nextPath = rawNextPath && rawNextPath.startsWith("/") ? rawNextPath : "/";

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    setLoading(true);
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ email, password }),
    });
    setLoading(false);

    const data = (await response.json()) as { error?: string };

    if (!response.ok) {
      setError(data.error ?? "Unable to sign in right now.");
      return;
    }

    await refreshSession();
    router.push(nextPath);
    router.refresh();
  }

  return (
    <div className="page-shell grid gap-6 py-8 lg:grid-cols-[0.9fr_1.1fr] lg:py-10">
      <section className="surface-card relative overflow-hidden p-6 sm:p-8 lg:p-10">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[linear-gradient(135deg,rgba(214,18,47,0.14),transparent_72%)]" />
        <p className="kicker relative">Welcome Back</p>
        <h1 className="headline relative mt-4 text-[2.35rem] sm:text-5xl">Sign in to Zeore</h1>
        <p className="relative mt-4 text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--text-soft)] sm:text-sm">
          FASTER CHECKOUT. QUICK TRACKING.
        </p>
        <div className="relative mt-8 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-[var(--surface-soft)] p-4">
            <p className="kicker">Perk</p>
            <p className="mt-2 text-sm font-semibold uppercase tracking-[0.08em]">Saved cart</p>
          </div>
          <div className="rounded-2xl bg-[var(--surface-soft)] p-4">
            <p className="kicker">Access</p>
            <p className="mt-2 text-sm font-semibold uppercase tracking-[0.08em]">Faster orders</p>
          </div>
        </div>
      </section>

      <section className="surface-card p-6 sm:p-8 lg:p-10">
        <form className="grid gap-4" onSubmit={handleLogin}>
          <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.16em]">
            Email
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              className="rounded-xl border border-[var(--line)] bg-white px-4 py-3 text-sm outline-none"
            />
          </label>
          <label className="grid gap-2 text-xs font-bold uppercase tracking-[0.16em]">
            Password
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              className="rounded-xl border border-[var(--line)] bg-white px-4 py-3 text-sm outline-none"
            />
          </label>
          <button type="submit" className="btn-dark mt-3 w-full sm:w-auto" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
          {error ? <p className="text-sm text-red-700">{error}</p> : null}
        </form>
        <p className="mt-5 text-sm text-[var(--text-soft)]">
          New to Zeore?{" "}
          <Link
            href={`/signup${nextPath !== "/" ? `?next=${encodeURIComponent(nextPath)}` : ""}`}
            className="font-bold text-[var(--text)]"
          >
            Create your account
          </Link>
        </p>
      </section>
    </div>
  );
}
