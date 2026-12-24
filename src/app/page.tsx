import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import {
  allProducts,
  boxedProducts,
  driedProducts,
} from "@/data/products";
import { withBasePath } from "@/lib/utils";

const featuredIds = [
  "barberries",
  "zahedi-dates",
  "dried-figs",
  "sour-cherries",
  "boxed-macaron",
  "rose-buds",
];
const featured = featuredIds
  .map((id) => allProducts.find((product) => product.id === id))
  .filter((product) => product !== undefined);

const marqueeItems = [
  "Green raisins",
  "Zahedi dates",
  "Barberries",
  "Dried figs",
  "Damask rose buds",
  "Sour cherries",
  "Shoqan plums",
  "Apricots",
  "Boxed confectionery",
];

const faqs = [
  {
    q: "Are the prices on the site final?",
    a: "No. Every product currently shows a £10.00 placeholder. Trade pricing depends on the lines, volumes, and delivery you need.",
  },
  {
    q: "How do I place a wholesale order?",
    a: "Add lines to the enquiry basket, or send a trade enquiry with the products, quantities, and delivery area. We reply with a quote before anything is confirmed.",
  },
  {
    q: "What is in the catalogue?",
    a: `${driedProducts.length} dried fruit and nut lines from Iran, plus ${boxedProducts.length} boxed confectionery lines for retail gift ranges.`,
  },
  {
    q: "Can you supply private label?",
    a: "Yes. Tell us if you need bulk packs or your own labelling, and we will include that in the quote.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[78vh] overflow-hidden bg-forest text-white">
        <Image
          src={withBasePath("/hero-dried-fruit.jpg")}
          alt="Bowls of Iranian dried fruits, nuts, and pulses"
          fill
          priority
          sizes="100vw"
          className="hero-visual object-cover"
        />
        <div className="absolute inset-0 bg-forest/70" aria-hidden />
        <div className="hero-copy relative mx-auto flex min-h-[78vh] w-full max-w-6xl flex-col justify-end px-5 py-16 md:px-8 md:py-20">
          <p className="text-sm font-bold tracking-[0.2em] text-lime uppercase">
            AVA Group · UK wholesale
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[0.95] font-bold tracking-tight sm:text-7xl lg:text-8xl">
            Iranian harvests,
            <span className="block text-lime">fresh to the UK</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
            Dried fruits, nuts, Damask rose buds, and boxed confectionery for
            wholesalers, retailers, and foodservice. Catalogue prices are
            placeholders while trade quotes are prepared.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex h-12 items-center gap-2 bg-lime px-6 text-base font-bold text-forest hover:bg-white"
            >
              Browse the catalogue
              <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link
              href="/enquiry"
              className="inline-flex h-12 items-center border-2 border-white px-6 text-base font-bold text-white hover:bg-white hover:text-forest"
            >
              Open enquiry basket
            </Link>
          </div>
        </div>
      </section>

      <section className="marquee overflow-hidden bg-lime py-4 text-forest">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="text-sm font-bold tracking-wide uppercase"
            >
              {item}
              <span className="ml-10 text-leaf">/</span>
            </span>
          ))}
        </div>
      </section>

      <section className="bg-forest text-white">
        <div className="mx-auto grid w-full max-w-6xl gap-px bg-white/10 sm:grid-cols-3">
          {[
            { value: String(driedProducts.length), label: "Dried fruit and nut lines" },
            { value: String(boxedProducts.length), label: "Boxed confectionery lines" },
            { value: "UK", label: "Imported and distributed here" },
          ].map((stat) => (
            <div key={stat.label} className="bg-forest px-6 py-10">
              <p className="font-display text-5xl font-bold text-lime md:text-6xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-semibold text-white/75">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid lg:grid-cols-2">
        <Link href="/products#dried" className="group relative min-h-[28rem] overflow-hidden">
          <Image
            src={withBasePath("/products/mixed-dried-fruit.jpg")}
            alt="Mixed Iranian dried fruit"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-8 text-white md:p-10">
            <p className="text-sm font-bold tracking-wide text-lime uppercase">
              {driedProducts.length} products
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold md:text-5xl">
              Dried fruits &amp; nuts
            </h2>
            <p className="mt-3 max-w-md text-white/80">
              Raisins, dates, figs, barberries, apricots, and Damask rose buds.
            </p>
          </div>
        </Link>
        <Link href="/products#boxed" className="group relative min-h-[28rem] overflow-hidden">
          <Image
            src={withBasePath("/products/boxed-macaron.jpg")}
            alt="Boxed macaron confectionery"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-8 text-white md:p-10">
            <p className="text-sm font-bold tracking-wide text-lime uppercase">
              {boxedProducts.length} products
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold md:text-5xl">
              Boxed confectionery
            </h2>
            <p className="mt-3 max-w-md text-white/80">
              Colour-coded gift boxes for retail shelves and seasonal ranges.
            </p>
          </div>
        </Link>
      </section>

      <section className="px-5 py-20 md:px-8">
        <div className="mx-auto w-full max-w-6xl">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold tracking-[0.18em] text-leaf uppercase">
                From the catalogue
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold text-forest md:text-6xl">
                Six lines to start with
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-bold text-leaf hover:text-forest"
            >
              View all {allProducts.length} products
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Reveal>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mint px-5 py-20 md:px-8">
        <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="text-sm font-bold tracking-[0.18em] text-leaf uppercase">
              How wholesale works
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold text-forest md:text-5xl">
              Enquiry, quote, then delivery
            </h2>
            <p className="mt-4 text-forest/75">
              Nothing is ordered from the basket alone. It builds the list you
              send us, and we reply with trade pricing.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 font-bold text-leaf hover:text-forest"
            >
              Read about AVA Group
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Reveal>
          <div className="grid gap-4">
            {[
              ["01", "Build a list", "Open a product, add it to the enquiry basket, and set the quantities you want quoted."],
              ["02", "Send the enquiry", "Continue to the contact form. The selected lines are filled into the message."],
              ["03", "Receive a quote", "We come back with trade pricing for those lines, volumes, and delivery."],
            ].map(([number, title, text]) => (
              <Reveal key={number}>
                <div className="grid grid-cols-[auto_1fr] gap-4 bg-white p-5">
                  <p className="font-display text-3xl font-bold text-lime">{number}</p>
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-forest">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-forest/70">{text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-8">
        <div className="mx-auto w-full max-w-3xl">
          <Reveal className="text-center">
            <p className="text-sm font-bold tracking-[0.18em] text-leaf uppercase">Questions</p>
            <h2 className="mt-2 font-display text-4xl font-bold text-forest md:text-5xl">
              Before you enquire
            </h2>
          </Reveal>
          <div className="mt-8 space-y-3">
            {faqs.map((item) => (
              <details key={item.q} className="group border-2 border-forest/10 bg-white px-5 py-4 open:border-leaf open:bg-mint">
                <summary className="cursor-pointer list-none font-display text-lg font-semibold text-forest">
                  <span className="flex items-center justify-between gap-4">
                    {item.q}
                    <span className="text-2xl text-leaf transition-transform group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-forest/75">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-lime px-5 py-16 md:px-8">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-4xl font-bold text-forest md:text-5xl">
              Ready to ask for a quote?
            </h2>
            <p className="mt-2 max-w-xl text-forest/80">
              Add the lines you want, then send the enquiry. Contact details on
              this site are still placeholders.
            </p>
          </div>
          <Link
            href="/enquiry"
            className="inline-flex h-12 items-center bg-forest px-6 text-base font-bold text-white hover:bg-leaf"
          >
            Review enquiry basket
          </Link>
        </div>
      </section>
    </>
  );
}
