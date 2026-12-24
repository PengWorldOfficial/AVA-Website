import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { boxedProducts, driedProducts } from "@/data/products";
import { withBasePath } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description:
    "AVA Group imports and distributes Iranian dried fruits, nuts, and boxed confectionery for UK wholesale partners.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative min-h-[60vh] overflow-hidden bg-forest text-white">
        <Image
          src={withBasePath("/products/zahedi-dates.jpg")}
          alt="Zahedi dates"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-forest/75" aria-hidden />
        <div className="relative mx-auto flex min-h-[60vh] w-full max-w-6xl flex-col justify-end px-5 py-16 md:px-8">
          <p className="text-sm font-bold tracking-[0.18em] text-lime uppercase">About</p>
          <h1 className="mt-3 max-w-3xl font-display text-5xl font-bold md:text-7xl">
            Iranian produce, supplied for UK trade
          </h1>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-4xl font-bold text-forest">Who we are</h2>
            <p className="mt-4 text-lg leading-relaxed text-forest/75">
              AVA Group is a wholesale supplier of Iranian dried fruits, nuts,
              Damask rose buds, and boxed confectionery. The catalogue is built
              for distributors, retailers, and foodservice buyers who need those
              lines in the UK.
            </p>
            <p className="mt-4 leading-relaxed text-forest/75">
              This site is a trade catalogue, not a shop. Prices are placeholders,
              and an order starts with an enquiry rather than a checkout.
            </p>
          </div>
          <div className="bg-lime p-8 text-forest">
            <p className="font-display text-5xl font-bold">{driedProducts.length + boxedProducts.length}</p>
            <p className="mt-2 text-lg font-semibold">lines in the current catalogue</p>
            <p className="mt-4 text-sm leading-relaxed">
              {driedProducts.length} dried fruit and nut lines, and {boxedProducts.length} boxed
              confectionery lines. Names are listed in English and Persian.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-forest px-5 py-16 text-white md:px-8">
        <div className="mx-auto w-full max-w-6xl">
          <h2 className="font-display text-4xl font-bold">From Iran to a UK quote</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              ["Sourced in Iran", "The range is Iranian dried fruit, nuts, rose buds, and boxed sweets, listed for wholesale buyers."],
              ["Held for UK trade", "The offer is import and distribution for partners in Britain, including bulk, private label, and retail boxes."],
              ["Quoted per enquiry", "You send the lines and volumes. We reply with trade pricing. Nothing on this site is a confirmed order."],
            ].map(([title, text]) => (
              <div key={title} className="border-t-4 border-lime pt-4">
                <h3 className="font-display text-2xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-4xl font-bold text-forest">See the range</h2>
            <p className="mt-2 max-w-xl text-forest/70">
              Open any product for the full description, then add the lines you want quoted.
            </p>
          </div>
          <Link href="/products" className="bg-forest px-6 py-3 text-sm font-bold text-white hover:bg-leaf">
            Browse products
          </Link>
        </div>
      </section>
    </>
  );
}
