import Image from "next/image";
import Link from "next/link";
import { SiteNav } from "@/components/site-nav";
import { withBasePath } from "@/lib/utils";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b-4 border-lime bg-white">
      <div className="relative mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-5 py-3 md:px-8">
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
            className="h-12 w-auto transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105"
            priority
          />
          <span className="hidden font-display text-xl font-bold tracking-tight text-forest sm:block">
            Group
          </span>
        </Link>
        <SiteNav />
      </div>
    </header>
  );
}
