"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useEnquiry } from "@/components/enquiry-provider";
import { contactDetails } from "@/data/contact";

function basketMessage(
  items: { qty: number; product: { nameEn: string } }[],
) {
  if (items.length === 0) return "";
  return [
    "Please quote these lines:",
    ...items.map((item) => `- ${item.product.nameEn} × ${item.qty}`),
    "",
    "Delivery area:",
  ].join("\n");
}

export function ContactForm() {
  const { items } = useEnquiry();
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const draft = basketMessage(items);
  const messageValue = message ?? draft;

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !messageValue.trim()) {
      setError("Please add your name, email, and a short message.");
      return;
    }
    setError(null);
    const subject = encodeURIComponent(
      `Trade enquiry from ${name.trim()}${company.trim() ? ` — ${company.trim()}` : ""}`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${name.trim()}`,
        `Company: ${company.trim() || "—"}`,
        `Email: ${email.trim()}`,
        "",
        messageValue.trim(),
      ].join("\n"),
    );
    window.location.href = `mailto:${contactDetails.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name" className="font-semibold text-forest">
            Name
          </Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-11 rounded-xl border-input bg-mint/50 px-3.5 text-forest placeholder:text-forest/40 focus-visible:bg-white"
            placeholder="Your name"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="company" className="font-semibold text-forest">
            Company
          </Label>
          <Input
            id="company"
            name="company"
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="h-11 rounded-xl border-input bg-mint/50 px-3.5 text-forest placeholder:text-forest/40 focus-visible:bg-white"
            placeholder="Distributor or retailer"
          />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="email" className="font-semibold text-forest">
          Work email
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-11 rounded-xl border-input bg-mint/50 px-3.5 text-forest placeholder:text-forest/40 focus-visible:bg-white"
          placeholder="you@company.co.uk"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="message" className="font-semibold text-forest">
          Message
        </Label>
        <Textarea
          id="message"
          name="message"
          rows={5}
          value={messageValue}
          onChange={(e) => setMessage(e.target.value)}
          className="min-h-32 rounded-xl border-input bg-mint/50 px-3.5 text-forest placeholder:text-forest/40 focus-visible:bg-white"
          placeholder="Tell us about volumes, SKUs, or delivery needs."
        />
      </div>
      {error ? (
        <p className="text-sm text-destructive" role="alert">
          {error}
        </p>
      ) : null}
      <div className="flex flex-wrap items-center gap-3">
        <Button
          type="submit"
          size="lg"
          className="h-12 rounded-full bg-leaf px-7 text-base font-semibold text-white shadow-lg shadow-leaf/30 hover:-translate-y-0.5 hover:bg-forest"
        >
          Open email draft
        </Button>
        <a
          href={`mailto:${contactDetails.email}`}
          className="text-sm font-medium text-leaf underline-offset-4 hover:underline"
        >
          Or email {contactDetails.email}
        </a>
      </div>
    </form>
  );
}
