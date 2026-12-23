import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  Handshake,
  Leaf,
  MessageSquareText,
  PackageCheck,
  Store,
  Truck,
  UtensilsCrossed,
  Warehouse,
} from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { buttonVariants } from "@/components/ui/button";
import {
  allProducts,
  boxedProducts,
  driedProducts,
} from "@/data/products";
import { cn, withBasePath } from "@/lib/utils";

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

const perks = [
  {
    icon: Leaf,
    title: "Straight from Iran",
    text: "Dried fruits, nuts, and Damask rose buds sourced from Iran and brought to your door.",
  },
  {
    icon: Truck,
    title: "UK-wide distribution",
    text: "Imported and stocked in Britain, so partners get reliable, repeatable supply.",
  },
  {
    icon: Boxes,
    title: "Bulk & private label",
    text: "From wholesale sacks to colour-coded gift boxes ready for retail shelves.",
  },
];

const audiences = [
  {
    icon: Warehouse,
    title: "Wholesalers",
    text: "Repeat lines for distributors who need Iranian dried fruit and nuts on a steady UK supply.",
  },
  {
    icon: Store,
    title: "Retailers",
    text: "Shelf-ready boxed confectionery and produce that can sit beside everyday grocery lines.",
  },
  {
    icon: UtensilsCrossed,
    title: "Foodservice",
    text: "Barberries, dates, figs, and rose buds for kitchens, bakeries, and specialist menus.",
  },
];

const faqs = [
  {
    q: "Are the prices on the site final?",
    a: "No. Every product currently shows a £10.00 placeholder. Trade pricing depends on the lines, volumes, and delivery you need.",
  },
  {
    q: "How do I place a wholesale order?",
    a: "Send a trade enquiry with the products, quantities, and where you need them delivered. We reply with a quote before anything is confirmed.",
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

const steps = [
  {
    icon: MessageSquareText,
    title: "Tell us what you need",
    text: "Share the products, volumes, and delivery details through our trade enquiry.",
  },
  {
    icon: Handshake,
    title: "Get a wholesale quote",
    text: "We come back with trade pricing tailored to your order and schedule.",
  },
  {
    icon: PackageCheck,
    title: "We deliver",
    text: "Your order is packed and distributed from the UK, ready to sell.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-mint via-white to-white">
        <div
          className="leaf-pattern pointer-events-none absolute inset-0 opacity-70"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -top-32 -right-32 size-[28rem] rounded-full bg-lime/40 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-40 -left-24 size-96 rounded-full bg-leaf/15 blur-3xl"
          aria-hidden
        />

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pt-14 pb-20 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pt-20 lg:pb-28">
          <div className="hero-copy">
            <h1 className="font-display text-5xl leading-[1.02] font-bold tracking-tight text-forest sm:text-6xl lg:text-7xl">
              Iranian harvests,{" "}
              <span className="relative inline-block text-leaf">
                fresh
                <svg
                  className="absolute -bottom-2 left-0 w-full text-lime"
                  viewBox="0 0 200 12"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden
                >
                  <path
                    d="M2 8c40-8 90-8 196-2"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>{" "}
              to the UK
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-forest/75">
              AVA Group brings juicy dried fruits, golden nuts, and boxed
              confectionery from Iran to British wholesale partners.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {[
                `${allProducts.length} catalogue lines`,
                "Imported in the UK",
                "Trade quotes",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-white px-3.5 py-1.5 text-xs font-bold tracking-wide text-forest shadow-sm ring-1 ring-leaf/25"
                >
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/products"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-12 rounded-full bg-leaf px-7 text-base font-semibold text-white shadow-lg shadow-leaf/30 hover:-translate-y-0.5 hover:bg-forest",
                )}
              >
                Shop the catalogue
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ size: "lg", variant: "outline" }),
                  "h-12 rounded-full border-2 border-leaf bg-white px-7 text-base font-semibold text-leaf hover:bg-mint hover:text-forest",
                )}
              >
                Trade enquiry
              </Link>
            </div>
          </div>

          <div className="hero-visual relative mx-auto w-full max-w-xl">
            <div className="relative aspect-[4/3.4] overflow-hidden rounded-[2.5rem] border-8 border-white shadow-2xl shadow-forest/20 lg:rotate-2">
              <Image
                src={withBasePath("/hero-dried-fruit.jpg")}
                alt="Bowls of Iranian dried fruits, nuts, and pulses"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 560px"
                className="object-cover"
              />
            </div>
            <div className="float-slow absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl ring-1 ring-leaf/15 sm:-left-8">
              <Image
                src={withBasePath("/logo.png")}
                alt=""
                width={664}
                height={753}
                className="h-12 w-auto"
              />
              <div>
                <p className="text-sm font-bold text-forest">Iranian origin</p>
                <p className="text-xs text-forest/60">Imported &amp; distributed in the UK</p>
              </div>
            </div>
            <div className="float-slower absolute -top-5 -right-2 rounded-2xl bg-lime px-4 py-3 text-forest shadow-xl sm:-right-6">
              <p className="font-display text-lg leading-none font-bold">
                {allProducts.length} lines
              </p>
              <p className="mt-0.5 text-xs font-semibold">in the catalogue</p>
            </div>
          </div>
        </div>
      </section>

      <section className="marquee overflow-hidden bg-leaf py-4 text-white">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="flex items-center gap-10 text-sm font-semibold tracking-wide uppercase"
            >
              {item}
              <Leaf className="size-4 text-lime" aria-hidden />
            </span>
          ))}
        </div>
      </section>

      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto grid w-full max-w-6xl gap-4 sm:grid-cols-3">
          {[
            { value: String(driedProducts.length), label: "Dried fruit & nut lines" },
            { value: String(boxedProducts.length), label: "Boxed confectionery lines" },
            { value: "UK", label: "Imported and distributed here" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl bg-forest px-6 py-7 text-center text-white shadow-lg shadow-forest/20"
            >
              <p className="font-display text-4xl font-bold text-lime md:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-semibold text-white/80">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 pb-8 md:px-8">
        <div className="mx-auto grid w-full max-w-6xl gap-6 lg:grid-cols-2">
          <Reveal>
            <Link
              href="/products#dried"
              className="group relative block min-h-72 overflow-hidden rounded-[2rem] shadow-xl shadow-forest/15"
            >
              <Image
                src={withBasePath("/products/mixed-dried-fruit.jpg")}
                alt="Mixed Iranian dried fruit"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                <p className="text-sm font-bold tracking-wide text-lime uppercase">
                  {driedProducts.length} products
                </p>
                <h2 className="mt-1 font-display text-3xl font-bold md:text-4xl">
                  Dried fruits &amp; nuts
                </h2>
                <p className="mt-2 max-w-sm text-sm text-white/80">
                  Raisins, dates, figs, barberries, apricots, and Damask rose buds.
                </p>
              </div>
            </Link>
          </Reveal>
          <Reveal delay={80}>
            <Link
              href="/products#boxed"
              className="group relative block min-h-72 overflow-hidden rounded-[2rem] shadow-xl shadow-forest/15"
            >
              <Image
                src={withBasePath("/products/boxed-macaron.jpg")}
                alt="Boxed macaron confectionery"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                <p className="text-sm font-bold tracking-wide text-lime uppercase">
                  {boxedProducts.length} products
                </p>
                <h2 className="mt-1 font-display text-3xl font-bold md:text-4xl">
                  Boxed confectionery
                </h2>
                <p className="mt-2 max-w-sm text-sm text-white/80">
                  Colour-coded gift boxes for retail shelves and seasonal ranges.
                </p>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto grid w-full max-w-6xl gap-6 md:grid-cols-3">
          {perks.map((perk, index) => (
            <Reveal key={perk.title} delay={index * 100}>
              <div className="h-full rounded-3xl border-2 border-leaf/15 bg-mint p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-leaf hover:bg-mint-deep hover:shadow-lg hover:shadow-leaf/15">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-leaf text-white shadow-md shadow-leaf/30">
                  <perk.icon className="size-6" aria-hidden />
                </span>
                <h2 className="mt-5 font-display text-xl font-semibold text-forest">
                  {perk.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-forest/70">
                  {perk.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-b from-white via-mint/60 to-white px-5 pb-24 md:px-8">
        <div className="mx-auto w-full max-w-6xl">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold tracking-wide text-leaf uppercase">
                From the catalogue
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold text-forest md:text-5xl">
                Fresh finds from our range
              </h2>
            </div>
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-leaf hover:text-forest"
            >
              View all products
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mint/70 px-5 py-20 md:px-8">
        <div className="mx-auto w-full max-w-6xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold tracking-wide text-leaf uppercase">
              Who we supply
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold text-forest md:text-5xl">
              Built for trade buyers
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {audiences.map((item, index) => (
              <Reveal key={item.title} delay={index * 90}>
                <div className="h-full rounded-3xl bg-white p-7 shadow-md ring-2 ring-leaf/10 transition-all duration-300 hover:-translate-y-1 hover:ring-leaf">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-lime text-forest">
                    <item.icon className="size-6" aria-hidden />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-forest">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-forest/70">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-8">
        <div className="mx-auto w-full max-w-6xl">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold tracking-wide text-leaf uppercase">
              How wholesale works
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold text-forest md:text-5xl">
              Simple from enquiry to delivery
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 110}>
                <div className="relative h-full rounded-3xl border-2 border-leaf/20 bg-white p-7 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-leaf hover:shadow-lg">
                  <span className="absolute -top-4 right-6 flex size-9 items-center justify-center rounded-full bg-lime font-display text-lg font-bold text-forest">
                    {index + 1}
                  </span>
                  <step.icon className="size-9 text-leaf" aria-hidden />
                  <h3 className="mt-4 font-display text-xl font-semibold text-forest">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-forest/70">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-8 md:px-8">
        <div className="mx-auto w-full max-w-3xl">
          <Reveal className="text-center">
            <p className="text-sm font-bold tracking-wide text-leaf uppercase">
              Questions
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold text-forest">
              Before you enquire
            </h2>
          </Reveal>
          <div className="mt-8 space-y-3">
            {faqs.map((item) => (
              <details
                key={item.q}
                className="group rounded-2xl border-2 border-leaf/15 bg-white px-5 py-4 shadow-sm open:border-leaf open:bg-mint"
              >
                <summary className="cursor-pointer list-none font-display text-lg font-semibold text-forest marker:content-none">
                  <span className="flex items-center justify-between gap-4">
                    {item.q}
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-lime text-lg font-bold text-forest transition-transform group-open:rotate-45">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-forest/75">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8">
        <Reveal>
          <div className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-[2.5rem] bg-forest px-8 py-14 text-center text-white shadow-2xl shadow-forest/25 md:px-16 md:py-20">
            <div
              className="pointer-events-none absolute -top-24 -left-16 size-72 rounded-full bg-leaf/50 blur-3xl"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -right-10 -bottom-28 size-80 rounded-full bg-lime/25 blur-3xl"
              aria-hidden
            />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl font-display text-4xl font-bold md:text-5xl">
                Let&apos;s stock your shelves with{" "}
                <span className="text-lime">goodness</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-white/75">
                Tell us what you&apos;re looking for and we&apos;ll get back
                with trade pricing.
              </p>
              <Link
                href="/contact"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "mt-8 h-12 rounded-full bg-lime px-8 text-base font-bold text-forest hover:-translate-y-0.5 hover:bg-white",
                )}
              >
                Start a trade enquiry
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
