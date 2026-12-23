import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { contactDetails } from "@/data/contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact AVA Group for UK wholesale enquiries on Iranian dried fruits, nuts, and boxed confectionery.",
};

const details = [
  {
    icon: Mail,
    label: "Email",
    value: contactDetails.email,
    href: `mailto:${contactDetails.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: contactDetails.phone,
    href: contactDetails.phoneHref,
  },
  {
    icon: MapPin,
    label: "Address",
    value: contactDetails.address,
    href: undefined,
  },
];

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-mint to-white px-5 pt-14 pb-24 md:px-8 md:pt-20">
      <div
        className="leaf-pattern pointer-events-none absolute inset-0 opacity-60"
        aria-hidden
      />
      <div className="relative mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <header>
          <p className="inline-flex rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-leaf shadow-sm ring-1 ring-leaf/20">
            Contact
          </p>
          <h1 className="mt-5 font-display text-5xl font-bold tracking-tight text-forest md:text-6xl">
            Talk to <span className="text-leaf">AVA Group</span>
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-forest/75">
            Placeholders for now &mdash; use the form to open a trade enquiry in
            your mail client, or write to us directly.
          </p>

          <ul className="mt-10 space-y-4">
            {details.map((item) => (
              <li
                key={item.label}
                className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-border"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-leaf text-white">
                  <item.icon className="size-5" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold tracking-wide text-forest/60 uppercase">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="block truncate text-base font-semibold text-forest transition-colors hover:text-leaf"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-base font-semibold text-forest">
                      {item.value}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </header>

        <div className="rounded-[2rem] bg-white p-7 shadow-xl shadow-forest/10 ring-1 ring-border md:p-10">
          <h2 className="font-display text-3xl font-bold text-forest">
            Trade enquiry
          </h2>
          <p className="mt-2 mb-8 text-sm text-forest/70">
            No backend yet &mdash; submitting opens a prefilled email to{" "}
            {contactDetails.email}.
          </p>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
