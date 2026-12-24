import type { Metadata } from "next";
import { EnquiryBasket } from "@/components/enquiry-basket";

export const metadata: Metadata = {
  title: "Enquiry basket",
  description:
    "Review the AVA Group products you want quoted, then send a trade enquiry.",
};

export default function EnquiryPage() {
  return (
    <>
      <section className="bg-forest px-5 py-16 text-white md:px-8">
        <div className="mx-auto w-full max-w-6xl">
          <p className="text-sm font-bold tracking-[0.18em] text-lime uppercase">Enquiry</p>
          <h1 className="mt-3 font-display text-5xl font-bold md:text-7xl">Your enquiry basket</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            This list stays in your browser. It is not an order. Continue to the
            contact form and the selected lines will be filled into the message.
          </p>
        </div>
      </section>
      <section className="px-5 py-16 md:px-8">
        <div className="mx-auto w-full max-w-6xl">
          <EnquiryBasket />
        </div>
      </section>
    </>
  );
}
