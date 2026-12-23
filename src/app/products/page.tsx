import type { Metadata } from "next";
import { ProductCard } from "@/components/product-card";
import { boxedProducts, driedProducts } from "@/data/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse AVA Group dried fruits, nuts, and boxed confectionery for UK wholesale — placeholder trade pricing at £10.00 per SKU.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-mint to-white px-5 pt-14 pb-12 md:px-8 md:pt-20">
        <div
          className="leaf-pattern pointer-events-none absolute inset-0 opacity-60"
          aria-hidden
        />
        <div className="relative mx-auto w-full max-w-6xl">
          <p className="inline-flex rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-leaf shadow-sm ring-1 ring-leaf/20">
            Catalogue
          </p>
          <h1 className="mt-5 max-w-3xl font-display text-5xl font-bold tracking-tight text-forest md:text-6xl">
            Products for <span className="text-leaf">UK trade</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-forest/75">
            Dried fruits and nuts from Iran, plus boxed confectionery lines. All
            prices shown are temporary placeholders at £10.00 &mdash; contact us
            for wholesale quotes.
          </p>
          <nav
            className="mt-8 flex flex-wrap gap-3"
            aria-label="Jump to category"
          >
            <a
              href="#dried"
              className="rounded-full bg-leaf px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-leaf/25 transition-colors hover:bg-forest"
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
      </section>

      <div className="px-5 pb-24 md:px-8">
        <div className="mx-auto w-full max-w-6xl">
          <section
            id="dried"
            className="scroll-mt-24 pt-10"
            aria-labelledby="dried-heading"
          >
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <h2
                  id="dried-heading"
                  className="font-display text-3xl font-bold text-forest md:text-4xl"
                >
                  Dried Fruits &amp; Nuts
                </h2>
                <p className="mt-2 text-sm text-forest/70">
                  Core Iranian produce for wholesale and private label.
                </p>
              </div>
              <p className="hidden rounded-full bg-mint px-4 py-1.5 text-xs font-bold text-leaf sm:block">
                {driedProducts.length} products
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {driedProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </section>

          <section
            id="boxed"
            className="scroll-mt-24 pt-20"
            aria-labelledby="boxed-heading"
          >
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <h2
                  id="boxed-heading"
                  className="font-display text-3xl font-bold text-forest md:text-4xl"
                >
                  Boxed Products
                </h2>
                <p className="mt-2 text-sm text-forest/70">
                  Colour-coded gift boxes for retail confectionery ranges.
                </p>
              </div>
              <p className="hidden rounded-full bg-mint px-4 py-1.5 text-xs font-bold text-leaf sm:block">
                {boxedProducts.length} products
              </p>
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
    </>
  );
}
