"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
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
  const onContact = isActive(pathname, "/contact");

  return (
    <nav className="flex items-center gap-1 sm:gap-1.5" aria-label="Primary">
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
                ? "border-leaf bg-mint text-leaf shadow-sm shadow-leaf/20"
                : "border-transparent text-forest/80 hover:border-leaf/40 hover:bg-mint hover:text-leaf",
            )}
          >
            {link.label}
          </Link>
        );
      })}
      <Link
        href="/contact"
        aria-current={onContact ? "page" : undefined}
        className={cn(
          buttonVariants({ size: "lg" }),
          "ml-1 hidden h-10 rounded-full border-2 px-5 text-sm font-semibold sm:inline-flex",
          onContact
            ? "border-leaf bg-white text-leaf shadow-sm hover:bg-mint"
            : "border-leaf bg-leaf text-white shadow-md shadow-leaf/30 hover:bg-forest hover:border-forest",
        )}
      >
        Trade enquiry
      </Link>
    </nav>
  );
}
