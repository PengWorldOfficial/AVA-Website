import Image from "next/image";
import Link from "next/link";
import { Leaf } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn, withBasePath } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  return (
    <>
      <div className="bg-forest text-white">
        <p className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-5 py-2 text-center text-xs font-medium tracking-wide md:text-sm">
          <Leaf className="size-3.5 shrink-0 text-lime" aria-hidden />
          Fresh from Iran, delivered across the UK &mdash; ask us for wholesale
          pricing
        </p>
      </div>
      <header className="sticky top-0 z-40 border-b border-border/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-5 py-3 md:px-8">
          <Link
            href="/"
            className="group flex items-center gap-3"
            aria-label="AVA Group home"
          >
            <Image
              src={withBasePath("/logo.png")}
              alt="AVA"
              width={664}
              height={753}
              className="h-12 w-auto transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3"
              priority
            />
            <span className="hidden border-l border-border pl-3 font-display text-lg font-bold tracking-tight text-forest sm:block">
              Group
            </span>
          </Link>
          <nav
            className="flex items-center gap-0.5 sm:gap-1"
            aria-label="Primary"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-3 py-2 text-sm font-medium text-forest/80 transition-colors hover:bg-mint hover:text-leaf max-sm:[&:nth-child(1)]:hidden"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ size: "lg" }),
                "ml-1 hidden h-10 rounded-full bg-leaf px-5 text-sm font-semibold text-white shadow-sm hover:bg-forest sm:inline-flex",
              )}
            >
              Trade enquiry
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
