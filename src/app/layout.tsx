import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/SiteShell";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MBC Atlas: Stage 4 Breast Cancer Learning Guide & Research Directions",
    template: "%s",
  },
  description:
    "A calm, evidence-grounded guide compiling Stage 4 (metastatic) breast cancer subtypes, treatments, 24 verified frontier papers, active NCT trials, printable fact sheets, and ways to help move research forward.",
  openGraph: {
    title: "MBC Atlas: Stage 4 Breast Cancer Learning Guide & Research Directions",
    description:
      "Clear science, verified PubMed and ClinicalTrials.gov references, printable 1-page handouts, and supportive tools built for patients, families, and researchers.",
    type: "website",
    locale: "en_US",
    siteName: "MBC Atlas",
  },
  twitter: {
    card: "summary_large_image",
    title: "MBC Atlas: Stage 4 Breast Cancer Learning Guide & Research Directions",
    description:
      "Calm, verified Stage 4 breast cancer research, treatments, active NCT trials, and shareable plain-language fact sheets.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${sourceSerif.variable}`}>
      <body className="font-sans min-h-screen flex flex-col">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
