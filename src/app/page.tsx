import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  Handshake,
  Leaf,
  MessageSquareText,
  PackageCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { buttonVariants } from "@/components/ui/button";
import { allProducts } from "@/data/products";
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
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-leaf shadow-sm ring-1 ring-leaf/20">
              <Sparkles className="size-4" aria-hidden />
              Wholesale dried fruits &amp; nuts
            </p>
            <h1 className="mt-6 font-display text-5xl leading-[1.02] font-bold tracking-tight text-forest sm:text-6xl lg:text-7xl">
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
            <div className="mt-9 flex flex-wrap gap-3">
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

      <section className="px-5 py-20 md:px-8">
        <div className="mx-auto grid w-full max-w-6xl gap-6 md:grid-cols-3">
          {perks.map((perk, index) => (
            <Reveal key={perk.title} delay={index * 100}>
              <div className="h-full rounded-3xl bg-mint p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-mint-deep">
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
                Customer favourites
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

      <section className="px-5 pb-24 md:px-8">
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
                <div className="relative h-full rounded-3xl border border-border bg-white p-7 shadow-sm">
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

      <section className="px-5 pb-24 md:px-8">
        <Reveal>
          <div className="relative mx-auto w-full max-w-6xl overflow-hidden rounded-[2.5rem] bg-forest px-8 py-14 text-center text-white md:px-16 md:py-20">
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
