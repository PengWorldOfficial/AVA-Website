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
  { icon: Mail, label: "Email", value: contactDetails.email, href: `mailto:${contactDetails.email}` },
  { icon: Phone, label: "Phone", value: contactDetails.phone, href: contactDetails.phoneHref },
  { icon: MapPin, label: "Address", value: contactDetails.address, href: undefined },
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
      <section className="bg-forest px-5 py-16 text-white md:px-8">
        <div className="mx-auto w-full max-w-6xl">
          <p className="text-sm font-bold tracking-[0.18em] text-lime uppercase">Contact</p>
          <h1 className="mt-3 font-display text-5xl font-bold md:text-7xl">Talk to AVA Group</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            Contact details are placeholders. The form opens a prefilled email.
            If you came from the enquiry basket, those lines are already in the message.
          </p>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <ul className="space-y-3">
              {details.map((item) => (
                <li key={item.label} className="flex items-center gap-4 border-2 border-forest/10 p-4">
                  <span className="flex size-12 items-center justify-center bg-forest text-lime">
                    <item.icon className="size-5" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold tracking-wide text-forest/60 uppercase">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="block truncate font-semibold text-forest hover:text-leaf">
                        {item.value}
                      </a>
                    ) : (
                      <p className="font-semibold text-forest">{item.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-8 bg-mint p-6">
              <h2 className="font-display text-2xl font-semibold text-forest">What to include</h2>
              <ol className="mt-4 space-y-3">
                {include.map((item, index) => (
                  <li key={item} className="flex gap-3 text-sm text-forest">
                    <span className="font-display text-lg font-bold text-leaf">{index + 1}</span>
                    {item}
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="border-2 border-forest bg-white p-6 md:p-8">
            <h2 className="font-display text-3xl font-bold text-forest">Trade enquiry</h2>
            <p className="mt-2 mb-6 text-sm text-forest/70">
              No backend yet. Submitting opens a prefilled email to {contactDetails.email}.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
