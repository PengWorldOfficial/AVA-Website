import type { Metadata } from "next";
import { ClipboardList, Mail, MapPin, Phone } from "lucide-react";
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

const include = [
  "The products you want, using the catalogue names",
  "Rough volumes or how often you expect to reorder",
  "Delivery area and any private-label or packing needs",
  "A work email we can reply to with the quote",
];

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-mint to-white px-5 pt-14 pb-16 md:px-8 md:pt-20">
        <div
          className="leaf-pattern pointer-events-none absolute inset-0 opacity-60"
          aria-hidden
        />
        <div className="relative mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <header>
            <p className="inline-flex rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-leaf shadow-sm ring-2 ring-leaf/30">
              Contact
            </p>
            <h1 className="mt-5 font-display text-5xl font-bold tracking-tight text-forest md:text-6xl">
              Talk to <span className="text-leaf">AVA Group</span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-forest/75">
              Placeholders for now &mdash; use the form to open a trade enquiry
              in your mail client, or write to us directly.
            </p>

            <ul className="mt-10 space-y-4">
              {details.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-4 rounded-2xl border-2 border-leaf/10 bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-leaf"
                >
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-leaf text-white shadow-md shadow-leaf/25">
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

          <div className="rounded-[2rem] border-2 border-leaf/15 bg-white p-7 shadow-xl shadow-forest/10 md:p-10">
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

      <section className="px-5 pb-20 md:px-8">
        <div className="mx-auto grid w-full max-w-6xl gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-[2rem] bg-forest p-8 text-white shadow-xl shadow-forest/20">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-lime text-forest">
              <ClipboardList className="size-6" aria-hidden />
            </span>
            <h2 className="mt-5 font-display text-3xl font-bold">
              What to include
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/75">
              A clear enquiry gets a clearer quote. These details are enough to
              start.
            </p>
          </div>
          <ol className="grid gap-3 sm:grid-cols-2">
            {include.map((item, index) => (
              <li
                key={item}
                className="flex gap-3 rounded-2xl border-2 border-leaf/15 bg-mint p-5"
              >
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-leaf font-display text-sm font-bold text-white">
                  {index + 1}
                </span>
                <p className="text-sm font-medium leading-relaxed text-forest">
                  {item}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
