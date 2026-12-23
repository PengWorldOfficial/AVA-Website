import Image from "next/image";
import { withBasePath } from "@/lib/utils";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { contactDetails } from "@/data/contact";

export function SiteFooter() {
  return (
    <footer className="border-t-4 border-lime bg-forest text-white">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1.2fr] md:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-16 items-center justify-center rounded-2xl bg-white px-3 shadow-md ring-2 ring-lime/50">
              <Image
                src={withBasePath("/logo.png")}
                alt="AVA"
                width={664}
                height={753}
                className="h-12 w-auto"
              />
            </span>
            <p className="font-display text-2xl font-bold">
              <span className="text-lime">Group</span>
            </p>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
            Iranian dried fruits, nuts, and boxed confectionery for UK wholesale
            and distribution partners.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold tracking-wide text-lime">
            Explore
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li>
              <Link href="/" className="transition-colors hover:text-lime">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/products"
                className="transition-colors hover:text-lime"
              >
                Products
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="transition-colors hover:text-lime"
              >
                Trade enquiry
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold tracking-wide text-lime">
            Get in touch
          </p>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 text-lime" aria-hidden />
              <a
                href={`mailto:${contactDetails.email}`}
                className="transition-colors hover:text-lime"
              >
                {contactDetails.email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="size-4 text-lime" aria-hidden />
              <a
                href={contactDetails.phoneHref}
                className="transition-colors hover:text-lime"
              >
                {contactDetails.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin className="size-4 text-lime" aria-hidden />
              <span>{contactDetails.address}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-4 text-center text-xs text-white/60 md:px-8">
        &copy; 2026 AVA Group. Placeholder pricing for trade enquiry only.
      </div>
    </footer>
  );
}
