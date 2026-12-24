"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBasket, X } from "lucide-react";
import { useState } from "react";
import { useEnquiry } from "@/components/enquiry-provider";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
] as const;

function normalize(path: string) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const withoutBase =
    base && path.startsWith(base) ? path.slice(base.length) || "/" : path;
  if (withoutBase.length > 1 && withoutBase.endsWith("/")) {
    return withoutBase.slice(0, -1);
  }
  return withoutBase || "/";
}

function isActive(pathname: string, href: string) {
  const current = normalize(pathname);
  if (href === "/") return current === "/";
  return current === href || current.startsWith(`${href}/`);
}

export function SiteNav() {
  const pathname = usePathname();
  const { count } = useEnquiry();
  const [open, setOpen] = useState(false);
  const basketActive = isActive(pathname, "/enquiry");

  return (
    <div className="flex items-center gap-2">
      <nav
        className="hidden items-center gap-1 lg:flex"
        aria-label="Primary"
      >
        {links.map((link) => {
          const active = isActive(pathname, link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "rounded-full border-2 px-3 py-1.5 text-sm font-semibold transition-all",
                active
                  ? "border-leaf bg-lime text-forest"
                  : "border-transparent text-forest hover:border-leaf hover:bg-mint",
              )}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>

      <Link
        href="/enquiry"
        aria-current={basketActive ? "page" : undefined}
        className={cn(
          "relative inline-flex h-10 items-center gap-2 rounded-full border-2 px-3 text-sm font-semibold",
          basketActive
            ? "border-leaf bg-lime text-forest"
            : "border-forest bg-forest text-white hover:bg-leaf hover:border-leaf",
        )}
      >
        <ShoppingBasket className="size-4" aria-hidden />
        <span className="hidden sm:inline">Enquiry</span>
        <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-lime px-1.5 text-xs font-bold text-forest">
          {count}
        </span>
      </Link>

      <button
        type="button"
        className="inline-flex size-10 items-center justify-center rounded-full border-2 border-forest text-forest lg:hidden"
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        <span className="sr-only">Menu</span>
      </button>

      {open ? (
        <div
          id="mobile-nav"
          className="absolute inset-x-0 top-full border-b-4 border-lime bg-forest px-5 py-4 lg:hidden"
        >
          <nav className="flex flex-col gap-2" aria-label="Primary">
            {links.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-full border-2 px-4 py-2 text-sm font-semibold",
                    active
                      ? "border-lime bg-lime text-forest"
                      : "border-white/30 text-white",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      ) : null}
    </div>
  );
}
