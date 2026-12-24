import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { EnquiryProvider } from "@/components/enquiry-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const body = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "AVA Group | Iranian Dried Fruits & Nuts for the UK",
    template: "%s | AVA Group",
  },
  description:
    "AVA Group imports and distributes Iranian dried fruits, nuts, and boxed confectionery to UK wholesale partners. Browse the catalogue and enquire for trade pricing.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-white font-sans">
        <EnquiryProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </EnquiryProvider>
      </body>
    </html>
  );
}
