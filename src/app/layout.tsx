import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { person } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"] });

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
  themeColor: "#111214",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
