import Image from "next/image";
import Link from "next/link";
import { Leaf } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { withBasePath } from "@/lib/utils";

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
          <SiteNav />
        </div>
      </header>
    </>
  );
}
