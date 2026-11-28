import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/interaction";
import { company } from "../data/site";

export const metadata: Metadata = {
  title: company.headline,
  description: company.description,
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-SG"><body><SiteHeader />{children}<SiteFooter /></body></html>;
}
