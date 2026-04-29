"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth-provider";
import { useCart } from "@/components/cart-provider";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/new-arrivals", label: "New Arrivals" },
  { href: "/men", label: "Men" },
  { href: "/women", label: "Women" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { itemCount } = useCart();
  const { user, loading, logout } = useAuth();

  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  async function handleLogout() {
    await logout();
    setMobileMenuOpen(false);
    router.refresh();
    router.push("/");
  }

  const cartLabel = itemCount > 0 ? `Cart (${itemCount})` : "Cart";

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[rgba(244,244,242,0.95)] backdrop-blur">
        <div className="page-shell flex items-center justify-between gap-3 py-4 md:gap-5 md:py-5">
          <Link
            href="/"
            className="shrink-0 text-3xl font-extrabold tracking-[0.08em] text-[var(--brand)] md:text-4xl"
          >
            ZEORE
          </Link>
          <nav className="hidden min-w-max items-center gap-5 lg:flex">
            {navItems.map((item) => {
              const isActive =
                item.href === "/" ? pathname === item.href : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm uppercase tracking-[0.18em] transition-colors ${
                    isActive ? "text-[var(--text)] font-bold" : "text-[var(--text-soft)]"
                  } hover:text-[var(--text)]`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="ml-auto hidden min-w-max items-center gap-3 lg:flex">
            {!loading && !user ? (
              <Link href="/login" className="btn-light px-4 py-2 text-xs">
                Sign In
              </Link>
            ) : null}
            {user ? (
              <>
                <Link href="/cart" className="btn-dark px-4 py-2 text-xs">
                  <span suppressHydrationWarning>{cartLabel}</span>
                </Link>
                <button type="button" onClick={handleLogout} className="btn-light px-4 py-2 text-xs">
                  Sign Out
                </button>
              </>
            ) : null}
          </div>
          <div className="ml-auto flex items-center gap-2 lg:hidden">
            {user ? (
              <Link href="/cart" className="btn-dark w-auto px-3 py-2 text-[11px]">
                <span suppressHydrationWarning>{cartLabel}</span>
              </Link>
            ) : null}
            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((current) => !current)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-white text-[var(--text)]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu — rendered OUTSIDE header to avoid backdrop-blur stacking context */}
      {mobileMenuOpen ? (
        <>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden"
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 9998,
              background: "rgba(0,0,0,0.3)",
              border: "none",
              cursor: "default",
            }}
          />
          <div
            className="lg:hidden"
            style={{
              position: "fixed",
              right: 0,
              top: 0,
              zIndex: 9999,
              display: "flex",
              flexDirection: "column",
              height: "100%",
              width: "82vw",
              maxWidth: "360px",
              minWidth: "220px",
              background: "#ffffff",
              borderLeft: "1px solid #ecebe7",
              boxShadow: "-8px 0 30px rgba(0,0,0,0.10)",
              padding: "1.5rem 1.25rem",
              animation: "slideInRight 280ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "2rem" }}>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  border: "1px solid #ecebe7",
                  background: "#ffffff",
                  cursor: "pointer",
                  transition: "all 180ms ease",
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M6 6L18 18M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <nav style={{ display: "grid", gap: "4px" }}>
              {navItems.map((item) => {
                const isActive =
                  item.href === "/" ? pathname === item.href : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    style={{
                      display: "block",
                      padding: "0.65rem 0.85rem",
                      borderRadius: "0.6rem",
                      fontSize: "0.8rem",
                      fontWeight: isActive ? 700 : 500,
                      textTransform: "uppercase",
                      letterSpacing: "0.14em",
                      color: isActive ? "#d6122f" : "#8b8b83",
                      background: isActive ? "rgba(214,18,47,0.06)" : "transparent",
                      borderLeft: isActive ? "3px solid #d6122f" : "3px solid transparent",
                      transition: "all 180ms ease",
                    }}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {!loading && !user ? (
              <div style={{ marginTop: "auto", display: "grid", gap: "8px", paddingTop: "1.5rem" }}>
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-dark"
                  style={{ width: "100%", fontSize: "0.72rem", padding: "0.7rem 1rem" }}
                >
                  Sign In
                </Link>
                <p className="text-center text-[11px] uppercase tracking-[0.16em] text-[var(--text-soft)]">
                  No account yet? You can sign up from there.
                </p>
              </div>
            ) : null}
            {user ? (
              <div style={{ marginTop: "auto", display: "grid", gap: "8px", paddingTop: "1.5rem" }}>
                <Link
                  href="/cart"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-dark"
                  style={{ width: "100%", fontSize: "0.72rem", padding: "0.7rem 1rem" }}
                >
                  View Cart
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="btn-light"
                  style={{ width: "100%", fontSize: "0.72rem", padding: "0.7rem 1rem" }}
                >
                  Sign Out
                </button>
              </div>
            ) : null}
          </div>
        </>
      ) : null}
    </>
  );
}
