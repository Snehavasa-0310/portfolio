import type { Metadata, Viewport } from "next";
import { Montserrat, Nunito } from "next/font/google";
import { person } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";
import { barColor, themeScript } from "@/lib/theme-script";
import "./globals.css";

const body = Montserrat({ variable: "--font-body", subsets: ["latin"] });
const heading = Nunito({ variable: "--font-title", subsets: ["latin"] });

const title = `${person.name}, ${person.role.toLowerCase()}`;
const description =
  "Sneha Vasa builds secure, scalable APIs and microservices in Node.js, TypeScript and Python, for SaaS workflow, healthcare and AI systems.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", siteName: person.name, type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: barColor.dark,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${body.variable} ${heading.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
