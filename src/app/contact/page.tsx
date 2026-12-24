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

export default function ContactPage() {
  return (
    <>
      <section className="bg-forest px-5 py-16 text-white md:px-8">
        <div className="mx-auto w-full max-w-6xl">
          <p className="text-sm font-bold tracking-[0.18em] text-lime uppercase">Contact</p>
          <h1 className="mt-3 font-display text-5xl font-bold md:text-7xl">Talk to AVA Group</h1>
        </div>
      </section>

      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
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
          <div className="border-2 border-forest bg-white p-6 md:p-8">
            <h2 className="font-display text-3xl font-bold text-forest">Trade enquiry</h2>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
