import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { boxedProducts, driedProducts } from "@/data/products";
import { withBasePath } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse AVA Group dried fruits, nuts, and boxed confectionery for UK wholesale — placeholder trade pricing at £10.00 per SKU.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="bg-forest px-5 py-16 text-white md:px-8 md:py-20">
        <div className="mx-auto grid w-full max-w-6xl items-end gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-sm font-bold tracking-[0.18em] text-lime uppercase">Catalogue</p>
            <h1 className="mt-3 font-display text-5xl font-bold tracking-tight md:text-7xl">
              Products for UK trade
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
              Dried fruits and nuts from Iran, plus boxed confectionery. Every
              price is a £10.00 placeholder. Open a product for details, or add
              lines to the enquiry basket.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#dried" className="bg-lime px-5 py-2.5 text-sm font-bold text-forest hover:bg-white">
                Dried fruits &amp; nuts ({driedProducts.length})
              </a>
              <a href="#boxed" className="border-2 border-white px-5 py-2 text-sm font-bold text-white hover:bg-white hover:text-forest">
                Boxed products ({boxedProducts.length})
              </a>
            </div>
          </div>
          <div className="relative hidden min-h-72 lg:block">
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

      <section className="border-b-4 border-lime bg-mint px-5 py-8 md:px-8">
        <div className="mx-auto grid w-full max-w-6xl gap-6 md:grid-cols-3">
          {[
            ["Placeholder prices", "Every line is shown at £10.00 for now. Ask for a wholesale quote before you order."],
            ["Bulk or boxed", "Dried fruit and nuts suit bulk and private label. Boxed lines are for gift and retail ranges."],
            ["Tell us the volume", "Add quantities in the enquiry basket so the quote matches the order."],
          ].map(([title, text]) => (
            <div key={title}>
              <h2 className="font-display text-2xl font-semibold text-forest">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-forest/70">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="px-5 py-16 md:px-8">
        <div className="mx-auto w-full max-w-6xl">
          <section id="dried" className="scroll-mt-28" aria-labelledby="dried-heading">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b-4 border-forest pb-4">
              <div>
                <p className="text-sm font-bold tracking-wide text-leaf uppercase">Core range</p>
                <h2 id="dried-heading" className="font-display text-4xl font-bold text-forest md:text-5xl">
                  Dried Fruits &amp; Nuts
                </h2>
              </div>
              <p className="bg-forest px-3 py-1 text-sm font-bold text-lime">
                {driedProducts.length} products
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {driedProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </section>

          <section id="boxed" className="scroll-mt-28 pt-20" aria-labelledby="boxed-heading">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b-4 border-leaf pb-4">
              <div>
                <p className="text-sm font-bold tracking-wide text-leaf uppercase">Retail gifts</p>
                <h2 id="boxed-heading" className="font-display text-4xl font-bold text-forest md:text-5xl">
                  Boxed Products
                </h2>
              </div>
              <p className="bg-leaf px-3 py-1 text-sm font-bold text-white">
                {boxedProducts.length} products
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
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

      <section className="bg-lime px-5 py-14 md:px-8">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <h2 className="font-display text-4xl font-bold text-forest">Need a quote for these lines?</h2>
          <Link href="/enquiry" className="bg-forest px-6 py-3 text-sm font-bold text-white hover:bg-leaf">
            Review enquiry basket
          </Link>
        </div>
      </section>
    </>
  );
}
