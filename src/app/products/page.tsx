import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { buttonVariants } from "@/components/ui/button";
import { boxedProducts, driedProducts } from "@/data/products";
import { cn, withBasePath } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse AVA Group dried fruits, nuts, and boxed confectionery for UK wholesale — placeholder trade pricing at £10.00 per SKU.",
};

const orderNotes = [
  {
    title: "Placeholder prices",
    text: "Every line is shown at £10.00 for now. Ask for a wholesale quote before you order.",
  },
  {
    title: "Bulk or boxed",
    text: "Dried fruit and nuts suit bulk and private label. Boxed lines are ready for gift and retail ranges.",
  },
  {
    title: "Tell us the volume",
    text: "Include the products, quantities, and delivery area in your enquiry so the quote matches the order.",
  },
];

export default function ProductsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-mint to-white px-5 pt-14 pb-12 md:px-8 md:pt-20">
        <div
          className="leaf-pattern pointer-events-none absolute inset-0 opacity-60"
          aria-hidden
        />
        <div className="relative mx-auto grid w-full max-w-6xl items-end gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="inline-flex rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-leaf shadow-sm ring-2 ring-leaf/30">
              Catalogue
            </p>
            <h1 className="mt-5 max-w-3xl font-display text-5xl font-bold tracking-tight text-forest md:text-6xl">
              Products for <span className="text-leaf">UK trade</span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-forest/75">
              Dried fruits and nuts from Iran, plus boxed confectionery lines.
              All prices shown are temporary placeholders at £10.00 &mdash;
              contact us for wholesale quotes.
            </p>
            <nav
              className="mt-8 flex flex-wrap gap-3"
              aria-label="Jump to category"
            >
              <a
                href="#dried"
                className="rounded-full border-2 border-leaf bg-leaf px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-leaf/25 transition-colors hover:bg-forest hover:border-forest"
              >
                Dried Fruits &amp; Nuts ({driedProducts.length})
              </a>
              <a
                href="#boxed"
                className="rounded-full border-2 border-leaf bg-white px-5 py-2 text-sm font-semibold text-leaf transition-colors hover:bg-mint"
              >
                Boxed Products ({boxedProducts.length})
              </a>
            </nav>
          </div>
          <div className="relative hidden min-h-64 overflow-hidden rounded-[2rem] border-8 border-white shadow-2xl shadow-forest/15 lg:block">
            <Image
              src={withBasePath("/hero-dried-fruit.jpg")}
              alt="Bowls of dried fruits, nuts, and pulses"
              fill
              priority
              sizes="480px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="px-5 py-10 md:px-8">
        <div className="mx-auto grid w-full max-w-6xl gap-4 md:grid-cols-3">
          {orderNotes.map((note) => (
            <div
              key={note.title}
              className="rounded-3xl border-2 border-leaf/15 bg-white p-6 shadow-sm"
            >
              <h2 className="font-display text-xl font-semibold text-forest">
                {note.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-forest/70">
                {note.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="px-5 pb-16 md:px-8">
        <div className="mx-auto w-full max-w-6xl">
          <section
            id="dried"
            className="scroll-mt-28 pt-6"
            aria-labelledby="dried-heading"
          >
            <div className="relative mb-8 overflow-hidden rounded-[2rem] bg-forest px-7 py-8 text-white md:px-10">
              <div className="relative z-10 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-sm font-bold tracking-wide text-lime uppercase">
                    Core range
                  </p>
                  <h2
                    id="dried-heading"
                    className="mt-1 font-display text-3xl font-bold md:text-4xl"
                  >
                    Dried Fruits &amp; Nuts
                  </h2>
                  <p className="mt-2 max-w-xl text-sm text-white/75">
                    Iranian produce for wholesale, private label, and
                    foodservice.
                  </p>
                </div>
                <p className="rounded-full bg-lime px-4 py-1.5 text-xs font-bold text-forest">
                  {driedProducts.length} products
                </p>
              </div>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {driedProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </section>

          <section
            id="boxed"
            className="scroll-mt-28 pt-16"
            aria-labelledby="boxed-heading"
          >
            <div className="relative mb-8 overflow-hidden rounded-[2rem] bg-leaf px-7 py-8 text-white md:px-10">
              <div className="relative z-10 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-sm font-bold tracking-wide text-lime uppercase">
                    Retail gifts
                  </p>
                  <h2
                    id="boxed-heading"
                    className="mt-1 font-display text-3xl font-bold md:text-4xl"
                  >
                    Boxed Products
                  </h2>
                  <p className="mt-2 max-w-xl text-sm text-white/80">
                    Colour-coded gift boxes for confectionery ranges.
                  </p>
                </div>
                <p className="rounded-full bg-white px-4 py-1.5 text-xs font-bold text-leaf">
                  {boxedProducts.length} products
                </p>
              </div>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {boxedProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={index + driedProducts.length}
                />
              ))}
            </div>
          </section>
        </div>
      </div>

      <section className="px-5 pb-20 md:px-8">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-6 rounded-[2rem] bg-forest px-8 py-10 text-white md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold md:text-4xl">
              Need a quote for these lines?
            </h2>
            <p className="mt-2 max-w-xl text-white/75">
              Send the products and volumes you want, and we will come back with
              trade pricing.
            </p>
          </div>
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-12 shrink-0 rounded-full bg-lime px-7 text-base font-bold text-forest hover:bg-white",
            )}
          >
            Start a trade enquiry
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
