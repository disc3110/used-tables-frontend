import type { Metadata } from "next";
import { BUSINESS_PHONE_DISPLAY } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact Used Pool Tables Vancouver at ${BUSINESS_PHONE_DISPLAY} or visit 1644 Marine Drive SE, Vancouver, BC V5P 2R6.`,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Used Pool Tables Vancouver",
    description: `Call ${BUSINESS_PHONE_DISPLAY} or visit our Vancouver location to ask about current inventory.`,
    url: "/contact",
  },
};

export default function ContactLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
