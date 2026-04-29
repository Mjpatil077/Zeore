import Image from "next/image";
import Link from "next/link";
import { HomeAuthCta } from "@/components/home-auth-cta";
import { ProductCard } from "@/components/product-card";
import { getCollectionProducts, products } from "@/lib/catalog";

const quickLinks = [
  { title: "Women", subtitle: "Elevated everyday looks", href: "/women" },
  { title: "Men", subtitle: "Smart casual essentials", href: "/men" },
  { title: "New Arrivals", subtitle: "Latest weekly drop", href: "/new-arrivals" },
];

export default function Home() {
  const trendyProducts = products.filter((product) =>
    ["m-1", "w-1", "m-5", "w-5"].includes(product.id),
  );
  const newCollectionProducts = getCollectionProducts("new-arrivals").slice(0, 4);

  return (
    <div className="pb-14">
      <section className="page-shell grid gap-6 py-8 lg:grid-cols-[1.06fr_0.94fr] lg:gap-8 lg:py-14">
        <div className="surface-card p-6 sm:p-8 lg:p-10">
          <p className="kicker">Zeore Spring 2026</p>
          <h1 className="headline mt-4 text-[2.6rem] leading-[1] sm:mt-5 sm:text-5xl md:text-6xl">
            UNFILTERED
          </h1>
          <h1 className="headline mt-3 text-[2.6rem] leading-[1] sm:mt-5 sm:text-5xl md:text-6xl">
            CONFIDENT
          </h1>
          <h1 className="headline mt-3 text-[2.6rem] leading-[1] sm:mt-5 sm:text-5xl md:text-6xl">
            ZEORE
          </h1>
          <p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-soft)] sm:mt-6 sm:text-sm">
            TRENDY. CLEAN. EVERYDAY.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
            <Link href="/new-arrivals" className="btn-dark w-full sm:w-auto">
              Shop New Drop
            </Link>
            <HomeAuthCta />
          </div>
        </div>
        <div className="surface-card grid-backdrop p-3 sm:p-4">
          <div className="relative min-h-[260px] overflow-hidden rounded-2xl bg-[var(--surface-soft)] sm:min-h-[420px] lg:min-h-[470px]">
            <Image
              src="/image.png"
              alt="Zeore hero product"
              fill
              priority
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>

      <section className="page-shell grid gap-4 pb-8 md:grid-cols-3">
        {quickLinks.map((item) => (
          <Link
            key={item.title}
            href={item.href}
            className="surface-card p-5 sm:p-6 transition hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(0,0,0,0.05)]"
          >
            <p className="kicker">Shop</p>
            <h2 className="headline mt-3 text-[2rem] sm:mt-4 sm:text-3xl">{item.title}</h2>
            <p className="mt-3 text-sm text-[var(--text-soft)]">{item.subtitle}</p>
          </Link>
        ))}
      </section>

      <section className="page-shell py-8">
        <div className="mb-5 flex items-end justify-between gap-4 sm:mb-6">
          <div>
            <p className="kicker">Trendy Right Now</p>
            <h2 className="headline mt-2 text-[2.2rem] sm:text-4xl">Most wanted edits</h2>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {trendyProducts.map((product) => (
            <ProductCard key={product.id} product={product} hoverOverlay />
          ))}
        </div>
      </section>

      <section className="page-shell py-8">
        <div className="mb-5 flex flex-col items-start gap-3 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="kicker">New Collection</p>
            <h2 className="headline mt-2 text-[2rem] sm:text-4xl">Fresh arrivals this week</h2>
          </div>
          <Link href="/new-arrivals" className="text-xs font-bold uppercase tracking-[0.2em]">
            View All
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {newCollectionProducts.map((product) => (
            <ProductCard key={product.id} product={product} hoverOverlay />
          ))}
        </div>
      </section>

      <section className="page-shell py-10">
        <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[linear-gradient(120deg,#ffffff_0%,#f7f6f2_45%,#f3e4e7_100%)] p-6 sm:p-8 md:p-12">
          <p className="kicker">Trend Forecast</p>
          <h3 className="headline mt-4 text-[2.35rem] sm:text-5xl md:text-6xl">Street Minimal is in.</h3>
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-soft)] sm:mt-5 sm:text-sm">
            NEW FITS | CLEAN PALETTE | DAILY DROP
          </p>
        </div>
      </section>
    </div>
  );
}
